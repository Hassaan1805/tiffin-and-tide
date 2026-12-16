import { MessageCircle } from "lucide-react";

import { whatsappChatHref } from "@/lib/links";
import { ui } from "@/lib/ui";

/** Desktop/tablet floating WhatsApp button. Mobile uses the sticky action bar instead. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappChatHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ui.cta.chatWhatsApp} ${ui.newTab}`}
      data-hide-when-drawer
      data-print-hide
      className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-[transform,filter] duration-150 ease-snap hover:-translate-y-0.5 hover:brightness-[0.92] md:inline-flex"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
