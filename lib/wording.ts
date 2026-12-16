import { getFaqs, type Faq } from "@/lib/faqs";

export type WordingCategory =
  | "Friends"
  | "Boss & Colleagues"
  | "From Parents"
  | "Formal & Reception"
  | "Hindi"
  | "Marathi"
  | "Tamil";

export interface WordingSample {
  id: string;
  category: WordingCategory;
  title: string;
  /** Short cue for when to send it (WhatsApp, SMS, card front). */
  useCase: string;
  text: string;
}

export const wordingCategories: WordingCategory[] = [
  "Friends",
  "Boss & Colleagues",
  "From Parents",
  "Formal & Reception",
  "Hindi",
  "Marathi",
  "Tamil",
];

export const wordingSamples: WordingSample[] = [
  {
    id: "friends-whatsapp",
    category: "Friends",
    title: "Warm WhatsApp message for close friends",
    useCase: "WhatsApp / SMS",
    text: `Hey everyone! It's finally happening: Aarav & I are getting married on 14 February 2027 in Pune! We want all our favourite people there from Haldi to the Reception. Open our invitation link for all function timings, venue map and RSVP: [Your Aaiyeji Link]`,
  },
  {
    id: "friends-casual",
    category: "Friends",
    title: "Short & fun wedding invite SMS for friends",
    useCase: "WhatsApp group / SMS",
    text: `Save the date, pack your outfits and bring your dancing shoes! Riya & Kabir are tying the knot on 20–21 November 2027. Check the schedule, dress notes and directions here (no PDF, opens in one tap): [Your Aaiyeji Link]`,
  },
  {
    id: "friends-reception",
    category: "Friends",
    title: "Wedding & reception invite message for friends",
    useCase: "WhatsApp",
    text: `We are thrilled to invite you to celebrate our wedding and reception! Your presence means the world to us. Tap our invitation link for exact timings, Google Maps location and quick RSVP: [Your Aaiyeji Link]`,
  },
  {
    id: "friends-quotes",
    category: "Friends",
    title: "Wedding invitation wordings & quotes to invite friends on WhatsApp",
    useCase: "Wedding invite quotes for friends / WhatsApp",
    text: `Two imperfect people, one lifelong promise, and we cannot celebrate without our favourite humans. Consider these your official wedding invite quotes for WhatsApp: save the date, bring your energy and tap our invitation link for functions, dress notes and venue maps: [Your Aaiyeji Link]`,
  },
  {
    id: "boss-polite",
    category: "Boss & Colleagues",
    title: "Respectful wedding invite message to boss / manager",
    useCase: "WhatsApp / Email",
    text: `Dear [Name], I am delighted to share some wonderful news: I am getting married on [Date] at [Venue]. It would be an honour to have you and your family grace the celebration with your blessings. Please find the invitation details, venue map and schedule here: [Your Aaiyeji Link]`,
  },
  {
    id: "colleagues-team",
    category: "Boss & Colleagues",
    title: "Wedding invite message for office colleagues",
    useCase: "Team chat / WhatsApp",
    text: `Hi team! I'm tying the knot on [Date] and would love for all of you to join the celebrations with your families. All ceremony timings, venue directions and RSVP details are in this single link: [Your Aaiyeji Link]`,
  },
  {
    id: "colleagues-email",
    category: "Boss & Colleagues",
    title: "Wedding invite mail sample & subject line (and inviting a teacher)",
    useCase: "Email / Teacher / Mentor",
    text: `Subject line: Warmly inviting you to [Bride] & [Groom]'s wedding celebration ([Date])\n\nDear [Name / Sir / Ma'am], with gratitude for your guidance over the years, we would be honoured to have you attend our wedding on [Date] at [Venue]. Every ceremony detail, map pin and RSVP is available in this link: [Your Aaiyeji Link]`,
  },
  {
    id: "parents-daughter",
    category: "From Parents",
    title: "Traditional invite from bride's parents",
    useCase: "Family WhatsApp / Card",
    text: `With the blessings of elders and the Almighty, Mrs. & Mr. [Surname] joyfully invite you and your family to the wedding of their daughter [Bride] with [Groom] on [Date] at [Venue]. Open the invitation for all rituals and venue directions: [Your Aaiyeji Link]`,
  },
  {
    id: "parents-son",
    category: "From Parents",
    title: "Together with their families (son's wedding)",
    useCase: "Family WhatsApp / Card",
    text: `Together with our families, we cordially invite your gracious presence to bless our son [Groom] and [Bride] as they begin their new journey together on [Date]. View the complete ceremony schedule and map here: [Your Aaiyeji Link]`,
  },
  {
    id: "parents-brother",
    category: "From Parents",
    title: "Wedding invite message from parents & for brother's wedding",
    useCase: "Brother's wedding / Family",
    text: `With the blessings of our parents and elders, we joyfully share a wedding invite message from our family to celebrate our brother [Groom]'s marriage with [Bride] on [Date] at [Venue]. Please open the link for complete timings, Google Maps directions and RSVP: [Your Aaiyeji Link]`,
  },
  {
    id: "formal-ceremony",
    category: "Formal & Reception",
    title: "Modern English wedding ceremony wording",
    useCase: "Digital invite / Card",
    text: `Together with their families, [Bride] and [Groom] request the pleasure of your company at the celebration of their marriage on [Date] at [Venue]. Ceremony schedule, venue map and RSVP: [Your Aaiyeji Link]`,
  },
  {
    id: "formal-reception",
    category: "Formal & Reception",
    title: "Wedding reception invitation wording",
    useCase: "Reception-only guests",
    text: `Join us for an evening of dinner, music and celebration at the Wedding Reception of [Bride] & [Groom] on [Date] at [Time], [Venue]. Tap for venue directions and RSVP: [Your Aaiyeji Link]`,
  },
  {
    id: "formal-quotes-cordial",
    category: "Formal & Reception",
    title: "We cordially invite you to our wedding quotes & dress code wording",
    useCase: "Formal introduction & attire note",
    text: `We cordially invite your gracious presence as we exchange vows and begin our life together on [Date] at [Venue]. Dress code wording: Festive Indian or Indo-Western for evening celebrations; yellow or pastel tones for morning rituals. View full schedule and RSVP: [Your Aaiyeji Link]`,
  },
  {
    id: "hindi-ganesh",
    category: "Hindi",
    title: "शुभ विवाह हिंदी आमंत्रण (WhatsApp संदेश)",
    useCase: "Hindi family & elders",
    text: `॥ श्री गणेशाय नमः ॥ स्नेहीजन, ईश्वर की असीम कृपा से [वधू] एवं [वर] के शुभ विवाह के पावन अवसर पर आप सपरिवार सादर आमंत्रित हैं। सभी कार्यक्रम, समय, स्थान का नक्शा और RSVP देखने के लिए नीचे दिए लिंक को खोलें: [Your Aaiyeji Link]`,
  },
  {
    id: "hindi-modern",
    category: "Hindi",
    title: "मित्रों और सहकर्मियों के लिए हिंदी संदेश",
    useCase: "Hindi friends",
    text: `नमस्ते! हमें यह बताते हुए बेहद खुशी हो रही है कि [तारीख] को हमारी शादी है। हल्दी, संगीत से लेकर रिसेप्शन तक हर पल में आपका साथ हमारे लिए खास होगा। पूरा निमंत्रण और लोकेशन मैप यहाँ देखें: [Your Aaiyeji Link]`,
  },
  {
    id: "marathi-traditional",
    category: "Marathi",
    title: "मराठी लग्नपत्रिका आमंत्रण (पारंपारिक)",
    useCase: "Marathi family & elders",
    text: `॥ श्री गणेशाय नमः ॥ सस्नेह नमस्कार, आमच्या येथे चि. सौ. का. [वधू] व चि. [वर] यांचा शुभमंगल विवाह सोहळा [दिनांक] रोजी [ठिकाण] येथे संपन्न होत आहे. तरी आपण सहकुटुंब उपस्थित राहून वधू-वरास शुभआशीर्वाद द्यावेत ही नम्र विनंती. संपूर्ण कार्यक्रम व स्थळाचा नकाशा पाहण्यासाठी लिंक उघडा: [Your Aaiyeji Link]`,
  },
  {
    id: "marathi-friends",
    category: "Marathi",
    title: "मित्र-मैत्रिणींसाठी मराठी WhatsApp आमंत्रण",
    useCase: "Marathi friends",
    text: `नमस्कार मंडळी! [दिनांक] ला आमचं लग्न ठरलंय! हळद, संगीत आणि लग्नसोहळ्याला तुमची उपस्थिती हवीच. सर्व कार्यक्रमांची वेळ, लोकेशन मॅप आणि RSVP साठी आमची डिजिटल पत्रिका नक्की उघडा: [Your Aaiyeji Link]`,
  },
  {
    id: "tamil-friends",
    category: "Tamil",
    title: "Tamil wedding invitation wordings to invite friends (தமிழ் + English)",
    useCase: "Tamil kalyanam / Friends & family",
    text: `வணக்கம்! எங்கள் திருமண வைபவத்திற்கு ([Date], [Venue]) உங்கள் குடும்பத்தினருடன் அன்புடன் அழைக்கிறோம். முகூர்த்த நேரம், வழித்தடம் (Google Maps) மற்றும் RSVP விவரங்களை இங்கே பார்க்கவும் — Come bless us and celebrate with great filter coffee and sadya! [Your Aaiyeji Link]`,
  },
];

export const wordingFaqs: Faq[] = [
  {
    id: "wording-whatsapp-format",
    q: "How should I send a wedding invite message on WhatsApp?",
    a: "Keep your WhatsApp text to 2 or 3 warm lines with the couple's names, wedding date and one personalised invitation link. When you use an Aaiyeji link, WhatsApp automatically shows a rich preview card and guests tap once to open schedules, maps and RSVP without downloading a heavy PDF.",
  },
  {
    id: "wording-include",
    q: "What details should every wedding invite message include?",
    a: "Include who is getting married (and parents' names for formal family invites), the date, city or venue, and a clear way to view exact ceremony timings and directions. A link handles multiple functions and Google Maps cleanly without making the WhatsApp message too long.",
  },
  {
    id: "wording-boss",
    q: "How do I invite my boss or office colleagues politely on WhatsApp?",
    a: "Send a direct, respectful personal message rather than a forwarded broadcast. Mention the date, venue and that their blessings would mean a lot, followed by your invitation website link for timings and directions.",
  },
  ...getFaqs(["how-guests-open", "languages", "rsvp"]),
];
