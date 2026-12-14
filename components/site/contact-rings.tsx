/** Two rings tied in a ribbon behind the contact form. On desktop it is sized in rem and placed against the
 *  content column, so it scales with the page on zoom; both tails fade out instead of ending in a hard cut. White background is blended into the cream page (darken). */
export function ContactRings() {
  return (
    <picture className="pointer-events-none absolute max-lg:hidden left-1/2 top-0 w-full max-w-[30rem] -translate-x-1/2 lg:bottom-0 lg:left-[calc(50%-46rem)] lg:top-auto lg:w-[84rem] lg:max-w-none lg:translate-x-0 lg:translate-y-6 mix-blend-darken">
      <source media="(min-width: 1024px)" srcSet="/site/contact-rings.webp" width={2560} height={1200} />
      <img src="/site/contact-rings-mobile.webp" alt="" width={1080} height={1920} loading="lazy" className="w-full [mask-image:linear-gradient(to_bottom,#000_26%,transparent_40%)] lg:[mask-image:linear-gradient(to_right,transparent,#000_12%,#000_82%,transparent)]" />
    </picture>
  );
}
