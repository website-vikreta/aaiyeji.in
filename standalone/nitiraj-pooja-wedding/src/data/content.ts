export type Language = 'mr' | 'en';

export type InvitationVariant = 'full' | 'reception';

export type EventId = 'engagement' | 'haldi' | 'sangeet' | 'vadic' | 'reception';

export interface WeddingEventItem {
  id: EventId;
  title: string;
  time: string;
  dateLabel: string;
  description: string;
  venue: string;
}

export interface WeddingDaySchedule {
  id: 'day1' | 'day2';
  dayBadge: string;
  date: string;
  weekday: string;
  events: WeddingEventItem[];
}

export interface InvitationContent {
  metaTitle: string;
  metaDescription: string;
  opening: {
    ganeshMantra: string;
    invitationLead: string;
    groomName: string;
    conjunction: string;
    brideName: string;
    dates: string;
    scrollPrompt: string;
  };
  coupleIntro: {
    eyebrow: string;
    heading: string;
    groomFullName: string;
    brideFullName: string;
    dates: string;
    locationLine: string;
  };
  divineBlessings: {
    eyebrow: string;
    heading: string;
    verse: string;
  };
  dwarkaChapter: {
    eyebrow: string;
    heading: string;
    caption: string;
  };
  eventsSection: {
    eyebrow: string;
    heading: string;
    venueNote: string;
    days: WeddingDaySchedule[];
  };
  familyInvitation: {
    eyebrow: string;
    paragraph: string;
    hostsLabel: string;
    brideFamily: string;
    groomFamily: string;
  };
  venue: {
    eyebrow: string;
    resortName: string;
    address: string;
    sameVenueNote: string;
    ctaButton: string;
  };
  rsvp: {
    eyebrow: string;
    heading: string;
    deadlineNotice: string;
    guestNameLabel: string;
    guestNamePlaceholder: string;
    attendanceLabel: string;
    attendingOption: string;
    notAttendingOption: string;
    guestCountLabel: string;
    confirmCheckbox: string;
    submitButton: string;
    submittingButton: string;
    errors: {
      nameRequired: string;
      countInvalid: string;
      confirmRequired: string;
    };
    feedback: {
      successTitle: string;
      successMessage: string;
      unconfiguredTitle: string;
      unconfiguredMessage: string;
      errorTitle: string;
      errorMessage: string;
      copySummary: string;
      copiedSummary: string;
      editResponse: string;
    };
  };
  closing: {
    eyebrow: string;
    blessingMessage: string;
    coupleNames: string;
    dates: string;
  };
}

export const WEDDING_CONFIG = {
  mapsUrl: 'https://maps.app.goo.gl/WxZCssqd4NW5XgMt5?g_st=ac',
  aaiyejiUrl: 'https://aaiyeji.in',
  rsvpDeadlineISO: '2027-02-15',
  rsvpWhatsappNumber: '919130426472',
  rsvpWhatsappDisplay: '+91 91304 26472',
  rsvpEndpoint: (import.meta.env.VITE_RSVP_ENDPOINT as string | undefined)?.trim() || '',
};

