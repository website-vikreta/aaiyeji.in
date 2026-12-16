import { WEDDING_CONFIG } from "@/config/wedding";

export async function shareInvitation(preferWhatsApp = false): Promise<"shared" | "copied" | "whatsapp" | "cancelled"> {
  const url = typeof window !== "undefined" ? window.location.href : "";
  const fullMessage = `${WEDDING_CONFIG.share.text} ${url}`;

  if (!preferWhatsApp && typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share({
        title: WEDDING_CONFIG.share.title,
        text: WEDDING_CONFIG.share.text,
        url,
      });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
    }
  }

  if (preferWhatsApp) {
    window.open(`https://wa.me/?text=${encodeURIComponent(fullMessage)}`, "_blank", "noopener,noreferrer");
    return "whatsapp";
  }

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(fullMessage);
    return "copied";
  }

  window.open(`https://wa.me/?text=${encodeURIComponent(fullMessage)}`, "_blank", "noopener,noreferrer");
  return "whatsapp";
}
