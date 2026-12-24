// served under /to-pruthviraj-tejal-wedding/ (vite base)
const B = import.meta.env.BASE_URL;

// All copy and details live here. Values marked SAMPLE are placeholders until the family sends real ones.
// Real (from the family): couple, parents, native places, venue, Ganeshji Pujan 8 Feb, Mehndi 12 Feb, Haldi 13 Feb 2027.
export const C = {
  shaadi: '2027-02-14T19:00:00+05:30',   // SAMPLE: wedding day/time not confirmed by the family yet: countdown + calendar file use this
  whatsapp: '',                            // RSVP + blessings go here: digits with country code. Empty = WhatsApp asks whom to send to
  // "Our Moments" heart collage: 10 photos, in this order (shape on a 625x556 board, see COLLAGE in main.js):
  //   1-4 the four small top ones (left to right), 5-6 the wide ones at the sides, 7-8 the tall ones under them,
  //   9 the big centre portrait (4:5), 10 the small one at the bottom tip. Empty slots show as grey blocks.
  collage: [],
  // "Glimpses" polaroid slider: { src, en, hi } (caption optional) or just a path, landscape 4:3 looks best.
  // Empty until the family sends them: GLIMPSE_SLOTS grey polaroids show instead
  photos: [],
  // the venue section's button: a Google Maps search for the resort (swap for the family's pin link when they send one)
  venueMap: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('The Backwoods Emerald Resort, Jamner, Jalgaon'),
  events: [
    { key: 'pujan',   img: B + 'img/ganesh.webp',     map: '' },
    { key: 'mehendi', img: B + 'img/fn-mehendi.webp', map: '' },
    { key: 'haldi',   img: B + 'img/fn-haldi.webp',   map: '' },
    { key: 'shaadi',  img: B + 'img/fn-shaadi.webp',  map: '' }
  ],
  en: {
    tap: 'Tap to open', skip: 'Skip intro', scroll: 'Scroll',
    together: 'Padharo Sa, together with their families', n1: 'Pruthviraj', n2: 'Tejal', married: 'are getting married',
    shri: '॥ श्री गणेशाय नमः ॥',
    shlok: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    blessing: 'With the blessings of Lord Ganesha, we request the honour of your presence at the wedding celebration of',
    p1: 'S/O Mr. Rameshsingh & Smt. Meera Thakur\nAundha (Na), Dist. Hingoli',
    p2: 'D/O Mr. Anupsingh & Smt. Bina Hajari\nBodwad, Dist. Jalgaon',
    date: 'Sunday, 14th February 2027', shubh: 'Shubh Vivah', venue: 'The Backwoods Emerald Resort, Jamner, Dist. Jalgaon', // date SAMPLE
    std: 'Save the date', scratchH: 'Scratch to Reveal', scratchHint: 'Scratch the heart to reveal our day',
    rDay: 'Sunday', rNum: '14', rMonth: 'February', rYear: '2027', saveBtn: 'Add to calendar',
    celebH: 'The Celebrations', celebE: 'Join us for',
    pujan: ['Shri Ganeshji Pujan', 'Monday', '8 February 2027', '', 'The Backwoods Emerald Resort', 'Jamner, Dist. Jalgaon', 'Traditional ethnic'],
    mehendi: ['Mehndi', 'Friday', '12 February 2027', '', 'The Backwoods Emerald Resort', 'Jamner, Dist. Jalgaon', 'Greens & Rajasthani pastels'],
    haldi: ['Haldi', 'Saturday', '13 February 2027', '', 'The Backwoods Emerald Resort', 'Jamner, Dist. Jalgaon', 'Shades of yellow'],
    shaadi: ['Shaadi', 'Sunday', '14 February 2027', '7:00 PM onwards', 'The Backwoods Emerald Resort', 'Jamner, Dist. Jalgaon', 'Rajasthani: safa, bandhani, leheriya'], // day + time SAMPLE
    when: 'When', where: 'Where', dress: 'Dress code', map: 'View on map',
    foreverE: 'Counting down to', foreverH: 'Our Forever', d: 'Days', h: 'Hours', m: 'Minutes', s: 'Seconds', until: 'until we say “I do”',
    venueE: 'Where we celebrate', venueH: 'The Venue', venueNote: 'Every celebration takes place here', venueBtn: 'Open in Google Maps',
    storyE: 'Meet the couple', storyH: 'Our Story', tag: '#PruthvirajTejal',   // story: SAMPLE until the couple sends theirs
    story: 'Two families, two hometowns, one beautiful beginning. From Aundha to Bodwad our paths found each other, and with the blessings of our elders we now begin a lifetime together.',
    momentsE: 'Captured with love', momentsH: 'Our Moments', glimpsesE: 'Moments to treasure', glimpsesH: 'Glimpses',
    rsvpE: 'Kindly reply', rsvpH: 'Will You Join Us?', rsvpP: 'Your presence would make our day complete',
    fName: 'Your name', fPhone: 'Phone number', fAtt: 'Will you be there?', fYes: 'Joyfully accept', fNo: 'Regretfully decline',
    fGuests: 'Number of guests', fMsg: 'A message for the couple', fMsgPh: 'Your blessings & wishes…', fSend: 'Send RSVP',
    thanksE: 'With love & gratitude', thanksH: 'Thank You',
    thanksP: 'For your love and blessings. Our celebration will not be complete without you.',
    withLove: 'With love,', fam: '& their families', blessBtn: 'Leave us a blessing', blessMsg: 'Blessings to Pruthviraj & Tejal! '
  },
  hi: {
    tap: 'टैप करें', skip: 'आगे बढ़ें', scroll: 'नीचे देखें',
    together: 'पधारो सा, अपने परिवारों के आशीर्वाद से', n1: 'पृथ्वीराज', n2: 'तेजल', married: 'विवाह के पवित्र बंधन में बंधने जा रहे हैं',
    shri: '॥ श्री गणेशाय नमः ॥',
    shlok: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    blessing: 'श्री गणेश जी के मंगलमय आशीर्वाद से, आपको हमारे परिवार के इस शुभ अवसर पर सादर आमंत्रित करते हैं।',
    p1: 'सुपुत्र श्री रमेशसिंह एवं सौ. मीरा ठाकुर\nनिवासी औंढा (ना.), जि. हिंगोली',
    p2: 'सुपुत्री श्री अनुपसिंह एवं सौ. बीना हजारी\nनिवासी बोदवड, जि. जलगाँव',
    date: 'रविवार, 14 फ़रवरी 2027', shubh: 'शुभ विवाह', venue: 'द बैकवुड्स एमराल्ड रिज़ॉर्ट, जामनेर, जि. जलगाँव',
    std: 'तारीख़ याद रखें', scratchH: 'स्क्रैच करें और देखें', scratchHint: 'हमारा दिन देखने के लिए दिल को स्क्रैच करें',
    rDay: 'रविवार', rNum: '14', rMonth: 'फ़रवरी', rYear: '2027', saveBtn: 'कैलेंडर में जोड़ें',
    celebH: 'उत्सव', celebE: 'आप सादर आमंत्रित हैं',
    pujan: ['श्री गणेश जी पूजन', 'सोमवार', '8 फ़रवरी 2027', '', 'द बैकवुड्स एमराल्ड रिज़ॉर्ट', 'जामनेर, जि. जलगाँव', 'पारंपरिक परिधान'],
    mehendi: ['मेहंदी', 'शुक्रवार', '12 फ़रवरी 2027', '', 'द बैकवुड्स एमराल्ड रिज़ॉर्ट', 'जामनेर, जि. जलगाँव', 'हरे व राजस्थानी हल्के रंग'],
    haldi: ['हल्दी', 'शनिवार', '13 फ़रवरी 2027', '', 'द बैकवुड्स एमराल्ड रिज़ॉर्ट', 'जामनेर, जि. जलगाँव', 'पीले रंग'],
    shaadi: ['विवाह', 'रविवार', '14 फ़रवरी 2027', 'शाम 7 बजे से', 'द बैकवुड्स एमराल्ड रिज़ॉर्ट', 'जामनेर, जि. जलगाँव', 'राजस्थानी: साफ़ा, बांधणी, लहरिया'],
    when: 'कब', where: 'कहाँ', dress: 'परिधान', map: 'मैप पर देखें',
    foreverE: 'उलटी गिनती', foreverH: 'हमारा हमेशा', d: 'दिन', h: 'घंटे', m: 'मिनट', s: 'सेकंड', until: 'सात फेरों तक',
    venueE: 'जहाँ उत्सव होगा', venueH: 'समारोह स्थल', venueNote: 'सभी समारोह यहीं होंगे', venueBtn: 'गूगल मैप पर देखें',
    storyE: 'मिलिए हमसे', storyH: 'हमारी कहानी', tag: '#PruthvirajTejal',   // story: SAMPLE
    story: 'दो परिवार, दो शहर और एक सुंदर शुरुआत। औंढा से बोदवड तक हमारी राहें एक-दूसरे से मिलीं, और बड़ों के आशीर्वाद से अब हम जीवन भर का साथ शुरू कर रहे हैं।',
    momentsE: 'प्यार से सँजोए', momentsH: 'हमारे पल', glimpsesE: 'यादों के पन्ने', glimpsesH: 'झलकियाँ',
    rsvpE: 'कृपया बताएँ', rsvpH: 'क्या आप आएँगे?', rsvpP: 'आपकी उपस्थिति से हमारा दिन पूरा होगा',
    fName: 'आपका नाम', fPhone: 'फ़ोन नंबर', fAtt: 'क्या आप आएँगे?', fYes: 'सहर्ष स्वीकार', fNo: 'खेद सहित असमर्थ',
    fGuests: 'अतिथियों की संख्या', fMsg: 'जोड़े के लिए संदेश', fMsgPh: 'आपका आशीर्वाद और शुभकामनाएँ…', fSend: 'RSVP भेजें',
    thanksE: 'प्यार और आभार सहित', thanksH: 'धन्यवाद',
    thanksP: 'आपके प्यार और आशीर्वाद के लिए। आपके बिना हमारा उत्सव अधूरा है।',
    withLove: 'सप्रेम,', fam: 'एवं परिवार', blessBtn: 'अपना आशीर्वाद दें', blessMsg: 'पृथ्वीराज और तेजल को ढेर सारा आशीर्वाद! '
  }
};