export const INVITATION_CONTENT: Record<Language, InvitationContent> = {
  mr: {
    metaTitle: 'चि. नितीराज आणि चि. सौ. कां. पूजा | द्वारका दिव्य विवाह निमंत्रण | २०-२१ फेब्रुवारी २०२७',
    metaDescription:
      'श्री राधाकृष्णांच्या दिव्य साक्षीने चि. नितीराज महाजन आणि चि. सौ. कां. पूजा जाधव यांच्या शुभविवाह सोहळ्यास (२० व २१ फेब्रुवारी २०२७, स्टार रिसॉर्ट, भुसावळ) सस्नेह निमंत्रण.',
    opening: {
      ganeshMantra: '|| श्री कृष्णाय नमः ||',
      invitationLead: 'श्री राधाकृष्णांच्या दिव्य साक्षीने मंगल विवाह निमंत्रण',
      groomName: 'चि. नितीराज',
      conjunction: 'आणि',
      brideName: 'चि. सौ. कां. पूजा',
      dates: '२० आणि २१ फेब्रुवारी २०२७',
      scrollPrompt: 'निमंत्रण पाहण्यासाठी खाली स्क्रोल करा.',
    },
    coupleIntro: {
      eyebrow: 'दोन जीवांचे पवित्र मिलन',
      heading: 'प्रेम आणि विश्वासाचे शाश्वत बंधन',
      groomFullName: 'चि. नितीराज महाजन',
      brideFullName: 'चि. सौ. कां. पूजा जाधव',
      dates: '२० आणि २१ फेब्रुवारी २०२७',
      locationLine: 'स्टार रिसॉर्ट, वांजोदा रोड, भुसावळ, महाराष्ट्र',
    },
    divineBlessings: {
      eyebrow: 'श्री राधामाधवांची अखंड कृपा',
      heading: 'दिव्य आशीर्वाद',
      verse:
        'कदंबवृक्षाच्या छायेत फुललेले हे अद्वैत प्रेम, दोन जीवांच्या पवित्र मिलनास अनंत सुख, शांती आणि समृद्धी देवो.',
    },
    dwarkaChapter: {
      eyebrow: 'सुवर्ण द्वारकानगरी',
      heading: 'श्रीकृष्णाच्या दिव्य नगरीत मंगल उत्सव',
      caption:
        'समुद्रलहरींच्या सुवर्ण प्रतिबिंबात आणि मंदिराच्या घंटानादात सजलेला हा दोन दिवसांचा मंगल सोहळा.',
    },
    eventsSection: {
      eyebrow: 'मंगल कार्यक्रमाची रूपरेषा',
      heading: 'विवाह सोहळे',
      venueNote: 'सर्व पाचही मंगल सोहळे स्टार रिसॉर्ट, भुसावळ येथे संपन्न होतील.',
      days: [
        {
          id: 'day1',
          dayBadge: 'दिवस पहिला',
          date: '२० फेब्रुवारी २०२७',
          weekday: 'शनिवार',
          events: [
            {
              id: 'engagement',
              title: 'साखरपुडा',
              time: '३:०० PM – ४:०० PM',
              dateLabel: 'शनिवार, २० फेब्रुवारी २०२७',
              description:
                'अंगठी बदली, पुष्पसजावट आणि दोन्ही परिवारांच्या स्नेहपूर्ण आशीर्वादांचा मंगल दुपारचा सोहळा.',
              venue: 'स्टार रिसॉर्ट, भुसावळ',
            },
            {
              id: 'haldi',
              title: 'हळद',
              time: '५:०० PM – ६:०० PM',
              dateLabel: 'शनिवार, २० फेब्रुवारी २०२७',
              description:
                'सुवर्ण हळदीचा रंग, झेंडूची ताजी फुले आणि कुटुंबीयांच्या आनंदी उत्साहात विवाह पर्वाचे स्वागत.',
              venue: 'स्टार रिसॉर्ट, भुसावळ',
            },
            {
              id: 'sangeet',
              title: 'संगीत सोहळा',
              time: '८:०० PM – १०:०० PM',
              dateLabel: 'शनिवार, २० फेब्रुवारी २०२७',
              description:
                'बांसुरीचे मधुर सूर, दीपमाळांची आरास आणि संगीत-नृत्याने सजलेली अविस्मरणीय संध्याकाळ.',
              venue: 'स्टार रिसॉर्ट, भुसावळ',
            },
          ],
        },
        {
          id: 'day2',
          dayBadge: 'दिवस दुसरा',
          date: '२१ फेब्रुवारी २०२७',
          weekday: 'रविवार',
          events: [
            {
              id: 'vadic',
              title: 'वैदिक विवाह',
              time: '१०:०० AM',
              dateLabel: 'रविवार, २१ फेब्रुवारी २०२७',
              description:
                'पवित्र अग्नीच्या साक्षीने, पुष्पमंडपात व वेदमंत्रांच्या घोषात नितीराज आणि पूजा यांचा शुभविवाह सोहळा.',
              venue: 'स्टार रिसॉर्ट, भुसावळ',
            },
            {
              id: 'reception',
              title: 'स्वागत समारंभ',
              time: '७:०० PM',
              dateLabel: 'रविवार, २१ फेब्रुवारी २०२७',
              description:
                'नवदाम्पत्यास शुभाशीर्वाद देण्यासाठी सुवर्ण प्रकाशात सजलेली स्नेहपूर्ण स्वागत संध्याकाळ.',
              venue: 'स्टार रिसॉर्ट, भुसावळ',
            },
          ],
        },
      ],
    },
    familyInvitation: {
      eyebrow: 'स्नेहपूर्ण आमंत्रण',
      paragraph:
        'श्री राधाकृष्णांच्या कृपाशीर्वादाने आणि वडीलधाऱ्यांच्या आशीर्वादाने आमचे चिरंजीव नितीराज आणि चि. सौ. कां. पूजा यांच्या शुभविवाह सोहळ्यास आपण सहकुटुंब उपस्थित राहून नवदाम्पत्यास शुभाशीर्वाद द्यावेत, ही नम्र विनंती.',
      hostsLabel: 'निमंत्रक परिवार',
      brideFamily: 'जाधव परिवार',
      groomFamily: 'महाजन परिवार',
    },
    venue: {
      eyebrow: 'विवाह सोहळ्याचे ठिकाण',
      resortName: 'स्टार रिसॉर्ट',
      address: 'स्टार रिसॉर्ट, वांजोदा रोड, भुसावळ, महाराष्ट्र',
      sameVenueNote: 'सर्व पाचही मंगल सोहळे या एकाच स्थळी आयोजित करण्यात आले आहेत.',
      ctaButton: 'स्थळ कसे गाठाल?',
    },
    rsvp: {
      eyebrow: 'आपला प्रतिसाद',
      heading: 'आपली उपस्थिती आम्हाला आनंद देईल!',
      deadlineNotice: 'कृपया १५ फेब्रुवारी २०२७ पूर्वी आपला प्रतिसाद कळवावा.',
      guestNameLabel: 'पाहुण्याचे नाव',
      guestNamePlaceholder: 'आपले पूर्ण नाव प्रविष्ट करा',
      attendanceLabel: 'उपस्थिती',
      attendingOption: 'उपस्थित राहणार',
      notAttendingOption: 'उपस्थित राहू शकणार नाही',
      guestCountLabel: 'उपस्थित राहणाऱ्या पाहुण्यांची संख्या',
      confirmCheckbox: 'होय, मी पुष्टी करतो/करते.',
      submitButton: 'RSVP पाठवा',
      submittingButton: 'पाठवत आहे...',
      errors: {
        nameRequired: 'कृपया पाहुण्याचे पूर्ण नाव लिहा.',
        countInvalid: 'कृपया किमान १ पाहुण्याची संख्या निवडा.',
        confirmRequired: 'कृपया "होय, मी पुष्टी करतो/करते." या पर्यायावर टिक करा.',
      },
      feedback: {
        successTitle: 'मनःपूर्वक धन्यवाद! आपला प्रतिसाद नोंदवला गेला आहे.',
        successMessage:
          'नितीराज आणि पूजा यांच्या शुभविवाह सोहळ्यासाठी आपली नोंदणी यशस्वीरीत्या जतन झाली आहे. आपल्या स्वागतासाठी आम्ही उत्सुक आहोत.',
        unconfiguredTitle: 'ऑनलाइन RSVP संग्रह सेवा अद्याप जोडलेली नाही',
        unconfiguredMessage:
          'आपली माहिती पूर्णपणे वैध आहे; मात्र Google Sheets किंवा Firebase बॅकएंड (VITE_RSVP_ENDPOINT) अद्याप जोडलेला नसल्याने हा प्रतिसाद सर्व्हरवर जतन झालेला नाही. आपण खालील सारांश कॉपी करून पाठवू शकता.',
        errorTitle: 'प्रतिसाद पाठवताना तांत्रिक अडचण आली',
        errorMessage:
          'सध्या RSVP सर्व्हरशी संपर्क होऊ शकला नाही. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा किंवा खालील सारांश कॉपी करा.',
        copySummary: 'RSVP सारांश कॉपी करा',
        copiedSummary: 'सारांश कॉपी झाला!',
        editResponse: 'माहिती बदला',
      },
    },
    closing: {
      eyebrow: 'अंतःकरणपूर्वक निमंत्रण',
      blessingMessage: 'आपल्या प्रेमळ उपस्थितीची आणि आशीर्वादांची आम्ही आतुरतेने वाट पाहत आहोत.',
      coupleNames: 'नितीराज & पूजा',
      dates: '२० – २१ फेब्रुवारी २०२७',
    },
  },
  en: {
    metaTitle: 'Nitiraj & Pooja | The Divine Kingdom of Krishna | 20-21 February 2027',
    metaDescription:
      'In the divine witness of Radha and Krishna, we warmly invite you to the wedding celebrations of Nitiraj Mahajan and Pooja Jadhav on 20–21 February 2027 at Star Resort, Bhusawal.',
    opening: {
      ganeshMantra: '|| श्री कृष्णाय नमः ||',
      invitationLead: 'In the Divine Witness of Shree Radha-Krishna · Wedding Invitation',
      groomName: 'Nitiraj',
      conjunction: 'and',
      brideName: 'Pooja',
      dates: '20 & 21 February 2027',
      scrollPrompt: 'Scroll gently below to view the invitation.',
    },
    coupleIntro: {
      eyebrow: 'The Sacred Union of Two Souls',
      heading: 'A Promise Blessed in Eternity',
      groomFullName: 'Nitiraj Mahajan',
      brideFullName: 'Pooja Jadhav',
      dates: '20 & 21 February 2027',
      locationLine: 'Star Resort, Vanjoda Road, Bhusawal, Maharashtra',
    },
    divineBlessings: {
      eyebrow: 'Eternal Grace of Radha & Madhava',
      heading: 'Divine Blessings',
      verse:
        'May the timeless devotion that blossomed beneath the Kadamba boughs bless this sacred union with harmony, peace, and everlasting joy.',
    },
    dwarkaChapter: {
      eyebrow: 'The Golden Kingdom of Dwarka',
      heading: 'A Royal Celebration by the Sacred Sea',
      caption:
        'Where golden sunlight dances across turquoise waters and temple bells herald two cherished days of family, melody, and sacred vows.',
    },
    eventsSection: {
      eyebrow: 'Order of Ceremonies',
      heading: 'Wedding Celebrations',
      venueNote: 'All five celebrations take place at Star Resort, Bhusawal.',
      days: [
        {
          id: 'day1',
          dayBadge: 'Day 1',
          date: '20 February 2027',
          weekday: 'Saturday',
          events: [
            {
              id: 'engagement',
              title: 'Engagement',
              time: '3:00 PM – 4:00 PM',
              dateLabel: 'Saturday, 20 February 2027',
              description:
                'An intimate afternoon of rings, floral garlands, and warm blessings celebrating the promise of togetherness.',
              venue: 'Star Resort, Bhusawal',
            },
            {
              id: 'haldi',
              title: 'Haldi',
              time: '5:00 PM – 6:00 PM',
              dateLabel: 'Saturday, 20 February 2027',
              description:
                'Golden hues of sacred turmeric, fragrant marigolds, and joyful family warmth welcoming the wedding festivities.',
              venue: 'Star Resort, Bhusawal',
            },
            {
              id: 'sangeet',
              title: 'Sangeet',
              time: '8:00 PM – 10:00 PM',
              dateLabel: 'Saturday, 20 February 2027',
              description:
                'An enchanting evening of soulful melodies, bansuri echoes, glowing lamps, and celebratory dances.',
              venue: 'Star Resort, Bhusawal',
            },
          ],
        },
        {
          id: 'day2',
          dayBadge: 'Day 2',
          date: '21 February 2027',
          weekday: 'Sunday',
          events: [
            {
              id: 'vadic',
              title: 'Vedic Wedding Ceremony',
              time: '10:00 AM',
              dateLabel: 'Sunday, 21 February 2027',
              description:
                'Beneath the floral mandap and beside the sacred fire, Nitiraj and Pooja unite in timeless Vedic rituals and vows.',
              venue: 'Star Resort, Bhusawal',
            },
            {
              id: 'reception',
              title: 'Reception',
              time: '7:00 PM',
              dateLabel: 'Sunday, 21 February 2027',
              description:
                'A gracious royal evening under golden lights welcoming family and friends to bless the newlyweds.',
              venue: 'Star Resort, Bhusawal',
            },
          ],
        },
      ],
    },
    familyInvitation: {
      eyebrow: 'Cordial Family Invitation',
      paragraph:
        'With the divine grace of Shree Radha-Krishna and the loving blessings of our elders, we cordially request the honour of your presence with family to shower your blessings upon Nitiraj Mahajan and Pooja Jadhav as they begin their sacred journey together.',
      hostsLabel: 'Warmly Invited By',
      brideFamily: 'Jadhav Family',
      groomFamily: 'Mahajan Family',
    },
    venue: {
      eyebrow: 'Wedding Destination',
      resortName: 'Star Resort',
      address: 'Star Resort, Vanjoda Road, Bhusawal, Maharashtra.',
      sameVenueNote: 'All five celebrations will take place at Star Resort.',
      ctaButton: 'Get Directions',
    },
    rsvp: {
      eyebrow: 'Kindly Respond',
      heading: 'Your Presence Will Bring Us Immense Joy!',
      deadlineNotice: 'Please share your response before 15 February 2027.',
      guestNameLabel: 'Guest Name',
      guestNamePlaceholder: 'Enter your full name',
      attendanceLabel: 'Attendance Status',
      attendingOption: 'Attending',
      notAttendingOption: 'Not Attending',
      guestCountLabel: 'Number of Guests Attending',
      confirmCheckbox: 'Yes, I confirm.',
      submitButton: 'Send RSVP',
      submittingButton: 'Sending...',
      errors: {
        nameRequired: 'Please enter the guest name.',
        countInvalid: 'Please enter at least 1 attending guest.',
        confirmRequired: 'Please tick "Yes, I confirm." before submitting.',
      },
      feedback: {
        successTitle: 'Thank You! Your RSVP Has Been Recorded.',
        successMessage:
          'We have received your confirmation for the wedding celebrations of Nitiraj and Pooja and eagerly await your presence.',
        unconfiguredTitle: 'Online RSVP Storage Not Yet Connected',
        unconfiguredMessage:
          'Your details passed validation, but a live Google Sheets or Firebase endpoint (VITE_RSVP_ENDPOINT) is not configured yet, so this response has NOT been stored on a server. You may copy your summary below.',
        errorTitle: 'Unable to Reach RSVP Service',
        errorMessage:
          'We could not submit your response right now. Please try again shortly or copy your RSVP summary below.',
        copySummary: 'Copy RSVP Summary',
        copiedSummary: 'Summary Copied!',
        editResponse: 'Edit Response',
      },
    },
    closing: {
      eyebrow: 'With Love & Devotion',
      blessingMessage: 'We eagerly await your loving presence and heartfelt blessings.',
      coupleNames: 'Nitiraj & Pooja',
      dates: '20 – 21 February 2027',
    },
  },
};

