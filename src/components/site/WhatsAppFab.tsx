import { GYM } from "@/config/gym";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFab() {
  return (
    <a href={GYM.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-background shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
