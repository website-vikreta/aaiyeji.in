/** Two rings tied in a ribbon behind the contact form. It runs off the left edge of the screen and ends behind the form,
 *  never past the content width (right edge = container edge). White background is blended into the cream page (darken). */
export function ContactRings() {
  return (
    <picture className="pointer-events-none absolute left-1/2 top-0 w-full max-w-[30rem] -translate-x-1/2 lg:bottom-0 lg:left-0 lg:top-auto lg:w-[calc(50%+36rem)] lg:max-w-none lg:translate-x-0 lg:translate-y-16 mix-blend-darken">
      <source media="(min-width: 1024px)" srcSet="/site/contact-rings.webp" width={2560} height={1200} />
      <img src="/site/contact-rings-mobile.webp" alt="" width={1080} height={1920} loading="lazy" className="w-full [mask-image:linear-gradient(to_bottom,#000_26%,transparent_40%)] lg:[mask-image:none]" />
    </picture>
  );
}
