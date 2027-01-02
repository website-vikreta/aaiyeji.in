// served under /to-pruthviraj-tejal-wedding/ (vite base)
const B = import.meta.env.BASE_URL;

// All copy and details live here. Values marked SAMPLE are placeholders until the family sends real ones.
// Real (from the family): couple, parents, native places, venue, Ganeshji Pujan 10 Feb, Mehndi 12 Feb, Haldi 13 Feb, Vivah 16 Feb 2027 5:31 PM.
export const C = {
  paywall: true,   // true = everything after the scratch heart is locked. Paid? Set false and rebuild
  shaadi: '2027-02-16T17:31:00+05:30',   // countdown + calendar file use this
  whatsapp: '',                            // RSVP + blessings go here: digits with country code. Empty = WhatsApp asks whom to send to
  // "Glimpses" polaroid slider, shown in this order (the family's Drive folder 01 to 11): { src, en, hi } or just a path.
  // Portrait and landscape both fit: the photo sits whole on a blurred copy of itself
  photos: Array.from({ length: 11 }, (_, i) => `${B}img/g${String(i + 1).padStart(2, '0')}.webp`),
  // the venue section's button: a Google Maps search for the resort (swap for the family's pin link when they send one)
  venueMap: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('The Backwoods Emerald Resort, Jamner, Jalgaon'),
  events: [
    { key: 'pujan',   img: B + 'img/ganesh.webp',     map: '' },
    { key: 'mehendi', img: B + 'img/fn-mehendi.webp', map: '' },
    { key: 'haldi',   img: B + 'img/fn-haldi.webp',   map: '' },
    { key: 'shaadi',  img: '',                       map: '' }   // its painted card already has the mandap
  ],
  en: {
    tap: 'Tap to open', skip: 'Skip intro', scroll: 'Scroll',
    together: 'Padharo Sa, together with their families', n1: 'Pruthviraj', n2: 'Tejal', h1: '', nm1: 'Pruthviraj Singh', h2: '', nm2: 'Tejal', married: 'are getting married',
    shri: '॥ श्री गणेशाय नमः ॥',
    shlok: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    p1: 'S/O Mr. Rameshsingh & Smt. Meera Thakur\nAundha (Na), Dist. Hingoli',
    p2: 'D/O Mr. Anupsingh & Smt. Bina Hajari\nBodwad, Dist. Jalgaon',
    date: 'Tuesday, 16th February 2027', shubh: 'Shubh Vivah', venue: 'The Backwoods Emerald Resort, Jamner, Dist. Jalgaon',
    std: 'Save the wedding date', scratchH: 'Scratch to Reveal', scratchHint: 'Scratch the heart to reveal the date',
    rDay: 'Tuesday', rNum: '16', rMonth: 'February', rYear: '2027', saveBtn: 'Add to calendar',
    celebH: 'The Celebrations', celebE: 'Join us for',
    pujan: ['Shri Ganeshji Pujan', 'Wednesday', '10 February 2027', '', 'The Backwoods Emerald Resort', 'Jamner, Dist. Jalgaon', 'Traditional ethnic'],
    mehendi: ['Mehndi', 'Friday', '12 February 2027', '', 'The Backwoods Emerald Resort', 'Jamner, Dist. Jalgaon', 'Greens & Rajasthani pastels'],
    haldi: ['Haldi', 'Saturday', '13 February 2027', '', 'The Backwoods Emerald Resort', 'Jamner, Dist. Jalgaon', 'Shades of yellow'],
    shaadi: ['Shaadi', 'Tuesday', '16 February 2027', '5:31 PM onwards', 'The Backwoods Emerald Resort', 'Jamner, Dist. Jalgaon', 'Rajasthani: safa, bandhani, leheriya'],
    when: 'When', where: 'Where', dress: 'Dress code', map: 'View on map',
    foreverH: 'Our Forever', d: 'Days', h: 'Hours', m: 'Minutes', s: 'Seconds', until: 'until we say “I do”',
    venueE: 'Where we celebrate', venueH: 'The Venue', venueNote: 'Every celebration takes place here', venueBtn: 'Open in Google Maps',
    storyE: 'Meet the couple', storyH: 'Our Story', tag: '#pruTej_ki_shadi',   // story: the couple's own words (Hindi), English is a translation
    story: 'Some bonds are not born of chance but of God’s beautiful plan. Erasing the distance between two towns and weaving two families into one thread, a new story has begun, from Aundha to Bodwad. With our parents’ blessings, this story now becomes a promise for seven lifetimes.',
    glimpsesE: 'Memories from our engagement ceremony', glimpsesH: 'Glimpses',
    rsvpE: 'Kindly reply', rsvpH: 'Will You Join Us?', rsvpP: 'Your presence would make our day complete',
    fName: 'Your name', fPhone: 'Phone number', fAtt: 'Will you be there?', fYes: 'Joyfully accept', fNo: 'Regretfully decline',
    fGuests: 'Number of guests', fMsg: 'A message for the couple', fMsgPh: 'Your blessings & wishes…', fSend: 'Send RSVP',
    payH: 'Pay ₹1,999 to unlock the full invitation', payP: 'Events, venue, story and photos are waiting inside.', payBtn: 'Message us to unlock',
    thanksE: 'With love & gratitude', thanksH: 'Thank You',
    thanksP: 'Please come with your family and bless the newlyweds with your love. That is our heartfelt wish.',
    withLove: 'With love,', fam: '& the Thakur family', blessBtn: 'Leave us a blessing', blessMsg: 'Blessings to Pruthviraj & Tejal! '
  },
  hi: {
    tap: 'टैप करें', skip: 'आगे बढ़ें', scroll: 'नीचे देखें',
    together: 'पधारो सा, अपने परिवारों के आशीर्वाद से', n1: 'पृथ्वीराज', n2: 'तेजल', h1: 'चि.', nm1: 'पृथ्वीराजसिंह', h2: 'चि.सौ.का.', nm2: 'तेजल', married: 'विवाह के पवित्र बंधन में बंधने जा रहे हैं',
    shri: '॥ श्री गणेशाय नमः ॥',
    shlok: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    p1: 'सुपुत्र श्री रमेशसिंह एवं सौ. मीरा ठाकुर\nनिवासी औंढा (ना.), जि. हिंगोली',
    p2: 'सुपुत्री श्री अनुपसिंह एवं सौ. बीना हजारी\nनिवासी बोदवड, जि. जळगाव',
    date: 'मंगलवार, 16 फ़रवरी 2027', shubh: 'शुभ विवाह', venue: 'द बैकवुड्स एमराल्ड रिज़ॉर्ट, जामनेर, जि. जळगाव',
    std: 'विवाह की तिथी याद रखें', scratchH: 'स्क्रैच करें और देखें', scratchHint: 'तारीख देखने के लिए दिल को स्क्रैच करें',
    rDay: 'मंगलवार', rNum: '16', rMonth: 'फ़रवरी', rYear: '2027', saveBtn: 'कैलेंडर में जोड़ें',
    celebH: 'उत्सव', celebE: 'आप सादर आमंत्रित हैं',
    pujan: ['श्री गणेशजी पूजन', 'बुधवार', '10 फ़रवरी 2027', '', 'द बैकवुड्स एमराल्ड रिज़ॉर्ट', 'जामनेर, जि. जळगाव', 'पारंपरिक परिधान'],
    mehendi: ['मेहंदी', 'शुक्रवार', '12 फ़रवरी 2027', '', 'द बैकवुड्स एमराल्ड रिज़ॉर्ट', 'जामनेर, जि. जळगाव', 'हरे व राजस्थानी हल्के रंग'],
    haldi: ['हल्दी', 'शनिवार', '13 फ़रवरी 2027', '', 'द बैकवुड्स एमराल्ड रिज़ॉर्ट', 'जामनेर, जि. जळगाव', 'पीले रंग'],
    shaadi: ['विवाह', 'मंगलवार', '16 फ़रवरी 2027', 'शाम 5:31 बजे से', 'द बैकवुड्स एमराल्ड रिज़ॉर्ट', 'जामनेर, जि. जळगाव', 'राजस्थानी: साफ़ा, बांधणी, लहरिया'],
    when: 'कब', where: 'कहाँ', dress: 'परिधान', map: 'मैप पर देखें',
    foreverH: 'प्रतीक्षा के पल', d: 'दिन', h: 'घंटे', m: 'मिनट', s: 'सेकंड', until: 'सात फेरों तक',
    venueE: 'जहाँ उत्सव होगा', venueH: 'समारोह स्थल', venueNote: 'सभी समारोह यहीं होंगे', venueBtn: 'गूगल मैप पर देखें',
    storyE: 'मिलिए हमसे', storyH: 'हमारी कहानी', tag: '#pruTej_ki_shadi',   // story: the couple's own words
    story: 'कुछ रिश्ते संयोग से नहीं, बल्कि ईश्वर की खूबसूरत योजना से बनते हैं। दो शहरों की दूरियाँ मिटाकर, दो परिवारों को एक सूत्र में पिरोकर, औंढा से बोदवड तक एक नई कहानी ने जन्म लिया है। माता पिता के आशीर्वाद से अब यह कहानी सात जन्मों के वादे में बदलने जा रही है।',
    glimpsesE: 'सगाई समारोह की यादों के पन्ने', glimpsesH: 'झलकियाँ',
    rsvpE: 'कृपया बताएँ', rsvpH: 'क्या आप आएँगे?', rsvpP: 'आपकी उपस्थिति से हमारा दिन पूरा होगा',
    fName: 'आपका नाम', fPhone: 'फ़ोन नंबर', fAtt: 'क्या आप आएँगे?', fYes: 'सहर्ष स्वीकार', fNo: 'खेद सहित असमर्थ',
    fGuests: 'अतिथियों की संख्या', fMsg: 'जोड़े के लिए संदेश', fMsgPh: 'आपका आशीर्वाद और शुभकामनाएँ…', fSend: 'RSVP भेजें',
    payH: 'पूरा निमंत्रण अनलॉक करने के लिए ₹1,999 का भुगतान करें', payP: 'कार्यक्रम, समारोह स्थल, कहानी और तस्वीरें अंदर हैं।', payBtn: 'अनलॉक के लिए मैसेज करें',
    thanksE: 'प्यार और आभार सहित', thanksH: 'धन्यवाद',
    thanksP: 'आप सह परिवार पधारकर नवयुगल को अपना स्नेह एवं शुभाशीष प्रदान करे, यह हमारी हार्दिक अभिलाषा है ।',
    withLove: 'सप्रेम,', fam: 'एवं ठाकूर परिवार', blessBtn: 'अपना आशीर्वाद दें', blessMsg: 'पृथ्वीराज और तेजल को ढेर सारा आशीर्वाद! '
  }
};
