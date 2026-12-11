import { Contact } from "@/components/site/sections/closing";
import { Reels } from "@/components/site/sections/reels";
import { Faq } from "@/components/site/sections/faq";
import { Instagram } from "@/components/site/sections/instagram";

/** The same closing run on every page: contact form, reels, FAQs, Instagram. */
export function PageEnd({ occasion, faqs }: { occasion?: string; faqs?: React.ComponentProps<typeof Faq> } = {}) {
  return (
    <>
      <Contact occasion={occasion} />
      <Reels />
      <Faq {...faqs} />
      <Instagram />
    </>
  );
}