/**
 * Dedicated Wedding & Reception edition served at /reception (Marathi)
 * and /reception/en (English). Preserves all original invitation details
 * while featuring exclusively the two Sunday (21 February 2027) ceremonies:
 * Vedic Wedding Ceremony (10:00 AM) and Reception (7:00 PM).
 */
export const RECEPTION_INVITATION_CONTENT: Record<Language, InvitationContent> = {
  mr: {
    ...INVITATION_CONTENT.mr,
    metaTitle: 'चि. नितीराज आणि चि. सौ. कां. पूजा | विवाह व स्वागत समारंभ | २१ फेब्रुवारी २०२७',
    metaDescription:
      'श्री राधाकृष्णांच्या दिव्य साक्षीने चि. नितीराज महाजन आणि चि. सौ. कां. पूजा जाधव यांच्या शुभविवाह व स्वागत समारंभास (२१ फेब्रुवारी २०२७, स्टार रिसॉर्ट, भुसावळ) सस्नेह निमंत्रण.',
    opening: {
      ...INVITATION_CONTENT.mr.opening,
      dates: '२१ फेब्रुवारी २०२७',
    },
    coupleIntro: {
      ...INVITATION_CONTENT.mr.coupleIntro,
      dates: '२१ फेब्रुवारी २०२७',
    },
    dwarkaChapter: {
      ...INVITATION_CONTENT.mr.dwarkaChapter,
      caption:
        'समुद्रलहरींच्या सुवर्ण प्रतिबिंबात आणि मंदिराच्या घंटानादात सजलेला हा मंगल विवाह व स्वागत सोहळा.',
    },
    eventsSection: {
      ...INVITATION_CONTENT.mr.eventsSection,
      venueNote: 'दोन्ही मंगल सोहळे स्टार रिसॉर्ट, भुसावळ येथे संपन्न होतील.',
      days: [
        {
          ...INVITATION_CONTENT.mr.eventsSection.days[1],
          dayBadge: 'विवाह व स्वागत',
        },
      ],
    },
    venue: {
      ...INVITATION_CONTENT.mr.venue,
      sameVenueNote: 'दोन्ही मंगल सोहळे या एकाच स्थळी आयोजित करण्यात आले आहेत.',
    },
    closing: {
      ...INVITATION_CONTENT.mr.closing,
      dates: '२१ फेब्रुवारी २०२७',
    },
  },
  en: {
    ...INVITATION_CONTENT.en,
    metaTitle: 'Nitiraj & Pooja | Wedding & Reception | 21 February 2027',
    metaDescription:
      'In the divine witness of Radha and Krishna, we warmly invite you to the wedding ceremony and reception of Nitiraj Mahajan and Pooja Jadhav on 21 February 2027 at Star Resort, Bhusawal.',
    opening: {
      ...INVITATION_CONTENT.en.opening,
      dates: '21 February 2027',
    },
    coupleIntro: {
      ...INVITATION_CONTENT.en.coupleIntro,
      dates: '21 February 2027',
    },
    dwarkaChapter: {
      ...INVITATION_CONTENT.en.dwarkaChapter,
      caption:
        'Where golden sunlight dances across turquoise waters and temple bells herald a cherished day of family, sacred vows, and royal celebration.',
    },
    eventsSection: {
      ...INVITATION_CONTENT.en.eventsSection,
      venueNote: 'Both celebrations take place at Star Resort, Bhusawal.',
      days: [
        {
          ...INVITATION_CONTENT.en.eventsSection.days[1],
          dayBadge: 'Wedding & Reception',
        },
      ],
    },
    venue: {
      ...INVITATION_CONTENT.en.venue,
      sameVenueNote: 'Both celebrations will take place at Star Resort.',
    },
    closing: {
      ...INVITATION_CONTENT.en.closing,
      dates: '21 February 2027',
    },
  },
};
