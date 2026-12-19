import type { Language } from '../data/weddingData';

interface SiteFooterProps {
  lang: Language;
}

const BASE = import.meta.env.BASE_URL;

/**
 * Minimal, understated editorial footer at the very bottom of the invitation:
 * - "Designed with ♥ by aaiyeji.in" linking to https://aaiyeji.in/
 * - "Read it in English" (/to-ajinkya-sakshi-wedding/en) on Marathi page
 * - "Read it in मराठी" (/to-ajinkya-sakshi-wedding/) on English page
 */
export function SiteFooter({ lang }: SiteFooterProps) {
  return (
    <footer className="border-t border-[#B99A62]/25 bg-[#FDF6EC] px-6 py-7 text-center">
      <p className="font-display text-[13.5px] tracking-[0.04em] text-[#143A6B]/85">
        Designed with{' '}
        <span className="text-[#B99A62]" aria-label="love">
          ♥
        </span>{' '}
        by{' '}
        <a
          href="https://aaiyeji.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#143A6B] underline decoration-[#B99A62]/60 underline-offset-4 transition-colors duration-200 hover:text-[#B99A62]"
        >
          aaiyeji.in
        </a>
      </p>

      <p className="font-display mt-2 text-[13px] tracking-[0.04em] text-[#786E66]">
        {lang === 'mr' ? (
          <>
            Read it in{' '}
            <a
              href={`${BASE}en`}
              className="font-medium text-[#143A6B] underline decoration-[#B99A62]/65 underline-offset-4 transition-colors duration-200 hover:text-[#B99A62]"
            >
              English
            </a>
          </>
        ) : (
          <>
            Read it in{' '}
            <a
              href={BASE}
              className="font-marathi font-medium text-[#143A6B] underline decoration-[#B99A62]/65 underline-offset-4 transition-colors duration-200 hover:text-[#B99A62]"
            >
              मराठी
            </a>
          </>
        )}
      </p>
    </footer>
  );
}
