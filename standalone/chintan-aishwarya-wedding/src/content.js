// served under /to-chintan-aishwarya-wedding/ (vite base)
const B = import.meta.env.BASE_URL;

// All copy and details live here. Values marked SAMPLE are placeholders until the family sends real ones.
export const C = {
  shaadi: '2027-02-13T19:00:00+05:30',   // SAMPLE: countdown + calendar file use this
  whatsapp: '',                            // RSVP + blessings go here: digits with country code. Empty = WhatsApp asks whom to send to
  // "Our Moments": SAMPLE AI images for preview only, replace with the couple's real photos before sharing
  photos: [
    { src: B + 'img/p1.webp', en: 'Hand in hand', hi: 'हाथों में हाथ' },
    { src: B + 'img/p2.webp', en: 'Our little world', hi: 'हमारी छोटी सी दुनिया' },
    { src: B + 'img/p3.webp', en: 'Forever begins', hi: 'हमेशा की शुरुआत' },
    { src: B + 'img/p4.webp', en: 'Just us', hi: 'बस हम दोनों' }
  ],
  events: [                                // SAMPLE
    { key: 'haldi',   img: B + 'img/fn-haldi.webp',   map: '' },
    { key: 'mehendi', img: B + 'img/fn-mehendi.webp', map: '' },
    { key: 'sangeet', img: B + 'img/fn-sangeet.webp', map: '' },
    { key: 'shaadi',  img: B + 'img/fn-shaadi.webp',  map: '' }
  ],
  en: {
    tap: 'Tap to open', skip: 'Skip intro', scroll: 'Scroll',
    together: 'Together with their families', n1: 'Chintan', n2: 'Aishwarya', married: 'are getting married',
    shri: '॥ श्री गणेशाय नमः ॥',
    shlok: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    blessing: 'With the blessings of Lord Ganesha, we request the honour of your presence at the wedding celebration of',
    p1: "S/O Shri Rajesh & Smt. Sunita Sharma",   // SAMPLE
    p2: "D/O Shri Mahesh & Smt. Kavita Verma",   // SAMPLE
    date: 'Saturday, 13th February 2027', shubh: 'Shubh Vivah', venue: 'Sanskruti Banquet, Malabar Hill, Mumbai', // SAMPLE
    std: 'Save the date', scratchH: 'Scratch to Reveal', scratchHint: 'Scratch the heart to reveal our day',
    rDay: 'Saturday', rNum: '13', rMonth: 'February', rYear: '2027', saveBtn: 'Add to calendar',
    celebH: 'The Celebrations', celebE: 'Join us for',
    haldi: ['Haldi', 'Friday', '12 February 2027', '10:00 AM onwards', 'Poolside Courtyard', 'Sanskruti Banquet, Mumbai', 'Shades of yellow'],
    mehendi: ['Mehendi', 'Friday', '12 February 2027', '4:00 PM onwards', 'Garden Terrace', 'Sanskruti Banquet, Mumbai', 'Greens & pastels'],
    sangeet: ['Sangeet', 'Friday', '12 February 2027', '7:30 PM onwards', 'Grand Ballroom', 'Sanskruti Banquet, Mumbai', 'Indo-western glam'],
    shaadi: ['Shaadi', 'Saturday', '13 February 2027', '7:00 PM onwards', 'Sanskruti Banquet', 'Dadi Seth Rd, Malabar Hill, Mumbai', 'Traditional ethnic'],
    dress: 'Dress code', map: 'View on map',
    foreverE: 'Counting down to', foreverH: 'Our Forever', d: 'Days', h: 'Hours', m: 'Minutes', s: 'Seconds', until: 'until we say “I do”',
    momentsE: 'Captured with love', momentsH: 'Our Moments',
    rsvpE: 'Kindly reply', rsvpH: 'Will You Join Us?', rsvpP: 'Your presence would make our day complete',
    fName: 'Your name', fPhone: 'Phone number', fAtt: 'Will you be there?', fYes: 'Joyfully accept', fNo: 'Regretfully decline',
    fGuests: 'Number of guests', fMsg: 'A message for the couple', fMsgPh: 'Your blessings & wishes…', fSend: 'Send RSVP', fSending: 'Sending…', fDone: 'Thank you! Your RSVP has reached us.', fErr: 'Sorry, we could not send it. Please check your details and try again.',
    thanksE: 'With love & gratitude', thanksH: 'Thank You',
    thanksP: 'For your love and blessings. Our celebration will not be complete without you.',
    withLove: 'With love,', fam: '& their families', blessBtn: 'Leave us a blessing', blessMsg: 'Blessings to Chintan & Aishwarya! '
  },
  hi: {
    tap: 'खोलने के लिए छुएँ', skip: 'आगे बढ़ें', scroll: 'नीचे देखें',
    together: 'अपने परिवारों के आशीर्वाद से', n1: 'चिंतन', n2: 'ऐश्वर्या', married: 'शादी के पवित्र बंधन में बंधने जा रहे हैं',
    shri: '॥ श्री गणेशाय नमः ॥',
    shlok: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    blessing: 'श्री गणेश जी के मंगलमय आशीर्वाद से, आपको हमारे परिवार के इस शुभ अवसर पर सादर आमंत्रित करते हैं।',
    p1: 'सुपुत्र श्री राजेश एवं श्रीमती सुनीता शर्मा',
    p2: 'सुपुत्री श्री महेश एवं श्रीमती कविता वर्मा',
    date: 'शनिवार, 13 फ़रवरी 2027', shubh: 'शुभ विवाह', venue: 'संस्कृति बैंक्वेट, मालाबार हिल, मुंबई',
    std: 'तारीख़ याद रखें', scratchH: 'स्क्रैच करें और देखें', scratchHint: 'हमारा दिन देखने के लिए दिल को स्क्रैच करें',
    rDay: 'शनिवार', rNum: '13', rMonth: 'फ़रवरी', rYear: '2027', saveBtn: 'कैलेंडर में जोड़ें',
    celebH: 'उत्सव', celebE: 'आप सादर आमंत्रित हैं',
    haldi: ['हल्दी', 'शुक्रवार', '12 फ़रवरी 2027', 'सुबह 10 बजे से', 'पूलसाइड आँगन', 'संस्कृति बैंक्वेट, मुंबई', 'पीले रंग'],
    mehendi: ['मेहंदी', 'शुक्रवार', '12 फ़रवरी 2027', 'शाम 4 बजे से', 'गार्डन टैरेस', 'संस्कृति बैंक्वेट, मुंबई', 'हरे व हल्के रंग'],
    sangeet: ['संगीत', 'शुक्रवार', '12 फ़रवरी 2027', 'शाम 7:30 बजे से', 'ग्रैंड बॉलरूम', 'संस्कृति बैंक्वेट, मुंबई', 'इंडो-वेस्टर्न'],
    shaadi: ['शादी', 'शनिवार', '13 फ़रवरी 2027', 'शाम 7 बजे से', 'संस्कृति बैंक्वेट', 'दादी सेठ रोड, मालाबार हिल, मुंबई', 'पारंपरिक परिधान'],
    dress: 'परिधान', map: 'मैप पर देखें',
    foreverE: 'उलटी गिनती', foreverH: 'हमारा हमेशा', d: 'दिन', h: 'घंटे', m: 'मिनट', s: 'सेकंड', until: 'सात फेरों तक',
    momentsE: 'प्यार से सँजोए', momentsH: 'हमारे पल',
    rsvpE: 'कृपया बताएँ', rsvpH: 'क्या आप आएँगे?', rsvpP: 'आपकी उपस्थिति से हमारा दिन पूरा होगा',
    fName: 'आपका नाम', fPhone: 'फ़ोन नंबर', fAtt: 'क्या आप आएँगे?', fYes: 'सहर्ष स्वीकार', fNo: 'खेद सहित असमर्थ',
    fGuests: 'अतिथियों की संख्या', fMsg: 'जोड़े के लिए संदेश', fMsgPh: 'आपका आशीर्वाद और शुभकामनाएँ…', fSend: 'RSVP भेजें', fSending: 'भेज रहे हैं…', fDone: 'धन्यवाद! आपका RSVP हमें मिल गया है।', fErr: 'क्षमा करें, भेज नहीं पाए। कृपया जानकारी जाँचकर फिर कोशिश करें।',
    thanksE: 'प्यार और आभार सहित', thanksH: 'धन्यवाद',
    thanksP: 'आपके प्यार और आशीर्वाद के लिए। आपके बिना हमारा उत्सव अधूरा है।',
    withLove: 'सप्रेम,', fam: 'एवं परिवार', blessBtn: 'अपना आशीर्वाद दें', blessMsg: 'चिंतन और ऐश्वर्या को ढेर सारा आशीर्वाद! '
  }
};
