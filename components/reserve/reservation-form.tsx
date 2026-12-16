"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, CircleExclamationPoint, MessageCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { Button, ButtonLink } from "@/components/ui/button";
import { Checkbox, Field, Input, PhoneInput, Select, Textarea } from "@/components/ui/form";
import { formatTime } from "@/lib/hours";
import { t } from "@/lib/i18n";
import { formatDateLabel, getBookableDates, getSlotsForDate, type BookableDate } from "@/lib/reservation";
import { makeReservationSchema, type ReservationData, type ReservationFormValues } from "@/lib/schemas";
import { buildReservationMessage, waLink } from "@/lib/whatsapp";
import type { HoursConfig, ReservationConfig } from "@/types/site";

type Status = { state: "idle" } | { state: "success"; data: ReservationData; dateLabel: string } | { state: "error"; message: string };

export function ReservationForm({
  reservations,
  hours,
  cafeName,
  whatsapp,
}: {
  reservations: ReservationConfig;
  hours: HoursConfig;
  cafeName: string;
  whatsapp: string;
}) {
  const schema = useMemo(
    () => makeReservationSchema(reservations.minPartySize, reservations.maxPartySize),
    [reservations.minPartySize, reservations.maxPartySize],
  );
  const [dates, setDates] = useState<BookableDate[]>([]);
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const { register, handleSubmit, control, setValue, formState } = useForm<ReservationFormValues, unknown, ReservationData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      date: "",
      time: "",
      partySize: String(Math.min(2, reservations.maxPartySize)),
      occasion: "",
      notes: "",
      consent: false,
      company: "",
    },
  });
  const { errors, isSubmitting } = formState;
  const date = useWatch({ control, name: "date" });

  // Dates depend on "now" in the cafe's timezone, so compute them in the browser.
  useEffect(() => {
    setDates(getBookableDates(reservations, hours));
  }, [reservations, hours]);

  const slots = useMemo(() => (date ? getSlotsForDate(reservations, hours, date) : []), [reservations, hours, date]);

  // Clear a time that isn't offered on the newly chosen date.
  useEffect(() => {
    setValue("time", "");
  }, [date, setValue]);

  const onSubmit = async (data: ReservationData) => {
    setStatus({ state: "idle" });
    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Something went wrong. Please try again, or message us on WhatsApp.");
      const dateLabel = dates.find((d) => d.iso === data.date)?.label ?? data.date;
      setStatus({ state: "success", data, dateLabel });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setStatus({ state: "error", message: error instanceof Error ? error.message : "Something went wrong." });
    }
  };

  if (status.state === "success") {
    const { data, dateLabel } = status;
    const message = buildReservationMessage({
      cafeName,
      name: data.name,
      phone: data.phone,
      dateLabel: formatDateLabel(data.date),
      time: formatTime(data.time),
      partySize: data.partySize,
      occasion: data.occasion || undefined,
      notes: data.notes || undefined,
    });
    return (
      <div className="flex flex-col gap-5 rounded-lg bg-surface p-6 shadow-sm md:p-8" role="status">
        <CircleCheck className="size-10 text-success" aria-hidden />
        <h2 className="text-h3">Request received, {data.name.split(" ")[0]}.</h2>
        <p className="text-muted">
          A table for {data.partySize} on <strong className="text-text">{dateLabel}</strong> at{" "}
          <strong className="text-text">{formatTime(data.time)}</strong>.{" "}
          {t(reservations.confirmationNote)}
        </p>
        <p className="text-small text-muted">Want it confirmed faster? Send the details to us on WhatsApp.</p>
        <ButtonLink href={waLink(whatsapp, message)} variant="whatsapp" className="self-start">
          <MessageCircle className="size-4" aria-hidden />
          Confirm on WhatsApp
        </ButtonLink>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {status.state === "error" && (
        <p className="flex gap-2 rounded-md bg-error/10 p-4 text-small text-error" role="alert">
          <CircleExclamationPoint className="mt-0.5 size-4 shrink-0" aria-hidden />
          {status.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="res-name" label="Name" required error={errors.name?.message}>
          {(p) => <Input {...p} {...register("name")} autoComplete="name" />}
        </Field>
        <Field id="res-phone" label="Mobile number" required error={errors.phone?.message} hint="We'll confirm here.">
          {(p) => <PhoneInput {...p} {...register("phone")} placeholder="98XXXXXXXX" />}
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="res-date" label="Date" required error={errors.date?.message}>
          {(p) => (
            <Select {...p} {...register("date")} disabled={dates.length === 0}>
              <option value="">{dates.length ? "Choose a date" : "Loading dates…"}</option>
              {dates.map((d) => (
                <option key={d.iso} value={d.iso}>
                  {d.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field
          id="res-time"
          label="Time"
          required
          error={errors.time?.message}
          hint={date && slots.length === 0 ? "No tables left that day. Try another date." : undefined}
        >
          {(p) => (
            <Select {...p} {...register("time")} disabled={!date || slots.length === 0}>
              <option value="">{date ? "Choose a time" : "Pick a date first"}</option>
              {slots.map((s) => (
                <option key={s} value={s}>
                  {formatTime(s)}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="res-size" label="Guests" required error={errors.partySize?.message} hint={t(reservations.largeGroupNote)}>
          {(p) => (
            <Select {...p} {...register("partySize")}>
              {Array.from({ length: reservations.maxPartySize - reservations.minPartySize + 1 }, (_, i) => {
                const n = reservations.minPartySize + i;
                return (
                  <option key={n} value={String(n)}>
                    {n} {n === 1 ? "person" : "people"}
                  </option>
                );
              })}
            </Select>
          )}
        </Field>
        <Field id="res-occasion" label="Occasion (optional)">
          {(p) => (
            <Select {...p} {...register("occasion")}>
              <option value="">None</option>
              {reservations.occasions.map((o) => (
                <option key={t(o)} value={t(o)}>
                  {t(o)}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>

      <Field id="res-notes" label="Anything we should know? (optional)" error={errors.notes?.message}>
        {(p) => <Textarea {...p} {...register("notes")} rows={3} placeholder="High chair, window seat, allergies, a birthday candle…" />}
      </Field>

      {/* Honeypot: hidden from people and screen readers; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="res-company">Company</label>
        <input id="res-company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div>
        <Checkbox
          {...register("consent")}
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? "res-consent-error" : undefined}
          label={`I agree that ${cafeName} can contact me about this booking by phone or WhatsApp.`}
        />
        {errors.consent && (
          <p id="res-consent-error" className="flex items-center gap-1.5 text-caption font-medium text-error">
            <CircleExclamationPoint className="size-4" aria-hidden />
            {errors.consent.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" loading={isSubmitting} className="sm:self-start">
        {isSubmitting ? "Sending request…" : "Request a table"}
      </Button>
    </form>
  );
}
