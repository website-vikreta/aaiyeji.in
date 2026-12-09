// Our own SVG artwork, shared by both pages. main.js injects this sprite once; the HTML
// draws each piece with <svg><use href="#id"/></svg>. Decorative only: with no JS the text still reads.
export const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
  <linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="#8A5F1C"/><stop offset=".45" stop-color="#F3D27A"/><stop offset=".7" stop-color="#D2A04A"/><stop offset="1" stop-color="#8A5F1C"/></linearGradient>





  <symbol id="lamp" viewBox="0 0 60 120">
    <circle cx="30" cy="22" r="17" fill="#FFD66B" opacity=".28"/>
    <g class="fl"><path d="M30 4c8 12 8 22 0 28-8-6-8-16 0-28Z" fill="#FFC53D"/><path d="M30 14c4 6 4 12 0 15-4-3-4-9 0-15Z" fill="#FF8A1F"/></g>
    <path d="M10 34h40c-2 10-10 14-20 14S12 44 10 34Z" fill="url(#brass)"/>
    <rect x="27" y="48" width="6" height="48" fill="#C8963F"/>
    <ellipse cx="30" cy="62" rx="7" ry="3.5" fill="url(#brass)"/>
    <ellipse cx="30" cy="80" rx="8" ry="4" fill="url(#brass)"/>
    <path d="M14 112c0-12 8-16 16-16s16 4 16 16Z" fill="url(#brass)"/>
    <rect x="10" y="110" width="40" height="6" rx="3" fill="#9A6B1E"/>
  </symbol>



  <symbol id="swastik" viewBox="-12 -12 124 124"><g transform="rotate(45 50 50)" fill="currentColor"><path transform="rotate(0 50 50)" d="M46.6 37V10.6H70Q83 10.6 89 1Q86.6 17.4 70 17.4H53.4V37Z"/><path transform="rotate(90 50 50)" d="M46.6 37V10.6H70Q83 10.6 89 1Q86.6 17.4 70 17.4H53.4V37Z"/><path transform="rotate(180 50 50)" d="M46.6 37V10.6H70Q83 10.6 89 1Q86.6 17.4 70 17.4H53.4V37Z"/><path transform="rotate(270 50 50)" d="M46.6 37V10.6H70Q83 10.6 89 1Q86.6 17.4 70 17.4H53.4V37Z"/><g fill="var(--sw-dot,currentColor)"><circle cx="30" cy="30" r="4.5"/><circle cx="70" cy="30" r="4.5"/><circle cx="70" cy="70" r="4.5"/><circle cx="30" cy="70" r="4.5"/></g></g><text x="50" y="59" text-anchor="middle" font-size="25" fill="var(--sw-dot,currentColor)" font-family="Tiro Devanagari Marathi,Noto Sans Devanagari,serif">ॐ</text></symbol>
  <symbol id="pin" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></symbol>
  <symbol id="chat" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .3-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z"/></symbol>
</defs>
</svg>`;
