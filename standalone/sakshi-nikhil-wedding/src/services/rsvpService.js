import { WEDDING_DATA } from '../data/weddingData.js';

/**
 * Generates the personalised WhatsApp RSVP message in English or Hindi.
 */
export function buildRsvpMessage({ guestName, attendance, guestCount }, language = 'en') {
  const cleanName = guestName.trim();
  const isHindi = language === 'hi';

  if (attendance === 'attending') {
    const count = Number(guestCount);
    if (isHindi) {
      return [
        'नमस्ते!',
        '',
        `मैं ${cleanName} हूँ, और मुझे 27 जनवरी 2027 को साक्षी एवं निखिल के विवाह समारोह में शामिल होकर अत्यंत प्रसन्नता होगी।`,
        '',
        `शामिल होने वाले मेहमानों की संख्या: ${count}`,
        '',
        'आपके साथ इस शुभ उत्सव को मनाने की प्रतीक्षा है!',
      ].join('\n');
    }

    return [
      'Hello!',
      '',
      `I am ${cleanName}, and I would be delighted to attend the wedding of Sakshi & Nikhil on 27 January 2027.`,
      '',
      `Number of guests attending: ${count}`,
      '',
      'Looking forward to celebrating with you!',
    ].join('\n');
  }

  if (isHindi) {
    return [
      'नमस्ते!',
      '',
      `मैं ${cleanName} हूँ। दुर्भाग्यवश, मैं 27 जनवरी 2027 को साक्षी एवं निखिल के विवाह समारोह में शामिल नहीं हो पाऊँगा/पाऊँगी।`,
      '',
      'वर-वधू को इस शुभ अवसर की हार्दिक शुभकामनाएँ!',
      '',
      'धन्यवाद।',
    ].join('\n');
  }

  return [
    'Hello!',
    '',
    `I am ${cleanName}. Unfortunately, I will not be able to attend the wedding of Sakshi & Nikhil on 27 January 2027.`,
    '',
    'Wishing the couple a wonderful celebration!',
    '',
    'Thank you.',
  ].join('\n');
}

/**
 * Builds the WhatsApp URL using the centralised groom WhatsApp number.
 */
export function buildWhatsappRsvpUrl(formValues, language = 'en') {
  const message = buildRsvpMessage(formValues, language);
  const number = WEDDING_DATA.rsvpWhatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
