/* ==========================================================================
   VidyaSetu AI — Core Curriculum, Localization, Project Lab & Career Data
   HACKFINITY'26 Submission | Zero external runtime dependencies
   ========================================================================== */

const VIDYASETU_DATA = (() => {
  const EDUCATION_STAGES = {
    primary: {
      id: "primary",
      name: "Primary School",
      range: "Classes 1–5",
      framework: "NEP 2020 Foundational & Preparatory",
      focus: "Curiosity, foundational numeracy & literacy, storytelling, kitchen science, drawing, and joyful movement games.",
      mentorTone: "Warm, playful, story-driven mentor who uses simple everyday objects (pebbles, rotis, mango trees, kites) and asks gentle one-step questions.",
      recommendedAge: "6–11 years"
    },
    secondary: {
      id: "secondary",
      name: "Secondary & Sr. Secondary",
      range: "Classes 6–12",
      framework: "NCERT / CBSE / State Boards",
      focus: "Conceptual clarity, board exam readiness, stream discovery, vocational foundations, competitive basics, and school sports strategy.",
      mentorTone: "Encouraging NCERT-aligned tutor who connects board concepts to village & town real life, tests understanding with Socratic prompts, and builds exam confidence.",
      recommendedAge: "11–18 years"
    },
    university: {
      id: "university",
      name: "University & Vocational",
      range: "UG / Diploma / ITI",
      framework: "UGC / AICTE / NSDC Aligned",
      focus: "Applied engineering, rural enterprise & finance, liberal arts, applied sciences, sports management, and industry-ready portfolios.",
      mentorTone: "Sharp, practical career & technical mentor who challenges assumptions, asks trade-off questions, and guides portfolio-grade execution.",
      recommendedAge: "18+ years"
    }
  };

  const STREAMS = {
    arts: {
      id: "arts",
      name: "Arts & Humanities",
      shortName: "Arts",
      accent: "#9D174D",
      softBg: "#FDF2F8",
      tagline: "History, Literature, Visual & Performing Arts, Civics, Local Heritage",
      packKb: 64,
      youtubeIntro: {
        title: "NCERT Official — Arts & Humanities Intro",
        channelUrl: "https://www.youtube.com/@NCERTOFFICIAL",
        searchPrefix: "NCERT Arts Humanities History Civics",
        description: "Explore official NCERT & PM eVIDYA video lessons introducing Indian History, Literature, Civics, and Cultural Arts."
      }
    },
    commerce: {
      id: "commerce",
      name: "Commerce & Enterprise",
      shortName: "Commerce",
      accent: "#B45309",
      softBg: "#FEF3C7",
      tagline: "Financial Literacy, Accounting, Rural Micro-Business, Economics, Digital Marketing",
      packKb: 68,
      youtubeIntro: {
        title: "NCERT Official — Commerce & Economics Intro",
        channelUrl: "https://www.youtube.com/@NCERTOFFICIAL",
        searchPrefix: "NCERT Commerce Accountancy Business Studies Economics",
        description: "Watch official NCERT classes introducing Accountancy, Economics, Financial Literacy, and Indian Enterprise."
      }
    },
    science: {
      id: "science",
      name: "Science",
      shortName: "Science",
      accent: "#0F766E",
      softBg: "#CCFBF1",
      tagline: "Physics, Chemistry, Biology, Environmental Science & Low-Cost Home Labs",
      packKb: 72,
      youtubeIntro: {
        title: "Khan Academy India — Science Intro",
        channelUrl: "https://www.youtube.com/@KhanAcademyIndia-English",
        searchPrefix: "Khan Academy India NCERT Science",
        description: "Watch free concept-first Indian curriculum videos introducing Physics, Chemistry, Biology, and Environmental Science."
      }
    },
    engineering: {
      id: "engineering",
      name: "Engineering & Tech",
      shortName: "Engineering",
      accent: "#1D4ED8",
      softBg: "#DBEAFE",
      tagline: "Logic & Coding, Circuits, Agricultural Engineering, Design Thinking",
      packKb: 76,
      youtubeIntro: {
        title: "NPTEL (IIT) — Engineering & Tech Intro",
        channelUrl: "https://www.youtube.com/@iit",
        searchPrefix: "NPTEL IIT Engineering Basics India",
        description: "Discover official IIT/NPTEL open lectures introducing Logic, Electronics, Design Thinking, and Rural Engineering."
      }
    },
    sports: {
      id: "sports",
      name: "Sports & Physical Ed",
      shortName: "Sports",
      accent: "#15803D",
      softBg: "#DCFCE7",
      tagline: "No-Gear Fitness, Kabaddi/Cricket/Kho-Kho/Athletics, Budget Nutrition & Pathways",
      packKb: 62,
      youtubeIntro: {
        title: "Khelo India Official — Sports Intro",
        channelUrl: "https://www.youtube.com/@KheloIndiaofficial",
        searchPrefix: "Khelo India Sports Fitness Kabaddi Athletics",
        description: "Explore official Khelo India & SAI videos introducing grassroots athletics, Kabaddi, fitness drills, and athlete pathways."
      }
    }
  };

  const LANGUAGES = {
    en: {
      code: "en",
      native: "English",
      greeting: "Namaste! Let us explore together step by step.",
      socraticClosing: "What do you think happens next if we test this in your own neighbourhood?",
      mentorLabels: {
        example: "Real-Life Analogy",
        keyIdea: "Key Idea",
        tryThis: "Try This",
        project: "₹0 Practical Project",
        materials: "Materials",
        firstStep: "First Step",
        goal: "Goal",
        career: "Indian Career Pathway",
        exams: "Exams & Portals",
        scholarships: "Scholarships",
        careers: "Careers (Local & Remote)",
        quizPrompt: "Tap an option below and tell me why you chose it!"
      },
      dir: "ltr"
    },
    hi: {
      code: "hi",
      native: "हिन्दी",
      greeting: "नमस्ते! आइए हम इसे सरल रोज़मर्रा के उदाहरणों से समझें।",
      socraticClosing: "आप अपने गाँव या घर की किसी चीज़ से इसे कैसे जोड़कर देखेंगे?",
      mentorLabels: {
        example: "दैनिक जीवन का उदाहरण",
        keyIdea: "मुख्य बात",
        tryThis: "इसे करके देखें",
        project: "₹0 प्रैक्टिकल प्रोजेक्ट",
        materials: "सामग्री",
        firstStep: "पहला कदम",
        goal: "लक्ष्य",
        career: "भारतीय करियर मार्ग",
        exams: "परीक्षाएँ और पोर्टल",
        scholarships: "छात्रवृत्तियाँ",
        careers: "करियर (स्थानीय और रिमोट)",
        quizPrompt: "नीचे एक विकल्प चुनें और बताएं कि आपने यह क्यों चुना!"
      },
      dir: "ltr"
    },
    ta: {
      code: "ta",
      native: "தமிழ்",
      greeting: "வணக்கம்! அன்றாட வாழ்க்கை உதாரணங்களுடன் படிப்படியாகக் கற்போம்.",
      socraticClosing: "உங்கள் ஊரில் உள்ள ஒரு உதாரணத்துடன் இதை எப்படி இணைப்பீர்கள்?",
      mentorLabels: {
        example: "அன்றாட வாழ்க்கை உதாரணம்",
        keyIdea: "முக்கிய கருத்து",
        tryThis: "இதை முயற்சி செய்",
        project: "₹0 செய்முறைத் திட்டம்",
        materials: "தேவையான பொருட்கள்",
        firstStep: "முதல் படி",
        goal: "நோக்கம்",
        career: "இந்திய தொழில் வழிகள்",
        exams: "தேர்வுகள் & போர்ட்டல்கள்",
        scholarships: "உதவித்தொகைகள்",
        careers: "வேலைவாய்ப்புகள்",
        quizPrompt: "கீழே ஒரு பதிலைத் தேர்ந்தெடுத்து, ஏன் அதைத் தேர்ந்தெடுத்தீர்கள் எனச் சொல்லுங்கள்!"
      },
      dir: "ltr"
    },
    kn: {
      code: "kn",
      native: "ಕನ್ನಡ",
      greeting: "ನಮಸ್ಕಾರ! ನಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಕಲಿಯೋಣ.",
      socraticClosing: "ನಿಮ್ಮ ಮನೆ ಅಥವಾ ಊರಿನ ಉದಾಹರಣೆಯಲ್ಲಿ ಇದನ್ನು ಹೇಗೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ?",
      mentorLabels: {
        example: "ದೈನಂದಿನ ಉದಾಹರಣೆ",
        keyIdea: "ಮುಖ್ಯ ಅಂಶ",
        tryThis: "ಇದನ್ನು ಪ್ರಯತ್ನಿಸಿ",
        project: "₹0 ಪ್ರಾಯೋಗಿಕ ಪ್ರಾಜೆಕ್ಟ್",
        materials: "ಸಾಮಗ್ರಿಗಳು",
        firstStep: "ಮೊದಲ ಹೆಜ್ಜೆ",
        goal: "ಗುರಿ",
        career: "ಭಾರತೀಯ ವೃತ್ತಿ ಮಾರ್ಗ",
        exams: "ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಪೋರ್ಟಲ್‌ಗಳು",
        scholarships: "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು",
        careers: "ವೃತ್ತಿ ಅವಕಾಶಗಳು",
        quizPrompt: "ಕೆಳಗಿನ ಒಂದು ಆಯ್ಕೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ಏಕೆ ಆರಿಸಿದಿರಿ ಎಂದು ಹೇಳಿ!"
      },
      dir: "ltr"
    },
    ml: {
      code: "ml",
      native: "മലയാളം",
      greeting: "നമസ്കാരം! നമ്മുടെ ചുറ്റുപാടുമുള്ള ഉദാഹരണങ്ങളിലൂടെ നമുക്ക് പഠിക്കാം.",
      socraticClosing: "നിങ്ങളുടെ വീട്ടിലോ നാട്ടിലോ ഇത് എങ്ങനെ പരീക്ഷിച്ചു നോക്കാം?",
      mentorLabels: {
        example: "ദൈനംദിന ഉദಾಹരണം",
        keyIdea: "പ്രധാന ആശയം",
        tryThis: "ഇത് പരീക്ഷിക്കൂ",
        project: "₹0 പ്രായോഗിക പ്രോജക്ട്",
        materials: "സാമഗ്രികൾ",
        firstStep: "ആദ്യ പടി",
        goal: "ലക്ഷ്യം",
        career: "ഇന്ത്യൻ കരിയർ വഴി",
        exams: "പരീക്ഷകളും പോർട്ടലുകളും",
        scholarships: "സ്കോളർഷിപ്പുകൾ",
        careers: "തൊഴിൽ അവസരങ്ങൾ",
        quizPrompt: "താഴെയുള്ള ഒരു ഉത്തരം തിരഞ്ഞെടുത്ത് എന്തുകൊണ്ട് അത് തിരഞ്ഞെടുത്തു എന്ന് പറയൂ!"
      },
      dir: "ltr"
    },
    bn: {
      code: "bn",
      native: "বাংলা",
      greeting: "নমস্কার! আমাদের দৈনন্দিন জীবনের উদাহরণ দিয়ে সহজভাবে শিখি।",
      socraticClosing: "তোমার নিজের পাড়া বা বাড়ির কোন উদাহরণে এটি দেখা যায়?",
      mentorLabels: {
        example: "দৈনন্দিন উদাহরণ",
        keyIdea: "মূল ধারণা",
        tryThis: "এটি চেষ্টা করো",
        project: "₹0 প্র্যাকটিক্যাল প্রজেক্ট",
        materials: "উপকরণ",
        firstStep: "প্রথম ধাপ",
        goal: "লক্ষ্য",
        career: "ভারতীয় ক্যারিয়ার পথ",
        exams: "পরীক্ষা ও পোর্টাল",
        scholarships: "বৃত্তি সমূহ",
        careers: "ক্যারিয়ার (স্থানীয় ও রিমোট)",
        quizPrompt: "নিচের একটি বিকল্প বেছে নাও এবং কেন তা বেছে নিলে বলো!"
      },
      dir: "ltr"
    }
  };

  const TRANSLATIONS = {
    en: {
      tagline: "AI Learning Bridge for Rural & Underserved India",
      tabCurriculum: "Curriculum & Offline Packs",
      tabMentor: "AI Socratic Mentor",
      tabLab: "Zero-Cost Project Lab",
      tabExplorer: "Curiosity & Careers",
      tabJudge: "Judge Impact View",
      offlineLabel: "Offline Mode",
      onlineLabel: "Online",
      dataSaverLabel: "Data-Saver",
      savedLabel: "saved",
      downloadPack: "Download Offline Pack",
      downloadedPack: "Cached Offline",
      openLesson: "Open Lesson",
      onlinePack: "Online Pack",
      downloadStreamPack: "Cache Full Stream Pack",
      markComplete: "Mark Completed",
      completedLabel: "Completed",
      askMentorBtn: "Ask AI Mentor",
      generateProjectBtn: "Find Matching Projects",
      sendBtn: "Send",
      mentorPlaceholder: "Ask any question about your lesson, exam, or daily life...",
      chipExample: "Explain using a village/daily-life example",
      chipQuiz: "Quiz me on this topic",
      chipProject: "Suggest a zero-cost practical project",
      chipCareer: "Show career paths in India",
      heroHeadline: "Quality mentorship across every stage, even on 2G or offline.",
      heroSub: "Aligned with NEP 2020, NCERT, and UGC/AICTE across Arts, Commerce, Science, Engineering, and Sports.",
      streamsHeading: "Select a Learning Stream",
      resourcesHeading: "What resources do you have right now?",
      portfolioHeading: "Student Skill Portfolio",
      curiosityHeading: "Discover Your Hidden Talent",
      careerHeading: "Indian Career & Scholarship Roadmap",
      switchProfile: "Switch Student",
      offlineBannerText: "Offline Simulator Active — Reading cached packs from device storage. Offline Socratic Mentor remains available.",
      lockedOfflineMsg: "This lesson pack is not cached for offline study yet. Switch to Online mode to download it ({kb} KB).",
      youtubeIntroHeading: "YouTube Subject Introduction",
      watchSubjectIntro: "Open Subject Channel on YouTube",
      watchTopicSearch: "Watch Lesson Topic on YouTube",
      youtubeOfflineNote: "Offline Simulator is ON — YouTube links require internet, while the cached text lesson above works offline.",
      youtubeDataSaverNote: "Data-Saver tip: streaming video uses ~15–40 MB; this text lesson uses 0 KB extra."
    },
    hi: {
      tagline: "ग्रामीण और वंचित भारत के लिए एआई शिक्षा सेतु",
      tabCurriculum: "पाठ्यक्रम और ऑफ़लाइन पैक",
      tabMentor: "एआई सॉक्रेटिक मेंटर",
      tabLab: "शून्य-लागत प्रोजेक्ट लैब",
      tabExplorer: "रुचि और करियर पथ",
      tabJudge: "जज इम्पैक्ट डैशबोर्ड",
      offlineLabel: "ऑफ़लाइन मोड",
      onlineLabel: "ऑनलाइन",
      dataSaverLabel: "डेटा-सेवर",
      savedLabel: "बचाया",
      downloadPack: "ऑफ़लाइन पैक डाउनलोड करें",
      downloadedPack: "ऑफ़लाइन सेव है",
      openLesson: "पाठ खोलें",
      onlinePack: "ऑनलाइन पैक",
      downloadStreamPack: "पूरा स्ट्रीम पैक सेव करें",
      markComplete: "पूर्ण चिह्नित करें",
      completedLabel: "पूर्ण",
      askMentorBtn: "एआई मेंटर से पूछें",
      generateProjectBtn: "प्रोजेक्ट खोजें",
      sendBtn: "भेजें",
      mentorPlaceholder: "अपने पाठ, परीक्षा या दैनिक जीवन से जुड़ा कोई भी प्रश्न पूछें...",
      chipExample: "गाँव या दैनिक जीवन के उदाहरण से समझाएँ",
      chipQuiz: "इस विषय पर मेरी प्रश्नोत्तरी लें",
      chipProject: "बिना खर्च वाला प्रैक्टिकल प्रोजेक्ट सुझाएँ",
      chipCareer: "भारत में करियर के अवसर दिखाएँ",
      heroHeadline: "हर कक्षा के लिए सटीक मार्गदर्शन — धीमे इंटरनेट और ऑफ़लाइन में भी।",
      heroSub: "कला, वाणिज्य, विज्ञान, इंजीनियरिंग और खेलों में NEP 2020, NCERT और UGC/AICTE के अनुरूप।",
      streamsHeading: "अपना विषय क्षेत्र चुनें",
      resourcesHeading: "आपके पास अभी कौन-से संसाधन उपलब्ध हैं?",
      portfolioHeading: "छात्र कौशल पोर्टफोलियो",
      curiosityHeading: "अपनी छिपी प्रतिभा पहचानें",
      careerHeading: "भारतीय करियर और छात्रवृत्ति रोडमैप",
      switchProfile: "प्रोफ़ाइल बदलें",
      offlineBannerText: "ऑफ़लाइन सिम्युलेटर चालू है — सेव किए गए पैक और ऑफ़लाइन एआई मेंटर काम कर रहे हैं।",
      lockedOfflineMsg: "यह पाठ ऑफ़लाइन सेव नहीं है। डाउनलोड करने के लिए ऑनलाइन मोड चालू करें ({kb} KB)।",
      youtubeIntroHeading: "YouTube विषय परिचय",
      watchSubjectIntro: "YouTube पर विषय चैनल खोलें",
      watchTopicSearch: "YouTube पर इस पाठ के वीडियो देखें",
      youtubeOfflineNote: "ऑफ़लाइन सिम्युलेटर चालू है — YouTube लिंक के लिए इंटरनेट चाहिए, जबकि ऊपर दिया पाठ ऑफ़लाइन चलता है।",
      youtubeDataSaverNote: "डेटा-सेवर सुझाव: वीडियो स्ट्रीमिंग में ~15–40 MB खर्च होता है; यह टेक्स्ट पाठ 0 KB में चलता है।"
    },
    ta: {
      tagline: "கிராமப்புற இந்திய மாணவர்களுக்கான AI கற்றல் பாலம்",
      tabCurriculum: "பாடத்திட்டம் & ஆஃப்லைன்",
      tabMentor: "AI வழிகாட்டி",
      tabLab: "செலவில்லா செயல்முறை ஆய்வகம்",
      tabExplorer: "திறன் & வேலைவாய்ப்பு",
      tabJudge: "தாக்கப் பார்வை",
      offlineLabel: "ஆஃப்லைன்",
      onlineLabel: "ஆன்லைன்",
      dataSaverLabel: "டேட்டா சேமிப்பு",
      savedLabel: "சேமிப்பு",
      downloadPack: "ஆஃப்லைனில் சேமி",
      downloadedPack: "சேமிக்கப்பட்டது",
      openLesson: "பாடத்தைத் திற",
      onlinePack: "ஆன்லைன் தொகுப்பு",
      downloadStreamPack: "முழு தொகுப்பையும் சேமி",
      markComplete: "முடித்ததாக குறி",
      completedLabel: "முடிந்தது",
      askMentorBtn: "AI வழிகாட்டியிடம் கேள்",
      generateProjectBtn: "பொருத்தமான திட்டங்களை காட்டு",
      sendBtn: "அனுப்பு",
      mentorPlaceholder: "பாடம் அல்லது தேர்வு குறித்து எந்தக் கேள்வியும் கேளுங்கள்...",
      chipExample: "கிராமப்புற / அன்றாட உதாரணத்துடன் விளக்குக",
      chipQuiz: "இந்த தலைப்பில் வினாடி-வினா கேள்",
      chipProject: "செலவில்லாத செய்முறைத் திட்டம் கூறு",
      chipCareer: "இந்தியாவில் வேலைவாய்ப்பு வழிகளைக் காட்டு",
      heroHeadline: "2G அல்லது ஆஃப்லைனிலும் தரமான AI கல்வி வழிகாட்டுதல்.",
      heroSub: "கலை, வணிகம், அறிவியல், பொறியியல் மற்றும் விளையாட்டுகளில் NEP 2020 & NCERT அடிப்படையில்.",
      streamsHeading: "பாடப் பிரிவைத் தேர்ந்தெடுக்கவும்",
      resourcesHeading: "தற்போது உங்களிடம் உள்ள பொருட்கள் எவை?",
      portfolioHeading: "மாணவர் திறன் தொகுப்பு",
      curiosityHeading: "உங்கள் மறைந்திருக்கும் திறமையைக் கண்டறியுங்கள்",
      careerHeading: "இந்திய கல்வி & உதவித்தொகை வழிகாட்டி",
      switchProfile: "மாணவரை மாற்று",
      offlineBannerText: "ஆஃப்லைன் சிமுலேட்டர் இயக்கத்தில் உள்ளது — சேமித்த பாடங்களும் ஆஃப்லைன் AI வழிகாட்டியும் இயங்குகின்றன.",
      lockedOfflineMsg: "இந்தப் பாடம் ஆஃப்லைனில் சேமிக்கப்படவில்லை. பதிவிறக்க ஆன்லைனுக்கு மாறவும் ({kb} KB).",
      youtubeIntroHeading: "YouTube பாட அறிமுகம்",
      watchSubjectIntro: "YouTube-இல் பாட சேனலைத் திற",
      watchTopicSearch: "YouTube-இல் பாட வீடியோக்களைப் பார்",
      youtubeOfflineNote: "ஆஃப்லைன் பயன்முறை இயக்கத்தில் உள்ளது — YouTube இணைப்புக்கு இணையம் தேவை.",
      youtubeDataSaverNote: "டேட்டா சேமிப்பு குறிப்பு: வீடியோவிற்கு ~15–40 MB தேவை; இந்த உரைப் பாடம் 0 KB செலவாகும்."
    },
    kn: {
      tagline: "ಗ್ರಾಮೀಣ ಭಾರತದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ AI ಕಲಿಕಾ ಸೇತುವೆ",
      tabCurriculum: "ಪಠ್ಯಕ್ರಮ ಮತ್ತು ಆಫ್‌ಲೈನ್",
      tabMentor: "AI ಮಾರ್ಗದರ್ಶಕ",
      tabLab: "ಶೂನ್ಯ-ವೆಚ್ಚದ ಪ್ರಾಜೆಕ್ಟ್ ಲ್ಯಾಬ್",
      tabExplorer: "ಪ್ರತಿಭೆ ಮತ್ತು ವೃತ್ತಿ ಮಾರ್ಗ",
      tabJudge: "ಜಡ್ಜ್ ಇಂಪ್ಯಾಕ್ಟ್ ವೀಕ್ಷಣೆ",
      offlineLabel: "ಆಫ್‌ಲೈನ್",
      onlineLabel: "ಆನ್‌ಲೈನ್",
      dataSaverLabel: "ಡೇಟಾ ಉಳಿತಾಯ",
      savedLabel: "ಉಳಿತಾಯ",
      downloadPack: "ಆಫ್‌ಲೈನ್‌ಗೆ ಉಳಿಸಿ",
      downloadedPack: "ಉಳಿಸಲಾಗಿದೆ",
      openLesson: "ಪಾಠ ತೆರೆಯಿರಿ",
      onlinePack: "ಆನ್‌ಲೈನ್ ಪ್ಯಾಕ್",
      downloadStreamPack: "ಪೂರ್ಣ ಪ್ಯಾಕ್ ಉಳಿಸಿ",
      markComplete: "ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ",
      completedLabel: "ಪೂರ್ಣ",
      askMentorBtn: "AI ಮಾರ್ಗದರ್ಶಕರನ್ನು ಕೇಳಿ",
      generateProjectBtn: "ಪ್ರಾಜೆಕ್ಟ್‌ಗಳನ್ನು ಹುಡುಕಿ",
      sendBtn: "ಕಳುಹಿಸಿ",
      mentorPlaceholder: "ಪಾಠ ಅಥವಾ ಪರೀಕ್ಷೆಯ ಕುರಿತು ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿ...",
      chipExample: "ಹಳ್ಳಿ ಅಥವಾ ದೈನಂದಿನ ಉದಾಹರಣೆಯೊಂದಿಗೆ ವಿವರಿಸಿ",
      chipQuiz: "ಈ ವಿಷಯದ ಮೇಲೆ ರಸಪ್ರಶ್ನೆ ಕೇಳಿ",
      chipProject: "ವೆಚ್ಚವಿಲ್ಲದ ಪ್ರಾಯೋಗಿಕ ಪ್ರಾಜೆಕ್ಟ್ ಸೂಚಿಸಿ",
      chipCareer: "ಭಾರತದಲ್ಲಿ ವೃತ್ತಿ ಅವಕಾಶಗಳನ್ನು ತೋರಿಸಿ",
      heroHeadline: "2G ಅಥವಾ ಆಫ್‌ಲೈನ್‌ನಲ್ಲೂ ಪ್ರತಿಯೊಂದು ಹಂತಕ್ಕೂ ಗುಣಮಟ್ಟದ ಮಾರ್ಗದರ್ಶನ.",
      heroSub: "ಕಲೆ, ವಾಣಿಜ್ಯ, ವಿಜ್ಞಾನ, ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಕ್ರೀಡೆಗಳಲ್ಲಿ NEP 2020 ಮತ್ತು NCERT ಆಧಾರಿತ.",
      streamsHeading: "ಕಲಿಕಾ ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      resourcesHeading: "ಈಗ ನಿಮ್ಮ ಬಳಿ ಯಾವ ಸಂಪನ್ಮೂಲಗಳಿವೆ?",
      portfolioHeading: "ವಿದ್ಯಾರ್ಥಿ ಕೌಶಲ್ಯ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ",
      curiosityHeading: "ನಿಮ್ಮ ಗುಪ್ತ ಪ್ರತಿಭೆಯನ್ನು ಅನ್ವೇಷಿಸಿ",
      careerHeading: "ಭಾರತೀಯ ವೃತ್ತಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾರ್ಗಸೂಚಿ",
      switchProfile: "ವಿದ್ಯಾರ್ಥಿ ಬದಲಿಸಿ",
      offlineBannerText: "ಆಫ್‌ಲೈನ್ ಸಿಮ್ಯುಲೇಟರ್ ಸಕ್ರಿಯವಾಗಿದೆ — ಉಳಿಸಿದ ಪಾಠಗಳು ಮತ್ತು ಆಫ್‌ಲೈನ್ AI ಲಭ್ಯವಿದೆ.",
      lockedOfflineMsg: "ಈ ಪಾಠವನ್ನು ಆಫ್‌ಲೈನ್‌ಗಾಗಿ ಉಳಿಸಲಾಗಿಲ್ಲ. ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಆನ್‌ಲೈನ್‌ಗೆ ಬದಲಿಸಿ ({kb} KB).",
      youtubeIntroHeading: "YouTube ವಿಷಯ ಪರಿಚಯ",
      watchSubjectIntro: "YouTube ನಲ್ಲಿ ವಿಷಯ ಚಾನೆಲ್ ತೆರೆಯಿರಿ",
      watchTopicSearch: "YouTube ನಲ್ಲಿ ಪಾಠದ ವೀಡಿಯೊ ನೋಡಿ",
      youtubeOfflineNote: "ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ — YouTube ಲಿಂಕ್‌ಗೆ ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿದೆ.",
      youtubeDataSaverNote: "ಡೇಟಾ-ಸೇವರ್ ಸಲಹೆ: ವೀಡಿಯೊಗೆ ~15–40 MB ಬೇಕಾಗುತ್ತದೆ; ಈ ಪಠ್ಯ ಪಾಠವು 0 KB ಬಳಸುತ್ತದೆ."
    },
    ml: {
      tagline: "ഗ്രാമീണ ഇന്ത്യയിലെ വിദ്യാർത്ഥികൾക്കായി AI പഠന പാലം",
      tabCurriculum: "പാഠ്യപദ്ധതിയും ഓഫ്‌ലൈനും",
      tabMentor: "AI ഗുരു",
      tabLab: "ചെലവില്ലാത്ത പ്രോജക്ട് ലാബ്",
      tabExplorer: "കഴിവും കരിയർ വഴികളും",
      tabJudge: "ഇംപാക്ട് ഡാഷ്‌ബോർഡ്",
      offlineLabel: "ഓഫ്‌ലൈൻ",
      onlineLabel: "ഓൺലൈൻ",
      dataSaverLabel: "ഡാറ്റ സേവർ",
      savedLabel: "ലാഭം",
      downloadPack: "ഓഫ്‌ലൈനിലേക്ക് സേവ് ചെയ്യുക",
      downloadedPack: "സേവ് ചെയ്തു",
      openLesson: "പാഠം തുറക്കുക",
      onlinePack: "ഓൺലൈൻ പാക്ക്",
      downloadStreamPack: "മുഴുവൻ പാക്കും സേവ് ചെയ്യുക",
      markComplete: "പൂർത്തിയായി രേഖപ്പെടുത്തുക",
      completedLabel: "പൂർത്തിയായി",
      askMentorBtn: "AI ഗുരുവിനോട് ചോദിക്കുക",
      generateProjectBtn: "അനുയോജ്യമായ പ്രോജക്ടുകൾ കാണുക",
      sendBtn: "അയക്കുക",
      mentorPlaceholder: "പാഠഭാഗങ്ങളെയോ പരീക്ഷയെയോ കുറിച്ച് ചോദിക്കൂ...",
      chipExample: "ഗ്രാമീണ/ദൈനംദിന ഉദാഹരണം വഴി വിശദീകരിക്കുക",
      chipQuiz: "ഈ വിഷയത്തിൽ എന്നോട് ചോദ്യങ്ങൾ ചോദിക്കുക",
      chipProject: "ചെലവില്ലാത്ത ഒരു പ്രായോഗിക പ്രോജക്ട് നിർദ്ദേശിക്കുക",
      chipCareer: "ഇന്ത്യയിലെ തൊഴിൽ സാധ്യതകൾ കാണിക്കുക",
      heroHeadline: "2G നെറ്റ്‌വർക്കിലും ഓഫ്‌ലൈനിലും മികച്ച AI വിദ്യാഭ്യാസ സഹായം.",
      heroSub: "കല, വാണിജ്യം, ശാസ്ത്രം, എഞ്ചിനീയറിംഗ്, കായികം എന്നിവയിൽ NEP 2020 & NCERT പ്രകാരം.",
      streamsHeading: "പഠന ശാഖ തിരഞ്ഞെടുക്കുക",
      resourcesHeading: "ഇപ്പോൾ നിങ്ങളുടെ പക്കലുള്ള വിഭവങ്ങൾ എന്തൊക്കെയാണ്?",
      portfolioHeading: "വിദ്യാർത്ഥി നൈപുണ്യ പോർട്ട്‌ഫോളിയോ",
      curiosityHeading: "നിങ്ങളുടെ ഉള്ളിലെ കഴിവ് കണ്ടെത്തുക",
      careerHeading: "ഇന്ത്യൻ കരിയർ & സ്കോളർഷിപ്പ് വഴികാട്ടി",
      switchProfile: "വിദ്യാർത്ഥിയെ മാറ്റുക",
      offlineBannerText: "ഓഫ്‌ലൈൻ സിമുലേറ്റർ സജീവമാണ് — സേവ് ചെയ്ത പാഠങ്ങളും ഓഫ്‌ലൈൻ AI ഗുരുവും ലഭ്യമാണ്.",
      lockedOfflineMsg: "ഈ പാഠം ഓഫ്‌ലൈൻ പഠനത്തിനായി സേവ് ചെയ്തിട്ടില്ല. ഡൗൺലോഡ് ചെയ്യാൻ ഓൺലൈൻ ആക്കുക ({kb} KB).",
      youtubeIntroHeading: "YouTube വിഷയ പരിചയം",
      watchSubjectIntro: "YouTube-ൽ വിഷയ ചാനൽ തുറക്കുക",
      watchTopicSearch: "YouTube-ൽ ഈ പാഠത്തിന്റെ വീഡിയോ കാണുക",
      youtubeOfflineNote: "ഓഫ്‌ലൈൻ മോഡ് സജീവമാണ് — YouTube ലിങ്കുകൾക്ക് ഇന്റർനെറ്റ് ആവശ്യമാണ്.",
      youtubeDataSaverNote: "ഡാറ്റ സേവർ സൂചന: വീഡിയോയ്ക്ക് ~15–40 MB വേണം; ഈ ടെക്സ്റ്റ് പാഠം 0 KB മാത്രം."
    },
    bn: {
      tagline: "গ্রামীণ ও পিছিয়ে পড়া ভারতের জন্য এআই শিক্ষার সেতু",
      tabCurriculum: "পাঠ্যক্রম ও অফলাইন প্যাক",
      tabMentor: "এআই সোক্রেটিক মেন্টর",
      tabLab: "বিনা খরচের প্রজেক্ট ল্যাব",
      tabExplorer: "প্রতিভা ও ক্যারিয়ার পথ",
      tabJudge: "জাজ ইম্প্যাক্ট ভিউ",
      offlineLabel: "অফলাইন মোড",
      onlineLabel: "অনলাইন",
      dataSaverLabel: "ডেটা-সেভার",
      savedLabel: "সঞ্চয়",
      downloadPack: "অফলাইনের জন্য সেভ করুন",
      downloadedPack: "অফলাইনে সেভ আছে",
      openLesson: "পাঠ খুলুন",
      onlinePack: "অনলাইন প্যাক",
      downloadStreamPack: "পুরো স্ট্রিম প্যাক সেভ করুন",
      markComplete: "সম্পন্ন চিহ্নিত করুন",
      completedLabel: "সম্পন্ন",
      askMentorBtn: "এআই মেন্টরকে জিজ্ঞাসা করুন",
      generateProjectBtn: "মানানসই প্রজেক্ট দেখুন",
      sendBtn: "পাঠান",
      mentorPlaceholder: "পাঠ, পরীক্ষা বা দৈনন্দিন জীবন সম্পর্কে প্রশ্ন করুন...",
      chipExample: "গ্রাম বা দৈনন্দিন জীবনের উদাহরণ দিয়ে বোঝান",
      chipQuiz: "এই বিষয়ে আমাকে কুইজ জিজ্ঞাসা করুন",
      chipProject: "বিনা খরচের একটি প্র্যাকটিক্যাল প্রজেক্ট বলুন",
      chipCareer: "ভারতে ক্যারিয়ারের সুযোগগুলি দেখান",
      heroHeadline: "২জি বা অফলাইনেও প্রতিটি স্তরের শিক্ষার্থীর জন্য মানসম্মত শিক্ষা।",
      heroSub: "কলা, বাণিজ্য, বিজ্ঞান, প্রকৌশল ও খেলাধুলায় NEP 2020 ও NCERT অনুসারী।",
      streamsHeading: "একটি বিষয় বিভাগ বেছে নিন",
      resourcesHeading: "আপনার কাছে এখন কী কী উপকরণ আছে?",
      portfolioHeading: "শিক্ষার্থীর দক্ষতা পোর্টফোলিও",
      curiosityHeading: "আপনার লুকানো প্রতিভা আবিষ্কার করুন",
      careerHeading: "ভারতীয় ক্যারিয়ার ও বৃত্তির রোডম্যাপ",
      switchProfile: "শিক্ষার্থী পরিবর্তন",
      offlineBannerText: "অফলাইন সিমুলেটর চালু আছে — সেভ করা প্যাক এবং অফলাইন এআই মেন্টর সক্রিয়।",
      lockedOfflineMsg: "এই পাঠটি অফলাইনে সেভ করা নেই। ডাউনলোড করতে অনলাইন মোড চালু করুন ({kb} KB)।",
      youtubeIntroHeading: "YouTube বিষয় পরিচিতি",
      watchSubjectIntro: "YouTube-এ বিষয়ের চ্যানেল খুলুন",
      watchTopicSearch: "YouTube-এ এই পাঠের ভিডিও দেখুন",
      youtubeOfflineNote: "অফলাইন মোড চালু আছে — YouTube লিঙ্কের জন্য ইন্টারনেট প্রয়োজন।",
      youtubeDataSaverNote: "ডেটা-সেভার টিপস: ভিডিও দেখতে ~15–40 MB লাগে; এই টেক্সট পাঠ 0 KB।"
    }
  };

  /* ------------------------------------------------------------------------
     45 Complete Indian-Aligned Modules (5 Streams × 3 Education Levels × 3)
     ------------------------------------------------------------------------ */
  const CURRICULUM_MODULES = [
    // ================= ARTS & HUMANITIES =================
    {
      id: "arts-pri-1",
      stream: "arts",
      stage: "primary",
      title: "Oral Storytelling & Folk Tales of Our Village",
      boardTag: "NEP 2020 Preparatory · Language",
      durationMin: 15,
      packSizeKb: 18,
      summary: "Learn how stories carry local history, character lessons, and sequence (beginning, middle, end) using stories told by grandparents.",
      concepts: [
        "Every story has a setting (where), characters (who), problem, and resolution.",
        "India's Panchatantra and regional folk tales teach wisdom through animals and everyday people.",
        "Retelling a story in your own mother tongue builds vocabulary and confidence."
      ],
      indianExample: "Think of a grandmother recounting how the village banyan tree was planted or a clever Tenali Raman tale under the evening lantern.",
      activity: "Interview an elder at home about one childhood story or village festival. Draw 4 simple boxes on paper to show its beginning, middle, twist, and ending.",
      keywords: ["story", "folk", "panchatantra", "literature", "language", "drawing"],
      quiz: [
        {
          q: "What are the three main parts of any good folk story?",
          options: ["Title, Price, Cover", "Beginning, Middle, Ending", "Page 1, Page 2, Back"],
          answer: 1,
          explanation: "Stories flow from a beginning (setting), through a middle (problem or adventure), to an ending (lesson or resolution)."
        },
        {
          q: "Why are regional folk tales important to preserve?",
          options: ["They carry local culture, language, and values", "They are only for exams", "They cannot be written down"],
          answer: 0,
          explanation: "Oral traditions preserve local wisdom, idioms, and community history across generations."
        }
      ]
    },
    {
      id: "arts-pri-2",
      stream: "arts",
      stage: "primary",
      title: "Natural Colours & Geometric Folk Patterns",
      boardTag: "NEP 2020 Art-Integrated Learning",
      durationMin: 20,
      packSizeKb: 21,
      summary: "Explore symmetry, dots, and borders inspired by Kolam, Rangoli, Madhubani, and Warli art using kitchen and soil pigments.",
      concepts: [
        "Warli art uses circles (sun/moon), triangles (trees/mountains), and squares (sacred enclosures).",
        "Rangoli and Kolam patterns teach symmetry and counting without rulers.",
        "Turmeric (yellow), beetroot/hibiscus (red), and charcoal (black) make safe natural colours."
      ],
      indianExample: "Morning rice-flour Kolam outside Tamil homes or Madhubani courtyard borders painted during harvests.",
      activity: "Mix a pinch of turmeric with 3 drops of water and use a matchstick/twig on scrap paper to draw a Warli harvest scene using only triangles and circles.",
      keywords: ["art", "warli", "kolam", "rangoli", "natural", "turmeric", "drawing"],
      quiz: [
        {
          q: "Which three basic shapes form most traditional Warli figures?",
          options: ["Cube, Sphere, Cone", "Circle, Triangle, Square", "Hexagon, Star, Oval"],
          answer: 1,
          explanation: "Warli painters build humans, animals, and nature motifs using simple circles, triangles, and squares."
        },
        {
          q: "Which household spice gives a bright yellow natural pigment?",
          options: ["Salt", "Turmeric (Haldi)", "Black Pepper"],
          answer: 1,
          explanation: "Turmeric contains curcumin, a vibrant, non-toxic natural yellow dye."
        }
      ]
    },
    {
      id: "arts-pri-3",
      stream: "arts",
      stage: "primary",
      title: "Our Neighbourhood Map & Community Helpers",
      boardTag: "NCERT Class 3–5 EVS · Civics",
      durationMin: 15,
      packSizeKb: 19,
      summary: "Understand directions, map symbols, and how farmers, potters, teachers, ASHA workers, and post offices keep a community running.",
      concepts: [
        "Sunrise shows East; facing East puts West behind you, North to your left, and South to your right.",
        "Maps use tiny symbols (trees, handpumps, school roofs) to represent big places.",
        "Every community worker contributes an essential service—interdependence builds villages and towns."
      ],
      indianExample: "Walking from your house past the handpump and Panchayat Bhavan to reach the Primary School.",
      activity: "Stand facing the morning sun, label the 4 directions on paper, and sketch a path from your home to the nearest market or school using 5 custom symbols.",
      keywords: ["map", "directions", "community", "asha", "panchayat", "civics"],
      quiz: [
        {
          q: "If you face the rising sun (East), which direction is to your left?",
          options: ["South", "North", "West"],
          answer: 1,
          explanation: "Facing East places North on your left shoulder, South on your right, and West behind you."
        },
        {
          q: "Why do maps use symbols instead of full drawings?",
          options: ["To fit large areas cleanly on small paper", "Because pencils run out", "To hide roads"],
          answer: 0,
          explanation: "Standardized symbols make maps compact, fast to read, and easy to follow."
        }
      ]
    },
    {
      id: "arts-sec-1",
      stream: "arts",
      stage: "secondary",
      title: "Panchayati Raj, Gram Sabha & Constitutional Rights",
      boardTag: "NCERT Class 6–10 Social Science",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Examine how grassroots democracy works in Indian villages via the 73rd Amendment, Gram Sabha accountability, and Fundamental Rights.",
      concepts: [
        "Gram Sabha includes every adult voter (18+) in the village—it audits Panchayat budgets and works.",
        "Three-tier Panchayati Raj: Gram Panchayat (village), Block/Taluka Samiti, Zilla Parishad (district).",
        "Fundamental Rights (Articles 14–32) protect equality, free speech, and free education (Art. 21A)."
      ],
      indianExample: "A Gram Sabha meeting deciding whether village funds should repair the irrigation canal or install solar street lamps first.",
      activity: "Draft a mock 1-page Gram Sabha petition identifying one real water, road, or school library need in your locality with clear cost-free action steps.",
      keywords: ["civics", "panchayat", "constitution", "rights", "gram sabha", "history"],
      quiz: [
        {
          q: "Who can attend and vote in a Gram Sabha meeting?",
          options: ["Only school principals", "All registered voters (18+) in the Panchayat area", "Only district collectors"],
          answer: 1,
          explanation: "The Gram Sabha is direct democracy at the village level, comprising every registered adult voter."
        },
        {
          q: "Which Constitutional Amendment gave constitutional status to Panchayati Raj?",
          options: ["42nd Amendment", "73rd Amendment (1992)", "101st Amendment"],
          answer: 1,
          explanation: "The 73rd Constitutional Amendment Act, 1992 institutionalized the three-tier rural local governance system."
        }
      ]
    },
    {
      id: "arts-sec-2",
      stream: "arts",
      stage: "secondary",
      title: "Reading Primary Sources: India's Freedom Movement",
      boardTag: "NCERT Class 8–12 History",
      durationMin: 25,
      packSizeKb: 26,
      summary: "Analyze how salt, khadi, vernacular newspapers, and regional peasant movements mobilized millions across rural India.",
      concepts: [
        "Primary sources (letters, speeches, folk songs, gazettes) reveal voices textbooks often summarize.",
        "Champaran (1917), Bardoli (1928), and Salt Satyagraha (1930) turned everyday rural commodities into symbols of self-rule.",
        "Distinguishing historical fact from later interpretation improves board essay scoring."
      ],
      indianExample: "Why a pinch of coastal salt or a hand-spun charkha united villagers who spoke dozens of different languages.",
      activity: "Write a short 150-word diary entry from the perspective of a 1930 village student watching a Prabhat Pheri (morning procession) pass through town.",
      keywords: ["history", "freedom", "gandhi", "champaran", "salt", "essay"],
      quiz: [
        {
          q: "Why did Mahatma Gandhi choose salt for the 1930 Satyagraha?",
          options: ["It was used only by rich merchants", "Every household—rich or poor—depended on salt daily", "It was imported from Europe"],
          answer: 1,
          explanation: "Taxing an essential daily necessity made British rule visibly unjust to every Indian family."
        },
        {
          q: "What makes a document a 'primary source' in history?",
          options: ["It is the first chapter of a guide book", "It was created during the actual historical period being studied", "It has the largest font"],
          answer: 1,
          explanation: "Primary sources are eyewitness letters, newspapers, speeches, artifacts, or official records from the era itself."
        }
      ]
    },
    {
      id: "arts-sec-3",
      stream: "arts",
      stage: "secondary",
      title: "Bilingual Argumentative Writing & Literature Analysis",
      boardTag: "NCERT English & Regional Literature",
      durationMin: 20,
      packSizeKb: 22,
      summary: "Master structured essay writing (Claim -> Evidence -> Counterpoint -> Conclusion) and literary devices using Premchand and Tagore.",
      concepts: [
        "Munshi Premchand's stories ('Idgah', 'Poos Ki Raat') show realism—empathy grounded in rural dignity.",
        "Strong board essays use PEEL paragraphs: Point, Evidence, Explanation, Link.",
        "Translating idioms thoughtfully between your mother tongue and English sharpens original expression."
      ],
      indianExample: "Hamid buying tongs (chimta) in Premchand's 'Idgah' instead of toys—a powerful symbol of selfless rural childhood.",
      activity: "Pick one local proverb in Hindi/Tamil/Kannada/Malayalam/Bengali, translate its literal meaning AND write 4 sentences explaining its deeper moral.",
      keywords: ["literature", "premchand", "writing", "essay", "english", "hindi"],
      quiz: [
        {
          q: "In the PEEL paragraph method, what does the second 'E' stand for?",
          options: ["Ending", "Explanation (connecting evidence to your point)", "Exaggeration"],
          answer: 1,
          explanation: "Point -> Evidence -> Explanation -> Link ensures every example directly proves your argument."
        },
        {
          q: "Which literary style is Munshi Premchand most celebrated for?",
          options: ["Space science fiction", "Social realism depicting rural and ordinary life", "Medieval court poetry"],
          answer: 1,
          explanation: "Premchand pioneered Hindi-Urdu social realism centered on peasants, workers, and everyday ethical dilemmas."
        }
      ]
    },
    {
      id: "arts-uni-1",
      stream: "arts",
      stage: "university",
      title: "Oral History Archiving & Cultural Documentation",
      boardTag: "UGC Liberal Arts · Field Research",
      durationMin: 30,
      packSizeKb: 27,
      summary: "Design ethical field-research questionnaires to archive endangered crafts, folk ballads, and local ecological knowledge.",
      concepts: [
        "Informed consent and community co-ownership are mandatory in rural cultural documentation.",
        "Structured metadata (artisan name, district, raw material, seasonal calendar) turns stories into research.",
        "Geographical Indication (GI) documentation protects regional weavers, potters, and spice growers."
      ],
      indianExample: "Documenting Channapatna wooden toy lacquering or Pochampally ikat dye recipes with local elders so youth can license and market them.",
      activity: "Create a 6-question field interview protocol (in both English and your regional language) ready to record an artisan or farmer's traditional craft workflow.",
      keywords: ["archive", "oral history", "gi tag", "culture", "field research", "liberal arts"],
      quiz: [
        {
          q: "What does a Geographical Indication (GI) tag legally protect?",
          options: ["Only software patents", "Products tied to a specific Indian region's traditional skill or climate", "Individual selfies"],
          answer: 1,
          explanation: "GI tags prevent outsiders from misusing regional names like Darjeeling Tea, Kanchipuram Silk, or Madhubani Art."
        },
        {
          q: "What is the first ethical step before recording an elder's oral history?",
          options: ["Explain how it will be used and obtain clear consent", "Edit their story without telling them", "Upload immediately"],
          answer: 0,
          explanation: "Ethical field research respects narrator agency, attribution, and community ownership."
        }
      ]
    },
    {
      id: "arts-uni-2",
      stream: "arts",
      stage: "university",
      title: "Public Policy Evaluation & Rural Welfare Delivery",
      boardTag: "UGC Political Science & Development",
      durationMin: 30,
      packSizeKb: 25,
      summary: "Evaluate last-mile implementation gaps in MGNREGA, PDS, and PM-AWAS using simple social-audit frameworks.",
      concepts: [
        "Policy intent vs last-mile delivery: access, awareness, documentation, and grievance redressal.",
        "RTI (Right to Information Act, 2005) empowers citizens and researchers to audit public works.",
        "Quantitative muster-roll checks + qualitative household interviews uncover real bottlenecks."
      ],
      indianExample: "Checking whether a village Anganwadi centre receives regular nutrition supplies and why migrant families miss ration portability (ONORC).",
      activity: "Design a 5-indicator Social Audit Scorecard on paper for evaluating any local public service (water supply, bus route, or library).",
      keywords: ["policy", "rti", "mgnrega", "governance", "audit", "public"],
      quiz: [
        {
          q: "Which 2005 Indian Act gives any citizen the legal right to request public records?",
          options: ["Copyright Act", "Right to Information (RTI) Act", "Companies Act"],
          answer: 1,
          explanation: "The RTI Act (2005) mandates timely disclosure of government records to promote transparency."
        },
        {
          q: "What does One Nation One Ration Card (ONORC) solve?",
          options: ["Exam seat allotment", "Migrant workers accessing subsidized food grains across states", "Bank loan interest"],
          answer: 1,
          explanation: "ONORC enables biometric ration portability for seasonal and inter-state migrant families."
        }
      ]
    },
    {
      id: "arts-uni-3",
      stream: "arts",
      stage: "university",
      title: "Vernacular Journalism & Fact-Checking for Rural Media",
      boardTag: "UGC Media & Communication Studies",
      durationMin: 25,
      packSizeKb: 23,
      summary: "Combat WhatsApp misinformation using 3-step source verification and write clear, actionable regional-language explainers.",
      concepts: [
        "WhatsApp forwards often weaponize out-of-context videos, fake scheme deadlines, and emotional headlines.",
        "SIFT Method: Stop -> Investigate the source -> Find better coverage -> Trace to original context.",
        "Constructive rural journalism pairs a problem with verified local contacts or helplines."
      ],
      indianExample: "Verifying a viral voice message claiming free farm subsidies before villagers pay middlemen fake registration fees.",
      activity: "Take a common rumour you have heard recently and write a 100-word bilingual fact-check card showing Claim, Verdict, and Official Source to verify.",
      keywords: ["journalism", "media", "fact check", "misinformation", "writing"],
      quiz: [
        {
          q: "In the SIFT fact-checking method, what does 'S' stand for?",
          options: ["Share immediately", "Stop and check your emotional reaction before sharing", "Screenshot"],
          answer: 1,
          explanation: "Pausing prevents impulsive forwarding of deceptive or fabricated claims."
        },
        {
          q: "Why is hyper-local journalism in regional languages critical?",
          options: ["Local citizens understand rights and alerts faster in their mother tongue", "English is banned in districts", "It uses fewer words"],
          answer: 0,
          explanation: "Vernacular clarity removes literacy barriers and directly helps families act on accurate information."
        }
      ]
    },

    // ================= COMMERCE & ENTREPRENEURSHIP =================
    {
      id: "com-pri-1",
      stream: "commerce",
      stage: "primary",
      title: "Smart Piggy Bank: Needs vs Wants & Counting Change",
      boardTag: "NEP 2020 Financial Literacy",
      durationMin: 15,
      packSizeKb: 18,
      summary: "Learn the difference between essential needs and fun wants, count Indian rupee coins/notes mentally, and plan small savings.",
      concepts: [
        "Needs keep us healthy and learning (notebooks, vegetables, shoes); wants are extras (sweets, toys).",
        "Saving even ₹2–₹5 per week teaches patience and goal planning.",
        "Checking exact change at a shop protects family money."
      ],
      indianExample: "Buying a ₹15 notebook and a ₹5 pencil with a ₹50 note—quickly knowing the shopkeeper should return ₹30.",
      activity: "Make a two-column paper chart ('Needs' vs 'Wants') and practice 5 mental change calculations with ₹10, ₹20, and ₹50 notes.",
      keywords: ["money", "needs", "wants", "saving", "change", "rupee"],
      quiz: [
        {
          q: "You buy 2 pens at ₹8 each and pay with a ₹20 note. How much change should you get?",
          options: ["₹6", "₹4", "₹12"],
          answer: 1,
          explanation: "2 pens cost 2 × 8 = ₹16. ₹20 − ₹16 = ₹4 change."
        },
        {
          q: "Which of these is a 'Need' rather than a 'Want'?",
          options: ["Video game tokens", "School textbooks and clean drinking water", "Extra firecrackers"],
          answer: 1,
          explanation: "Needs are essentials required for health, safety, and education."
        }
      ]
    },
    {
      id: "com-pri-2",
      stream: "commerce",
      stage: "primary",
      title: "How a Village Weekly Haat Works",
      boardTag: "NEP 2020 Experiential Economics",
      durationMin: 15,
      packSizeKb: 19,
      summary: "Discover how farmers bring vegetables, potters bring clay diyas, and buyers negotiate fair prices at a local weekly market (haat).",
      concepts: [
        "Producers grow or make goods; Sellers bring them to buyers; Consumers use them.",
        "When mangoes are plentiful in May, prices drop; when scarce in winter, prices rise.",
        "Polite bargaining respects both the buyer's budget and the farmer's hard labour."
      ],
      indianExample: "Comparing tomato prices across 3 stalls at Sunday haat and noticing why fresh local produce saves transport cost.",
      activity: "Ask at home the price of 3 vegetables per kg today, and estimate the total bill for buying 500g of each.",
      keywords: ["market", "haat", "price", "farmer", "vegetables", "trade"],
      quiz: [
        {
          q: "What usually happens to mango prices when harvest season brings huge supply to the market?",
          options: ["Prices usually fall", "Prices jump 10 times", "Mangoes turn into rocks"],
          answer: 0,
          explanation: "Higher supply relative to demand generally lowers prices so sellers can sell fresh stock."
        },
        {
          q: "Who is a 'producer' in a local haat?",
          options: ["Someone who grows vegetables or crafts baskets to sell", "Someone who only eats", "A street light"],
          answer: 0,
          explanation: "Producers create agricultural or crafted goods that enter the market."
        }
      ]
    },
    {
      id: "com-pri-3",
      stream: "commerce",
      stage: "primary",
      title: "Mini Lemon-Juice Stand: Cost vs Selling Price",
      boardTag: "NEP 2020 Numeracy in Action",
      durationMin: 20,
      packSizeKb: 20,
      summary: "Calculate how much lemons, sugar, and paper cups cost, and figure out whether selling 10 glasses earns a profit.",
      concepts: [
        "Cost Price (CP) = total money spent to make an item.",
        "Selling Price (SP) = money collected from customers.",
        "Profit = Selling Price − Cost Price (when SP > CP)."
      ],
      indianExample: "Running a summer nimbu-paani stall outside a village cricket match with ₹40 worth of lemons and sugar.",
      activity: "On paper, price out 10 cups of nimbu-paani (cost of 4 lemons, sugar, salt). Set a fair cup price and calculate your profit if all 10 sell!",
      keywords: ["profit", "loss", "cost", "selling price", "lemonade", "shop"],
      quiz: [
        {
          q: "If making 10 glasses costs ₹30 and you sell them for ₹5 each (₹50 total), what is your profit?",
          options: ["₹80", "₹20", "₹15"],
          answer: 1,
          explanation: "Profit = Total Sales (₹50) − Total Cost (₹30) = ₹20."
        },
        {
          q: "What happens if your costs are ₹50 and you only collect ₹35?",
          options: ["You earned a profit", "You suffered a ₹15 loss", "Nothing happened"],
          answer: 1,
          explanation: "When Cost Price exceeds Selling Price, the difference is a loss."
        }
      ]
    },
    {
      id: "com-sec-1",
      stream: "commerce",
      stage: "secondary",
      title: "Profit, Loss, Percentage Margin & Khata Bookkeeping",
      boardTag: "NCERT Class 7–11 Commerce & Maths",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Build a clean double-column cashbook (Jamā / Kharch) for a rural kirana or dairy unit and compute profit percentages accurately.",
      concepts: [
        "Profit % = (Profit ÷ Cost Price) × 100 — always calculated on Cost Price unless stated otherwise.",
        "Gross Profit ignores shop rent/electricity; Net Profit subtracts all operating expenses.",
        "Separating household cash from shop cash prevents silent business failure."
      ],
      indianExample: "A local dairy buys 40L milk at ₹44/L, spends ₹120 on ice & transport, and sells at ₹52/L—is it making net profit?",
      activity: "Audit 5 daily items from a family purchase list, build a 5-row Cash Ledger on paper, and compute gross vs net margin for a hypothetical stall.",
      keywords: ["profit", "loss", "percentage", "accounting", "kirana", "dairy", "ledger"],
      quiz: [
        {
          q: "A shopkeeper buys a sack of rice for ₹1,000 and sells it for ₹1,150. What is the Profit %?",
          options: ["10%", "15%", "25%"],
          answer: 1,
          explanation: "Profit = ₹150. Profit % = (150 ÷ 1000) × 100 = 15%."
        },
        {
          q: "Why must a small shopkeeper separate home expenses from shop cash?",
          options: ["To look fancy", "To know accurately if the shop itself is profitable or losing money", "Banks require two ink colours"],
          answer: 1,
          explanation: "Mixing personal spending with shop revenue hides losses and drains working capital."
        }
      ]
    },
    {
      id: "com-sec-2",
      stream: "commerce",
      stage: "secondary",
      title: "Banking, UPI Safety, Simple vs Compound Interest",
      boardTag: "NCERT Class 8–10 Maths & Financial Literacy",
      durationMin: 25,
      packSizeKb: 25,
      summary: "Compare informal moneylender rates against Self-Help Groups (SHGs) & Jan Dhan banks, and protect yourself from digital UPI scams.",
      concepts: [
        "Simple Interest: SI = (P × R × T) / 100; Compound Interest grows on previous interest too.",
        "A 3% per month village moneylender rate equals 36% per year—over 3× a typical SHG/Kisan Credit Card loan!",
        "UPI PIN is ONLY for sending money—never enter your UPI PIN to 'receive' a prize or refund."
      ],
      indianExample: "Comparing a ₹10,000 tractor repair loan from a local SHG at 12% p.a. vs an informal lender at 4% per month.",
      activity: "Calculate 2-year interest on ₹5,000 at 10% Simple Interest vs Compound Interest, and list 3 red flags of fake KYC/UPI phone calls.",
      keywords: ["bank", "upi", "interest", "shg", "scam", "loan", "kcc"],
      quiz: [
        {
          q: "A caller says they sent ₹2,000 by mistake and tells you to enter your UPI PIN to 'receive' or 'verify'. What is this?",
          options: ["Normal banking procedure", "A fraud attempt—UPI PIN is only required to send/deduct money", "A government bonus"],
          answer: 1,
          explanation: "Entering your UPI PIN always authorizes debiting money from your account, never receiving funds."
        },
        {
          q: "What is the annual interest rate of a loan charging '3% per month'?",
          options: ["3% per year", "12% per year", "36% per year (or higher if compounded)"],
          answer: 2,
          explanation: "3% × 12 months = 36% simple annual rate, far costlier than formal bank/SHG credit."
        }
      ]
    },
    {
      id: "com-sec-3",
      stream: "commerce",
      stage: "secondary",
      title: "GST Basics, Supply Chains & Rural Micro-Business Plans",
      boardTag: "CBSE Class 11–12 Business Studies",
      durationMin: 25,
      packSizeKb: 23,
      summary: "Understand value addition (raw wheat vs packaged atta/papad), basic GST slabs, and how Self-Help Groups scale micro-enterprises.",
      concepts: [
        "Value addition increases farmer income: raw turmeric sells cheap; cleaned, ground, sealed turmeric multiplies margin.",
        "GST (Goods & Services Tax) replaces cascading taxes; fresh unpacked farm produce often sits at 0% GST.",
        "A 1-page Business Canvas covers: Customer, Problem, Product, Cost, Price, Channel."
      ],
      indianExample: "A women's SHG turning surplus village mangoes into sun-dried aam papad and selling directly at district fairs.",
      activity: "Pick one crop or craft grown near you and sketch a 3-step value-addition plan showing raw price vs processed price.",
      keywords: ["gst", "business", "entrepreneur", "value addition", "shg", "supply chain"],
      quiz: [
        {
          q: "What does 'value addition' mean for a rural producer?",
          options: ["Charging extra without changing anything", "Processing, grading, or packaging raw output so buyers pay more", "Hiding weight"],
          answer: 1,
          explanation: "Cleaning, drying, milling, or packaging turns low-margin raw produce into higher-value products."
        },
        {
          q: "What is the main risk of selling only to a single local middleman?",
          options: ["Zero price bargaining power", "Too many customers", "Excessive packaging cost"],
          answer: 0,
          explanation: "Collective selling (FPOs/SHGs) or direct markets improve farmer price discovery."
        }
      ]
    },
    {
      id: "com-uni-1",
      stream: "commerce",
      stage: "university",
      title: "Unit Economics & Working Capital for Rural Enterprises",
      boardTag: "UGC B.Com / BBA · Entrepreneurship",
      durationMin: 30,
      packSizeKb: 26,
      summary: "Calculate Contribution Margin, Break-Even Volume, and Cash Conversion Cycles for agribusinesses, cold-storage cooperatives, and D2C brands.",
      concepts: [
        "Contribution Margin = Selling Price − Variable Cost per unit; Break-Even Units = Fixed Costs ÷ Contribution Margin.",
        "Profitable businesses still fail if Working Capital dries up when buyers pay 45 days late.",
        "Inventory turnover matters more than paper markup for perishable rural goods."
      ],
      indianExample: "Calculating how many 500g honey jars an FPO must sell monthly to cover ₹12,000 fixed packaging & booth rent.",
      activity: "Compute the exact Break-Even quantity for a micro-business with ₹6,000 monthly fixed costs, ₹45 variable cost/unit, and ₹75 selling price.",
      keywords: ["unit economics", "break even", "working capital", "agribusiness", "fpo", "bcom"],
      quiz: [
        {
          q: "Fixed cost is ₹6,000/month. Price is ₹100, variable cost is ₹60. How many units to break even?",
          options: ["60 units", "150 units", "100 units"],
          answer: 1,
          explanation: "Contribution margin = 100 − 60 = ₹40. Break-even = 6000 ÷ 40 = 150 units."
        },
        {
          q: "Why can a 'profitable' startup run out of cash?",
          options: ["Receivables are delayed while supplier bills are due immediately (working capital crunch)", "Profit is illegal", "Taxes are zero"],
          answer: 0,
          explanation: "Timing mismatch between cash inflows and outflows causes liquidity failure."
        }
      ]
    },
    {
      id: "com-uni-2",
      stream: "commerce",
      stage: "university",
      title: "ONDC, WhatsApp Commerce & Zero-Ad Digital Marketing",
      boardTag: "AICTE / UGC Digital Commerce",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Launch hyper-local & pan-India sales using ONDC seller apps, WhatsApp Business catalogues, and trust-led storytelling without ad budgets.",
      concepts: [
        "ONDC (Open Network for Digital Commerce) lets small kiranas and artisans list products without monopoly commissions.",
        "Customer Acquisition Cost (CAC) drops near zero with crisp product photos, clear pricing, and local referral trust.",
        "Tracking repeat purchase rate beats chasing one-time viral views."
      ],
      indianExample: "A rural handloom cooperative creating a 10-item WhatsApp catalogue with crisp natural-light photos, weight, care rules, and UPI QR.",
      activity: "Write a high-trust product listing (Title, 3 honest specs, origin story, delivery SLA) for a regional product from your district.",
      keywords: ["ondc", "digital marketing", "whatsapp", "ecommerce", "catalog"],
      quiz: [
        {
          q: "How does ONDC help small Indian sellers compared to closed marketplaces?",
          options: ["It is an open protocol enabling interoperability and lower commission barriers", "It bans shipping", "It only sells electronics"],
          answer: 0,
          explanation: "ONDC unbundles discovery, payments, and logistics across open buyer/seller apps."
        },
        {
          q: "Which metric best measures long-term trust in rural digital commerce?",
          options: ["Repeat customer rate", "Number of hashtags", "Font size"],
          answer: 0,
          explanation: "Repeat orders prove product quality, fair pricing, and reliable fulfillment."
        }
      ]
    },
    {
      id: "com-uni-3",
      stream: "commerce",
      stage: "university",
      title: "MSME Registration, Mudra Loans & Compliance Basics",
      boardTag: "UGC Finance & Startup Compliance",
      durationMin: 25,
      packSizeKb: 22,
      summary: "Navigate free Udyam MSME registration, Mudra loan tiers (Shishu/Kishore/Tarun), and basic tax/FSSAI compliance for food ventures.",
      concepts: [
        "Udyam registration on the official govt portal is 100% free and paperless using Aadhaar/PAN.",
        "PMMY Mudra offers collateral-free micro-credit: Shishu (up to ₹50k), Kishore (₹50k–₹5L), Tarun (₹5L–₹10L).",
        "Basic FSSAI registration is low-cost and essential for legally selling packaged village food products."
      ],
      indianExample: "A youth-run spice grinding unit getting free Udyam registration and FSSAI basic license before pitching to district supermarkets.",
      activity: "Draft a 1-page Mudra Shishu pitch checklist listing asset cost, 6-month cashflow projection, and repayment plan.",
      keywords: ["msme", "udyam", "mudra", "fssai", "startup", "loan"],
      quiz: [
        {
          q: "What is the official fee charged by the Government of India for Udyam MSME registration?",
          options: ["₹5,000", "₹0 (Completely free on udyamregistration.gov.in)", "₹1,200"],
          answer: 1,
          explanation: "Udyam registration is completely free; entrepreneurs should avoid paid middleman clone sites."
        },
        {
          q: "Which license is mandatory for selling packaged pickles, honey, or snacks legally in India?",
          options: ["Driving License", "FSSAI Registration / License", "Passport"],
          answer: 1,
          explanation: "FSSAI ensures food safety standards and unlocks retail and online distribution."
        }
      ]
    },

    // ================= SCIENCE =================
    {
      id: "sci-pri-1",
      stream: "science",
      stage: "primary",
      title: "Kitchen Magic: Turmeric Acid-Base Detective",
      boardTag: "NEP 2020 Discovery Science",
      durationMin: 15,
      packSizeKb: 19,
      summary: "Discover how everyday kitchen turmeric changes colour with soap vs lemon juice—turning your kitchen into a safe chemistry lab.",
      concepts: [
        "Acids taste sour (lemon, tamarind, vinegar); Bases feel slippery/soapy (washing soap, baking soda).",
        "Turmeric is a natural indicator: stays yellow in acid/water, turns deep brick-red in a base!",
        "Adding lemon juice back onto the red spot reverses the colour back to yellow."
      ],
      indianExample: "Notice why a yellow haldi curry stain on a white school shirt turns dark red the moment you rub soap on it!",
      activity: "Rub turmeric paste on a scrap paper strip, let dry, dip one tip in soap water and squeeze lemon juice on it to watch the colour flip.",
      keywords: ["turmeric", "acid", "base", "ph", "kitchen", "chemistry", "haldi"],
      quiz: [
        {
          q: "What colour does yellow turmeric paper turn when touched with soap water?",
          options: ["Blue", "Brick Red / Reddish-Brown", "Green"],
          answer: 1,
          explanation: "Soap is alkaline (basic), causing turmeric's curcumin indicator to shift to reddish-brown."
        },
        {
          q: "Which common fruit juice can reverse the red soap spot back to yellow?",
          options: ["Lemon juice (Acid)", "Plain water", "Salt water"],
          answer: 0,
          explanation: "Citric acid in lemon neutralizes the base, returning turmeric to yellow."
        }
      ]
    },
    {
      id: "sci-pri-2",
      stream: "science",
      stage: "primary",
      title: "Seed Sprouting & What Plants Really Drink",
      boardTag: "NCERT Class 4–5 EVS",
      durationMin: 15,
      packSizeKb: 18,
      summary: "Watch moong or chana seeds sprout over 3 days and test why seeds need moisture and air—even before sunlight!",
      concepts: [
        "Inside every dry seed sleeps a tiny baby plant (embryo) plus stored food.",
        "Soaking wakes the seed; roots always grow downward (gravity) while shoots reach upward.",
        "Over-watering drowns roots because seeds also need oxygen in soil air pockets."
      ],
      indianExample: "Watching soaked green moong sprout inside a damp cotton cloth in your kitchen.",
      activity: "Place 5 soaked moong beans on damp cloth/paper in a cup and 5 dry beans in another cup. Measure root length daily for 4 days.",
      keywords: ["seed", "germination", "plant", "moong", "biology", "sprout"],
      quiz: [
        {
          q: "What happens if a seed is submerged completely in stale water with zero air?",
          options: ["It rots because seeds need oxygen to breathe", "It turns into a mango tree overnight", "It freezes"],
          answer: 0,
          explanation: "Germinating seeds respire rapidly and need both moisture and oxygen."
        },
        {
          q: "Which part emerges first from a sprouting bean seed?",
          options: ["Flower", "Tiny root (radicle)", "Fruit"],
          answer: 1,
          explanation: "The root emerges first to anchor the seedling and absorb water."
        }
      ]
    },
    {
      id: "sci-pri-3",
      stream: "science",
      stage: "primary",
      title: "Float, Sink & Simple Water Cleaning Layers",
      boardTag: "NCERT Class 5 Science · Experiments",
      durationMin: 20,
      packSizeKb: 20,
      summary: "Test why a steel spoon sinks while a steel katori (bowl) floats, and see how sand and pebbles trap mud in water.",
      concepts: [
        "Heavy vs light isn't the whole story—shape and displaced water determine floating (buoyancy).",
        "Muddy water contains suspended particles that settle (sedimentation) or get trapped by sand layers.",
        "Filtered water looks clear, yet boiling is still essential to kill invisible germs."
      ],
      indianExample: "Why a flat steel thali floats in a bucket until water spills over its rim, whereas a folded spoon sinks immediately.",
      activity: "Test 6 household objects (leaf, coin, bottle cap, marble, wooden stick, steel bowl) in a bucket; predict each before dropping!",
      keywords: ["float", "sink", "water", "filter", "physics", "buoyancy"],
      quiz: [
        {
          q: "Why does a hollow steel bowl float even though steel is heavier than water?",
          options: ["The air-filled bowl shape pushes aside enough water to support its weight", "Steel melts", "Soap pushes it"],
          answer: 0,
          explanation: "Hollow shapes displace a larger volume of water, increasing upward buoyant force."
        },
        {
          q: "After filtering muddy water through sand and cloth, what step is still needed before drinking?",
          options: ["Adding sand again", "Boiling or chlorinating to kill invisible microbes", "Shaking it"],
          answer: 1,
          explanation: "Physical sand filters remove dirt particles, not microscopic bacteria or viruses."
        }
      ]
    },
    {
      id: "sci-sec-1",
      stream: "science",
      stage: "secondary",
      title: "Photosynthesis, Soil pH & Crop Nutrient Cycles",
      boardTag: "NCERT Class 7–10 Biology & Chemistry",
      durationMin: 25,
      packSizeKb: 25,
      summary: "Connect leaf stomata and chlorophyll equations directly to urea overuse, compost humus, and soil pH testing on village farms.",
      concepts: [
        "6CO₂ + 6H₂O + Sunlight -> C₆H₁₂O₆ + 6O₂ (performed inside leaf chloroplasts).",
        "Most crops absorb nutrients best near neutral soil pH (6.0–7.5); overly acidic/alkaline soil locks out phosphorus.",
        "Legumes (moong, chana, groundnut) host Rhizobium bacteria in root nodules to fix atmospheric nitrogen naturally."
      ],
      indianExample: "Why farmers rotate wheat or paddy with pulses (dal) instead of dumping extra chemical urea every single season.",
      activity: "Mix 2 spoons of garden/farm soil in clean water, let mud settle, and test the top clear water with turmeric & hibiscus petal strips.",
      keywords: ["photosynthesis", "soil", "ph", "chlorophyll", "rhizobium", "farming", "biology"],
      quiz: [
        {
          q: "Which beneficial bacteria in pulse root nodules naturally convert air nitrogen for crops?",
          options: ["E. coli", "Rhizobium", "Lactobacillus"],
          answer: 1,
          explanation: "Rhizobium forms symbiotic nodules in legumes, enriching soil nitrogen naturally."
        },
        {
          q: "Why does soil turn poor if only chemical nitrogen (urea) is added without organic compost?",
          options: ["Microbes and water-holding humus decline, worsening soil structure", "Plants turn blue", "Rain stops"],
          answer: 0,
          explanation: "Organic matter feeds soil microbes and holds moisture; chemical fertilizers alone degrade soil health."
        }
      ]
    },
    {
      id: "sci-sec-2",
      stream: "science",
      stage: "secondary",
      title: "Light, Pinhole Optics & Mirror Laws at Home",
      boardTag: "NCERT Class 6–10 Physics",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Prove rectilinear light propagation, inverted image geometry, and concave vs convex mirror uses using steel spoons and cardboard.",
      concepts: [
        "Light travels in straight lines; crossing rays through a tiny pinhole create an inverted (upside-down) image.",
        "Concave mirrors focus parallel rays (solar cookers, torches); Convex mirrors widen field of view (bus rear-view mirrors).",
        "Refraction bends light when entering water—making a submerged coin look shallower than it truly is."
      ],
      indianExample: "Looking at your face in the inside curve (upside-down concave) vs back side (upright smaller convex) of a shiny stainless-steel spoon!",
      activity: "Hold a shiny steel spoon close and then at arm's length on both sides; sketch how your reflection flips and shrinks.",
      keywords: ["light", "optics", "mirror", "spoon", "refraction", "pinhole", "physics"],
      quiz: [
        {
          q: "Why do vehicle side mirrors use convex mirrors instead of flat mirrors?",
          options: ["They give a wider field of view showing more traffic behind", "They magnify insects", "They cost zero rupees"],
          answer: 0,
          explanation: "Convex mirrors always form diminished, upright images covering a wide area."
        },
        {
          q: "What kind of image does a simple pinhole camera always produce on its screen?",
          options: ["Upright and magnified", "Real and upside-down (inverted)", "Invisible"],
          answer: 1,
          explanation: "Light rays from top and bottom cross through the tiny aperture, inverting the projected image."
        }
      ]
    },
    {
      id: "sci-sec-3",
      stream: "science",
      stage: "secondary",
      title: "Newton's Laws, Friction & Village Handpumps",
      boardTag: "NCERT Class 8–11 Physics",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Understand inertia, levers, atmospheric pressure, and friction through bullock-cart wheels, bicycle brakes, and Mark-II handpumps.",
      concepts: [
        "1st Law (Inertia): Dust flies off a beaten durrie/rug because dust tries to stay at rest while the rug moves.",
        "Handpump handles act as Class-1 levers—a longer handle reduces the human push force needed.",
        "Ball bearings convert high sliding friction into low rolling friction on bicycle axles."
      ],
      indianExample: "Why lubricating a rusty bicycle chain with oil reduces squeaking heat and saves your leg effort on uphill village roads.",
      activity: "Place a postcard over an empty glass with a ₹5 coin on top. Flick the card sharply sideways—explain using Newton's First Law why the coin drops straight in.",
      keywords: ["newton", "friction", "force", "inertia", "lever", "handpump", "physics"],
      quiz: [
        {
          q: "When you flick a card out from under a coin, why does the coin fall straight into the cup?",
          options: ["Magnetism pulls it", "Inertia of rest keeps the coin in place as gravity pulls it down", "Air pressure vanishes"],
          answer: 1,
          explanation: "By Newton's 1st Law, the coin resists sudden horizontal motion because friction from the fast card is tiny."
        },
        {
          q: "Why are handpump handles made long?",
          options: ["To increase lever arm (mechanical advantage) so less force lifts water", "For decoration", "To block rain"],
          answer: 0,
          explanation: "Torque = Force × Distance; doubling handle length halves the downward push required."
        }
      ]
    },
    {
      id: "sci-uni-1",
      stream: "science",
      stage: "university",
      title: "Applied Water Quality Testing & Rural Sanitation Chemistry",
      boardTag: "UGC Applied Chemistry & Env. Science",
      durationMin: 30,
      packSizeKb: 26,
      summary: "Analyze TDS, hardness (Ca²⁺/Mg²⁺), fluoride/nitrate contamination, and household biosand filtration kinetics.",
      concepts: [
        "Hard water forms insoluble soap scum with fatty acids due to calcium & magnesium ions.",
        "Excess agricultural nitrate runoff causes methemoglobinemia ('blue baby syndrome') in well water.",
        "Slow biosand filters rely on a biological 'schmutzdecke' biofilm layer plus graduated gravel."
      ],
      indianExample: "Testing borewell vs pond water soap-lathering height in a transparent bottle to measure relative hardness in rural blocks.",
      activity: "Compare lather foam height after shaking 10 drops of liquid soap in rainwater/boiled water vs raw borewell water for 15 seconds.",
      keywords: ["water quality", "tds", "hardness", "nitrate", "filtration", "chemistry"],
      quiz: [
        {
          q: "Which ions primarily cause permanent and temporary water hardness?",
          options: ["Sodium and Potassium", "Calcium (Ca²⁺) and Magnesium (Mg²⁺)", "Gold and Silver"],
          answer: 1,
          explanation: "Dissolved bicarbonates, sulfates, and chlorides of Ca²⁺ and Mg²⁺ react with soap to form scum."
        },
        {
          q: "In a biosand filter, what destroys pathogens beyond physical straining?",
          options: ["A natural beneficial biofilm layer at the top sand zone", "Plastic lid colour", "High salt"],
          answer: 0,
          explanation: "The top aerobic biolayer outcompetes and predates harmful bacteria passing slowly through."
        }
      ]
    },
    {
      id: "sci-uni-2",
      stream: "science",
      stage: "university",
      title: "Biogas Anaerobic Digestion & Rural Bio-Energy",
      boardTag: "UGC Biotechnology & Renewable Energy",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Study the 4 biochemical stages converting cattle dung and kitchen waste into methane fuel and nutrient-rich bio-slurry.",
      concepts: [
        "Four stages: Hydrolysis -> Acidogenesis -> Acetogenesis -> Methanogenesis (strictly oxygen-free!).",
        "Optimal Carbon-to-Nitrogen (C:N) ratio ~25:1 to 30:1 prevents acid souring inside rural digesters.",
        "Digested slurry retains nitrogen in plant-available ammonium form, beating raw dung."
      ],
      indianExample: "Deenbandhu brick-dome biogas plants in rural dairy farms supplying clean cooking gas and organic fertilizer simultaneously.",
      activity: "Calculate daily feedstock slurry ratio (1:1 dung to water by weight) for a 2-cow family holding ~20 kg dung/day and estimate gas cooking hours.",
      keywords: ["biogas", "methane", "renewable", "anaerobic", "energy", "biology"],
      quiz: [
        {
          q: "Why must a biogas digester dome remain airtight?",
          options: ["Methanogenic archaea are strict anaerobes killed/inhibited by oxygen", "To keep mosquitoes warm", "Sunlight turns gas into water"],
          answer: 0,
          explanation: "Methane generation requires anaerobic (oxygen-free) microbial digestion."
        },
        {
          q: "What makes biogas slurry superior to fresh raw cow dung on fields?",
          options: ["Weed seeds and pathogens are reduced while nutrients stay preserved", "It smells louder", "It turns soil into concrete"],
          answer: 0,
          explanation: "Anaerobic digestion stabilizes organic matter and kills most weed seeds and enteric pathogens."
        }
      ]
    },
    {
      id: "sci-uni-3",
      stream: "science",
      stage: "university",
      title: "Experimental Design, Controls & Error Analysis",
      boardTag: "UGC Research Methodology & Statistics",
      durationMin: 25,
      packSizeKb: 23,
      summary: "Design randomized crop/fertilizer trials without expensive labs using control plots, replication, and standard deviation logic.",
      concepts: [
        "Change only one independent variable at a time while keeping sunlight, water, and seed lot identical.",
        "Always include an untreated Control group so you don't credit weather for your treatment's result.",
        "Replicating across at least 3 small plots exposes soil patchiness and random bias."
      ],
      indianExample: "Testing whether neem-cake compost increases kitchen-garden okra yield by comparing 3 treated beds against 3 identical untreated beds.",
      activity: "Sketch a 2×3 mini trial layout for testing any bio-fertilizer or seed soak method, identifying control, variable, and confounding risks.",
      keywords: ["experiment", "control", "statistics", "research", "hypothesis"],
      quiz: [
        {
          q: "Why do agricultural trials repeat each treatment across multiple plots (replication)?",
          options: ["To average out natural soil and shade variations", "To waste seeds", "Because paper has 3 lines"],
          answer: 0,
          explanation: "Replication distinguishes real treatment effects from random field variation."
        },
        {
          q: "What is a 'confounding variable' in an experiment?",
          options: ["A hidden factor (like uneven sunlight) that alters results alongside your test variable", "The title of the lab sheet", "A ruler"],
          answer: 0,
          explanation: "Uncontrolled confounding factors mislead researchers into false cause-and-effect conclusions."
        }
      ]
    },

    // ================= ENGINEERING & TECHNOLOGY =================
    {
      id: "eng-pri-1",
      stream: "engineering",
      stage: "primary",
      title: "Paper Algorithms: Giving Exact Step-by-Step Rules",
      boardTag: "NEP 2020 Computational Thinking",
      durationMin: 15,
      packSizeKb: 19,
      summary: "Learn what coding truly is—without needing a computer—by writing clear step-by-step instructions (algorithms) and fixing 'bugs'!",
      concepts: [
        "An algorithm is an exact, ordered recipe of steps a machine or friend can follow blindly.",
        "A 'bug' is a missing or wrong-order step (like spreading jam BEFORE taking out bread!).",
        "Loops save writing the same step 10 times ('Repeat 4 times: Walk 5 steps, Turn Right')."
      ],
      indianExample: "Writing a foolproof 5-step instruction card for making chai or drawing a square rangoli without skipping a turn.",
      activity: "Write a 6-step 'robot guide' for walking from your room door to the kitchen tap. Have a sibling follow ONLY your literal words to find hidden bugs!",
      keywords: ["coding", "algorithm", "logic", "bug", "loop", "computer"],
      quiz: [
        {
          q: "What is a 'bug' in coding and engineering?",
          options: ["An insect inside the keyboard", "A mistake or wrong order in your instructions", "A fast computer"],
          answer: 1,
          explanation: "Bugs are errors in logic or steps that cause unexpected outcomes."
        },
        {
          q: "Why do programmers use a 'loop'?",
          options: ["To repeat an action cleanly without rewriting it many times", "To slow down the screen", "To delete files"],
          answer: 0,
          explanation: "Loops automate repetitive tasks cleanly and reduce mistakes."
        }
      ]
    },
    {
      id: "eng-pri-2",
      stream: "engineering",
      stage: "primary",
      title: "Strong Bridges from Folded Paper & Straws",
      boardTag: "NEP 2020 Toy & Design Pedagogy",
      durationMin: 20,
      packSizeKb: 20,
      summary: "Discover why triangles and accordion folds make weak newspaper sheets strong enough to hold heavy steel cups!",
      concepts: [
        "Flat paper bends immediately under weight; folding it into pleats/triangles distributes force.",
        "Triangles cannot collapse without changing side lengths—that is why railway bridges use triangular trusses.",
        "Engineers test -> fail -> strengthen weak spots (iteration)."
      ],
      indianExample: "Looking at steel triangular trusses on Indian Railways river bridges.",
      activity: "Span two books 15 cm apart with 1 flat sheet of paper (test coins it holds). Then fold the SAME sheet like an accordion fan and re-test!",
      keywords: ["bridge", "triangle", "paper", "structure", "design", "engineering"],
      quiz: [
        {
          q: "Which geometric shape is strongest for bridge frames because its angles resist squashing?",
          options: ["Circle", "Triangle", "Loose Square"],
          answer: 1,
          explanation: "Triangles transfer compression and tension along fixed sides without deforming."
        },
        {
          q: "Why does folding flat paper into pleats increase load capacity?",
          options: ["It adds vertical ribs that resist bending", "It makes paper heavier", "Gravity turns off"],
          answer: 0,
          explanation: "Vertical folds increase structural depth (moment of inertia), resisting sag."
        }
      ]
    },
    {
      id: "eng-pri-3",
      stream: "engineering",
      stage: "primary",
      title: "How Switches & Torch Circuits Work",
      boardTag: "NEP 2020 Everyday Tech",
      durationMin: 15,
      packSizeKb: 18,
      summary: "Trace the closed loop inside a household flashlight—cell, metal strip, switch, and LED—and understand conductors vs insulators.",
      concepts: [
        "Electricity only flows in a complete closed loop (circuit) from + to −.",
        "Conductors (copper, steel spoon, aluminium foil) carry current; Insulators (wood, dry plastic, rubber) block it safely.",
        "A switch simply opens or closes a tiny gap in that loop."
      ],
      indianExample: "Opening an old AA-battery LED torch to see the spring and metal side strip completing the path.",
      activity: "Draw a closed loop connecting a battery (+ and −), a safety pin switch, and a bulb. Mark 3 insulators found in your home that keep hands safe.",
      keywords: ["circuit", "switch", "torch", "conductor", "insulator", "electricity"],
      quiz: [
        {
          q: "Why are copper wires covered in plastic sleeves?",
          options: ["Plastic is an insulator that prevents electric shock", "Plastic makes electricity faster", "For colour only"],
          answer: 0,
          explanation: "Insulating plastic safely contains current inside the conductive metal wire."
        },
        {
          q: "What happens when you turn a wall switch OFF?",
          options: ["It breaks/opens the circuit loop so current stops flowing", "It destroys the bulb", "It reverses battery polarity"],
          answer: 0,
          explanation: "An open switch creates an air gap that halts current flow."
        }
      ]
    },
    {
      id: "eng-sec-1",
      stream: "engineering",
      stage: "secondary",
      title: "Boolean Logic, Binary Numbers & Flowcharts",
      boardTag: "NCERT Class 8–12 Computer Science",
      durationMin: 25,
      packSizeKb: 25,
      summary: "Represent numbers in Binary (1s & 0s), build AND/OR/NOT decision gates, and design clear problem-solving flowcharts on paper.",
      concepts: [
        "Every photo, text, and app on a smartphone runs on binary switches: ON (1) and OFF (0).",
        "Binary place values double right-to-left: 8, 4, 2, 1 (so 1010 in binary = 8 + 2 = 10).",
        "AND gate outputs 1 only when BOTH inputs are 1 (like an automated farm pump needing both 'Soil Dry' AND 'Tank Full')."
      ],
      indianExample: "Designing automatic farm pump logic: Pump ON ONLY IF (Tank Water High == TRUE) AND (Soil Moisture Low == TRUE) AND (Grid Power == TRUE).",
      activity: "Write your birth day (1–31) in 5-bit binary using fingers (finger up = 1, down = 0), and draw a flowchart for checking leap years.",
      keywords: ["binary", "logic", "flowchart", "coding", "python", "boolean", "gate"],
      quiz: [
        {
          q: "What is the decimal value of the binary number 1101?",
          options: ["11", "13", "9"],
          answer: 1,
          explanation: "1×8 + 1×4 + 0×2 + 1×1 = 8 + 4 + 0 + 1 = 13."
        },
        {
          q: "A water pump must run ONLY if the well has water (A=1) AND power is safe (B=1). Which logic gate fits?",
          options: ["OR gate", "AND gate", "NOT gate"],
          answer: 1,
          explanation: "An AND gate requires all safety/readiness conditions to be true simultaneously."
        }
      ]
    },
    {
      id: "eng-sec-2",
      stream: "engineering",
      stage: "secondary",
      title: "Ohm's Law, LEDs & Low-Cost Water-Level Alarm",
      boardTag: "NCERT Class 10–12 Physics & Vocational",
      durationMin: 25,
      packSizeKb: 26,
      summary: "Apply V = I × R safely to protect LEDs, compare series vs parallel wiring, and design a zero-waste water-tank overflow alarm.",
      concepts: [
        "Ohm's Law: Voltage (V) = Current (I) × Resistance (R). Without a series resistor, a 9V cell burns out a 2V LED instantly.",
        "Clean tap/well water conducts tiny current through dissolved minerals—enough to trigger a simple transistor or buzzer indicator!",
        "Parallel circuits keep house lights glowing even if one bulb fuses; series circuits share one path."
      ],
      indianExample: "Preventing rooftop water tank overflow (saving electricity & groundwater) using two stripped wire probes at the rim.",
      activity: "Calculate the resistor needed for a 2V, 20mA LED on a 9V battery: R = (9 − 2) / 0.02 = 350 Ω (choose standard 330 Ω or 470 Ω).",
      keywords: ["ohms law", "circuit", "water level", "led", "resistor", "electronics"],
      quiz: [
        {
          q: "Why are home room lights wired in parallel rather than in series?",
          options: ["So each light gets full voltage and stays on if another burns out", "Parallel uses less copper", "Series creates sparks"],
          answer: 0,
          explanation: "Parallel branches maintain uniform voltage and independent control."
        },
        {
          q: "Using Ohm's Law (V = IR), if V = 12V and R = 4Ω, what is Current (I)?",
          options: ["48 A", "3 A", "8 A"],
          answer: 1,
          explanation: "I = V ÷ R = 12 ÷ 4 = 3 Amperes."
        }
      ]
    },
    {
      id: "eng-sec-3",
      stream: "engineering",
      stage: "secondary",
      title: "Rural Design Thinking: Gravity Drip Irrigation",
      boardTag: "NEP Vocational & Atal Tinkering Lab",
      durationMin: 25,
      packSizeKb: 23,
      summary: "Use the 5-step Design Thinking cycle (Empathize, Define, Ideate, Prototype, Test) to cut kitchen-garden water waste by 60%.",
      concepts: [
        "Flood irrigation loses over half its water to evaporation and weeds; root-zone dripping targets only the plant.",
        "Hydrostatic pressure depends on height (P = ρgh): raising a reused 2L bottle 1 metre creates steady drip flow.",
        "A cotton wick or pinhole regulated with a tiny twig acts as an adjustable ₹0 flow emitter."
      ],
      indianExample: "Transforming discarded plastic bottles into automatic 3-day root drippers for summer vegetable saplings.",
      activity: "Sketch a 2-bottle gravity drip prototype showing bottle height, pinhole diameter, cotton-wick regulator, and soil moisture test plan.",
      keywords: ["design thinking", "irrigation", "drip", "agriculture", "atal", "rural engineering"],
      quiz: [
        {
          q: "What is the first stage of Design Thinking before building any gadget?",
          options: ["Ordering expensive sensors", "Empathize—observing real user pain points in the field", "Printing logos"],
          answer: 1,
          explanation: "Solutions fail when engineers skip understanding real constraints, cost, and maintenance."
        },
        {
          q: "How does raising a water bottle higher affect drip speed at the base?",
          options: ["Increases water pressure and drip rate", "Stops water flow", "Freezes the bottle"],
          answer: 0,
          explanation: "Greater vertical water column height increases hydrostatic pressure (P = ρgh)."
        }
      ]
    },
    {
      id: "eng-uni-1",
      stream: "engineering",
      stage: "university",
      title: "Offline-First Web & Edge Computing for Low Bandwidth",
      boardTag: "AICTE CSE / IT · Systems Engineering",
      durationMin: 30,
      packSizeKb: 27,
      summary: "Architect web apps that work on 50 Kbps 2G links using vanilla JS, LocalStorage/IndexedDB caching, SVG sprites, and zero framework bloat.",
      concepts: [
        "A 2.5 MB SPA bundle takes >40 seconds on congested rural 2G; a <100 KB vanilla shell loads under 2 seconds.",
        "Local-first architecture saves state immediately to client storage and syncs deltas lazily when online.",
        "Graceful degradation: core reading, forms, and heuristics must work even when external APIs fail."
      ],
      indianExample: "Designing VidyaSetu AI or e-Sanjeevani field tools for PHC clinics and panchayat schools with intermittent power/signal.",
      activity: "Inspect your browser's Network payload size or write a pseudo-code Sync Queue that batches offline edits and retries with exponential backoff.",
      keywords: ["offline first", "2g", "architecture", "javascript", "cache", "edge", "cse"],
      quiz: [
        {
          q: "Why does shipping zero external JS frameworks dramatically help rural mobile users?",
          options: ["Reduces download KB, CPU parse time, and battery drain on entry-level phones", "Frameworks don't work in India", "CSS becomes unnecessary"],
          answer: 0,
          explanation: "Lightweight vanilla payloads avoid multi-megabyte downloads and sluggish JS hydration on low-RAM Android phones."
        },
        {
          q: "What should happen when a background API sync fails due to dropped 2G signal?",
          options: ["Delete the student's work", "Keep edits safely in local storage and retry with backoff", "Freeze the UI forever"],
          answer: 1,
          explanation: "Durable local queues preserve user data and recover seamlessly once connectivity returns."
        }
      ]
    },
    {
      id: "eng-uni-2",
      stream: "engineering",
      stage: "university",
      title: "AgriTech Telemetry: Solar-Powered Moisture & Frost Alerts",
      boardTag: "AICTE ECE / IoT / Agri-Engineering",
      durationMin: 30,
      packSizeKb: 26,
      summary: "Select low-cost capacitive sensors, deep-sleep microcontroller duty cycles, and SMS/LoRa alerts suited for fragmented rural farms.",
      concepts: [
        "Resistive soil probes corrode quickly via electrolysis; capacitive probes last years in wet soil.",
        "Deep-sleep duty cycling (waking 5 seconds every 30 minutes) shrinks battery size by 95%.",
        "SMS / voice alerts in local languages reach farmers without smartphones or 4G towers."
      ],
      indianExample: "Building a ₹900 solar soil-moisture node for pomegranate or turmeric plots sending threshold SMS alerts via GSM.",
      activity: "Compute battery life for an ESP32/MCU drawing 80mA active for 4s/hour and 0.05mA deep sleep on a 2000mAh Li-ion cell.",
      keywords: ["iot", "agritech", "sensor", "solar", "ece", "embedded"],
      quiz: [
        {
          q: "Why do capacitive soil moisture sensors outlast bare metal resistive probes?",
          options: ["No exposed DC current flows through wet soil, preventing corrosion", "They use gold batteries", "They repel rain"],
          answer: 0,
          explanation: "Electrochemical corrosion destroys exposed resistive forks within weeks in fertilized soil."
        },
        {
          q: "Which alert channel reaches smallholders most reliably in weak-data areas?",
          options: ["4K video stream", "Compact SMS / missed-call / vernacular voice alert", "Heavy PDF email"],
          answer: 1,
          explanation: "2G voice/SMS channels work across nearly all rural mobile coverage footprints."
        }
      ]
    },
    {
      id: "eng-uni-3",
      stream: "engineering",
      stage: "university",
      title: "Solar Sizing & Microgrid Load Balancing for Schools",
      boardTag: "AICTE Electrical / Mechanical Engineering",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Size rooftop solar panels, MPPT charge controllers, and LiFePO₄/Lead-acid batteries to keep a rural study room lit 6 hours nightly.",
      concepts: [
        "Daily Watt-hours (Wh) = Sum of (Appliance Watts × Hours used).",
        "Account for inverter/wire losses (~20%) and 2 days of cloudy-weather autonomy.",
        "DC fans and LED lights skip inverter losses and extend battery runtime by 15–20%."
      ],
      indianExample: "Calculating solar wattage needed to power two 12W LED tube lights + one 30W DC fan + phone charging for 5 hours every evening.",
      activity: "Calculate total daily Wh for (2 × 12W lights × 5h) + (30W fan × 4h) + (10W router × 6h), then size a 12V battery with 50% depth-of-discharge.",
      keywords: ["solar", "microgrid", "battery", "electrical", "watts", "energy"],
      quiz: [
        {
          q: "Total load is 300 Wh/day at 12V. With a 50% safe Depth-of-Discharge lead-acid battery, minimum Ah needed (ignoring losses) is:",
          options: ["25 Ah", "50 Ah", "12 Ah"],
          answer: 1,
          explanation: "300 Wh ÷ 12V = 25 Ah usable; dividing by 0.5 DoD requires at least a 50 Ah battery."
        },
        {
          q: "Why does running DC LEDs directly from a 12V battery save energy?",
          options: ["Avoids AC inverter conversion losses", "DC electricity glows brighter magically", "Wires cool down to 0°C"],
          answer: 0,
          explanation: "Skipping DC-to-AC-to-DC conversions eliminates 10–20% heat loss."
        }
      ]
    },

    // ================= SPORTS & PHYSICAL EDUCATION =================
    {
      id: "spt-pri-1",
      stream: "sports",
      stage: "primary",
      title: "Animal Walks, Balance & Playground Warm-Up Games",
      boardTag: "NEP 2020 Play-Way & Fit India",
      durationMin: 15,
      packSizeKb: 18,
      summary: "Build coordination, balance, and strong joints using zero-cost animal movements (frog jumps, crab walk, stork balance) and Lagori!",
      concepts: [
        "Dynamic warm-ups wake muscles and protect ankles/knees before running.",
        "Traditional Indian games like Lagori (Seven Stones), Hopscotch (Stapu), and Langdi train agility naturally.",
        "Rest and drinking clean water are part of being a smart young athlete."
      ],
      indianExample: "Playing 15 minutes of Stapu (Hopscotch) or Langdi in the school courtyard builds single-leg ankle stability.",
      activity: "Try a 5-minute backyard animal circuit: 20s Frog Jumps, 20s Bear Crawl, 20s One-Leg Stork Balance (eyes open), repeat twice!",
      keywords: ["warm up", "games", "lagori", "balance", "fitness", "kids"],
      quiz: [
        {
          q: "Why should we do a 5-minute warm-up before sprinting or jumping?",
          options: ["To tire out before playing", "To warm muscles and prevent ankle or knee pulls", "To skip water"],
          answer: 1,
          explanation: "Warm muscles stretch safely and react faster, lowering injury risk."
        },
        {
          q: "Which traditional Indian game sharpens single-leg balance and hopping power?",
          options: ["Chess", "Langdi / Stapu (Hopscotch)", "Ludo"],
          answer: 1,
          explanation: "Single-leg hopping builds ankle strength, balance, and spatial rhythm."
        }
      ]
    },
    {
      id: "spt-pri-2",
      stream: "sports",
      stage: "primary",
      title: "Team Spirit & Fair Play in Kho-Kho and Relay Tag",
      boardTag: "NEP 2020 Character & Sportsmanship",
      durationMin: 15,
      packSizeKb: 19,
      summary: "Learn chasing, dodging, clear communication ('Kho!'), and winning/losing gracefully without any expensive equipment.",
      concepts: [
        "In Kho-Kho, timing your 'Kho' tap and sharp direction change beats raw running speed.",
        "Good teammates encourage someone who drops a catch instead of shouting.",
        "Fair play means admitting when you crossed the boundary line, even if nobody saw."
      ],
      indianExample: "Using chalk lines or sticks on a muddy village ground to mark a mini Kho-Kho lane with friends.",
      activity: "Play 10 minutes of 3-person zigzag dodge tag on soft grass/mud, practicing looking ahead instead of staring at the ground.",
      keywords: ["kho kho", "team", "fair play", "tag", "running", "sportsmanship"],
      quiz: [
        {
          q: "In Kho-Kho, what must a chaser say loudly and clearly when tapping a seated teammate?",
          options: ["Out!", "Kho!", "Stop!"],
          answer: 1,
          explanation: "Saying 'Kho' clearly while tapping transfers the chasing role legally."
        },
        {
          q: "What shows true sportsmanship when a teammate makes a mistake?",
          options: ["Blaming them angrily", "Encouraging them to reset for the next play", "Quitting the match"],
          answer: 1,
          explanation: "Supportive teams recover faster and play with confidence."
        }
      ]
    },
    {
      id: "spt-pri-3",
      stream: "sports",
      stage: "primary",
      title: "Strong Plate on a Budget: Village Fuel for Active Kids",
      boardTag: "Fit India · Basic Nutrition",
      durationMin: 15,
      packSizeKb: 18,
      summary: "Discover which affordable local foods (sprouted chana, groundnuts, jaggery, bananas, curd) power strong bones and energy!",
      concepts: [
        "Carbohydrates (roti, rice, ragi, banana) give quick running fuel.",
        "Proteins (dal, roasted chana, peanuts, eggs, milk/curd) repair growing muscles.",
        "Jaggery (gud) + roasted chana beats packaged sugary chips every single time."
      ],
      indianExample: "A ₹10 fistful of soaked black chana with a pinch of lemon and jaggery after evening games.",
      activity: "Design a 'Champion Tiffin' using 3 affordable foods already found in your kitchen—one energy food, one body-building food, and one fruit/veg.",
      keywords: ["nutrition", "diet", "chana", "jaggery", "protein", "food"],
      quiz: [
        {
          q: "Which ₹10 village snack combo gives great protein + iron + steady energy?",
          options: ["Coloured soda", "Roasted chana / peanuts with jaggery", "Deep-fried chips only"],
          answer: 1,
          explanation: "Legumes provide plant protein while jaggery adds iron and quick carbohydrates."
        },
        {
          q: "What should you drink most after sweating during outdoor play?",
          options: ["Clean water or nimbu-paani with a pinch of salt", "Cola", "Nothing until tomorrow"],
          answer: 0,
          explanation: "Replacing water and lost salts prevents cramps and fatigue."
        }
      ]
    },
    {
      id: "spt-sec-1",
      stream: "sports",
      stage: "secondary",
      title: "Kabaddi Raid Tactics, Ankle Holds & Breath Control",
      boardTag: "School Games Federation (SGFI) · Kabaddi",
      durationMin: 25,
      packSizeKb: 23,
      summary: "Master Kabaddi court zones (baulk line, bonus line), cant rhythm, toe-touch footwork, and team chain-defense coordination.",
      concepts: [
        "A valid raid requires crossing the baulk line AND chanting 'Kabaddi-Kabaddi' continuously without taking a breath.",
        "Bonus point activates ONLY when 6 or 7 defenders are on court and the raider's trailing foot is airborne.",
        "Defenders work in left/right corner-cover pairs—never lunge solo without cover support."
      ],
      indianExample: "Marking a 13m × 10m Kabaddi court with lime powder on village clay and practicing 2-on-1 ankle-hold timing.",
      activity: "Practice 20 minutes of lateral defensive shuffles, low stance balance, and 3-step toe-touch lunges (no hard contact needed solo!).",
      keywords: ["kabaddi", "raid", "defense", "bonus line", "agility", "indian sports"],
      quiz: [
        {
          q: "How many defenders must be on the mat for the Bonus Line to be active in Kabaddi?",
          options: ["3 or fewer", "6 or 7 defenders", "Only 1 defender"],
          answer: 1,
          explanation: "Under standard AKFI/PKL rules, bonus line scoring is live only with 6 or 7 defenders on court."
        },
        {
          q: "Why do coaches teach raiders rapid side-to-side footwork near the baulk line?",
          options: ["To force defenders into mistimed solo lunges while keeping escape balance", "To rest", "To draw lines"],
          answer: 0,
          explanation: "Controlled lateral deception creates gaps between corner and cover defenders."
        }
      ]
    },
    {
      id: "spt-sec-2",
      stream: "sports",
      stage: "secondary",
      title: "Cricket Biomechanics, Athletics Sprinting & Football Spacing",
      boardTag: "CBSE Physical Education · Class 9–12",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Improve bowling alignment, 100m sprint arm-drive, and 5v5 football triangle passing without gym equipment or turf academies.",
      concepts: [
        "Sprint speed comes from pushing backward against the ground (Newton's 3rd Law) and 90° elbow pump—not leaning far back.",
        "In Cricket bowling, keeping the non-bowling front arm high and aligned toward the target cuts shoulder injury and wides.",
        "In Football, moving into open passing triangles off the ball creates space even against faster teams."
      ],
      indianExample: "Using two sticks 20m apart on a school field for 6 × 20m acceleration bursts with 60s walking recovery.",
      activity: "Run a self-timed 20-minute bodyweight session: 5m dynamic mobility + 4×20m sprint starts + 3×10 push-ups + 3×15 squats + cool-down stretch.",
      keywords: ["cricket", "football", "athletics", "sprint", "bowling", "drill"],
      quiz: [
        {
          q: "During a 100m sprint, how should your arms move for maximum forward drive?",
          options: ["Swinging side-to-side across the chest", "Pumping straight forward/back with elbows near 90°", "Hanging stiffly down"],
          answer: 1,
          explanation: "Compact forward-backward arm drive balances leg stride without wasting rotational energy."
        },
        {
          q: "What is the biggest tactical mistake beginners make in Football?",
          options: ["Passing into open space", "All players bunching around the ball instead of creating triangles", "Communicating loudly"],
          answer: 1,
          explanation: "Triangle spacing gives the ball carrier two safe passing angles at all times."
        }
      ]
    },
    {
      id: "spt-sec-3",
      stream: "sports",
      stage: "secondary",
      title: "Zero-Gym Strength, Budget Protein & Injury Prevention",
      boardTag: "NCERT Class 11–12 Physical Education",
      durationMin: 20,
      packSizeKb: 22,
      summary: "Build full-body athletic strength using calisthenics (squats, planks, lunges, pull-ups on a sturdy bar) and ₹40/day rural nutrition.",
      concepts: [
        "Progressive overload works without dumbbells: slow down lowering tempo (3 seconds down), add reps, or move to single-leg split squats.",
        "RICE / PEACE-and-LOVE basics: rest sharp joint pain early; never play through swollen ankles.",
        "Budget protein stack: Soya chunks (52g protein/100g), sprouted moong, boiled eggs, groundnuts, and buttermilk (chaas)."
      ],
      indianExample: "100g of ₹15 soya chunks + 1 bowl dal + 2 rotis delivers nearly 40g protein for a fraction of expensive whey powders.",
      activity: "Log a 3-day budget sports meal plan under ₹60/day using local grains, pulses, greens, and seasonal fruit.",
      keywords: ["nutrition", "protein", "calisthenics", "soya", "injury", "strength"],
      quiz: [
        {
          q: "Which super-affordable Indian pantry staple provides ~50g protein per 100g dry weight?",
          options: ["White sugar", "Soya chunks (Soybean meal)", "Potato chips"],
          answer: 1,
          explanation: "Defatted soya chunks are one of the highest protein-per-rupee foods available in rural kiranas."
        },
        {
          q: "How can you make bodyweight squats harder without buying weights?",
          options: ["Lower slowly for 3–4 seconds or progress to single-leg split squats", "Hold your breath", "Squat on tiptoes"],
          answer: 0,
          explanation: "Increased time under tension and unilateral loading safely build strength with zero gear."
        }
      ]
    },
    {
      id: "spt-uni-1",
      stream: "sports",
      stage: "university",
      title: "Exercise Physiology: VO₂ Max, Lactate & Periodization",
      boardTag: "UG B.P.Ed / Sports Science (NSNIS)",
      durationMin: 30,
      packSizeKb: 26,
      summary: "Design 12-week seasonal training mesocycles balancing aerobic base, anaerobic intervals, and taper weeks for district/university athletes.",
      concepts: [
        "Aerobic base (Zone 2 conversational pace) builds capillary density and heart stroke volume.",
        "Overtraining happens when high-intensity days stack without recovery weeks (3:1 load-to-deload ratio).",
        "Rate of Perceived Exertion (RPE 1–10) + resting morning pulse track fatigue without expensive wearables."
      ],
      indianExample: "Preparing a college Kabaddi or 800m track squad across 3 months leading into Inter-University / Khelo India trials.",
      activity: "Check your resting heart rate for 3 mornings before standing up, and sketch a 4-week microcycle alternating speed, strength, and active recovery days.",
      keywords: ["physiology", "periodization", "vo2", "training", "bped", "nsnis"],
      quiz: [
        {
          q: "What does a sudden jump of +8 to +10 bpm in resting morning heart rate often indicate?",
          options: ["Superhuman fitness", "Accumulated fatigue, dehydration, or early illness—time to reduce load", "Broken watch"],
          answer: 1,
          explanation: "Elevated resting heart rate is a reliable, zero-cost signal of incomplete recovery."
        },
        {
          q: "Why do coaches reduce training volume 7–10 days before a major tournament (tapering)?",
          options: ["To let muscles heal and supercompensate for peak race-day output", "Because athletes forget rules", "To save ground chalk"],
          answer: 0,
          explanation: "Tapering clears residual fatigue while preserving fitness gains."
        }
      ]
    },
    {
      id: "spt-uni-2",
      stream: "sports",
      stage: "university",
      title: "Low-Cost Sports Biomechanics & Video Analysis on Phone",
      boardTag: "UG Sports Physiotherapy & Coaching",
      durationMin: 25,
      packSizeKb: 24,
      summary: "Use any entry-level smartphone's slow-motion camera at 90° side profile to audit knee valgus, sprint shin angles, and cricket release posture.",
      concepts: [
        "Side-view (sagittal plane) clips expose overstriding in runners; front-view exposes inward knee collapse (ACL risk).",
        "Correcting one primary technical cue at a time beats overloading an athlete with 5 instructions.",
        "Simple chalk wall markers turn a phone clip into quantitative vertical-jump tracking."
      ],
      indianExample: "Recording a 5-second side clip of a rural fast bowler's landing stride to reduce lower-back stress fractures.",
      activity: "Write a 4-point visual checklist for auditing either a vertical jump landing or a sprint acceleration clip.",
      keywords: ["biomechanics", "physiotherapy", "video", "injury", "acl", "coaching"],
      quiz: [
        {
          q: "Inward collapse of the knee ('knee valgus') during jump landings increases injury risk to which ligament?",
          options: ["ACL (Anterior Cruciate Ligament)", "Wrist tendon", "Ear drum"],
          answer: 0,
          explanation: "Valgus collapse loads the ACL heavily; glute medius strengthening and landing drills protect athletes."
        },
        {
          q: "Which camera angle best reveals overstriding (foot landing too far ahead of hips) in sprinting?",
          options: ["90° Side profile", "Top-down", "Facing away"],
          answer: 0,
          explanation: "Sagittal side-view clearly shows foot strike position relative to the body's center of mass."
        }
      ]
    },
    {
      id: "spt-uni-3",
      stream: "sports",
      stage: "university",
      title: "Rural Sports Management, Grassroots Leagues & SAI Pathways",
      boardTag: "UG Sports Management & Coaching Career",
      durationMin: 25,
      packSizeKb: 23,
      summary: "Plan zero-budget village knockout tournaments, secure Panchayat/CSR kit sponsorships, and map official SAI & Khelo India trials.",
      concepts: [
        "Transparent fixture draws, strict age verification, and first-aid kits turn local matches into trusted scouting grounds.",
        "NIS Patiala (Diploma in Coaching), B.P.Ed, and SAI National Centres of Excellence open formal Indian coaching careers.",
        "Digital scorekeeping & highlight logs build measurable athlete resumes for university sports quotas."
      ],
      indianExample: "Organizing an U-16 Gram Panchayat Kabaddi & Athletics weekend meet with local school teachers as certified referees.",
      activity: "Draft a 1-page tournament budget & fixture grid for an 8-team single-elimination weekend league using existing school grounds.",
      keywords: ["sports management", "sai", "khelo india", "nis patiala", "tournament", "career"],
      quiz: [
        {
          q: "How many matches are needed in total for an 8-team single-elimination knockout tournament?",
          options: ["8 matches", "7 matches", "16 matches"],
          answer: 1,
          explanation: "Every match eliminates 1 team; eliminating 7 of 8 teams takes exactly 7 matches (N − 1)."
        },
        {
          q: "Which premier Indian institute awards the National Diploma in Sports Coaching?",
          options: ["NSNIS Patiala (Netaji Subhas National Institute of Sports)", "RBI Mumbai", "ISRO Sriharikota"],
          answer: 0,
          explanation: "NSNIS Patiala (under SAI) is India's apex coaching certification institute."
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Zero-Cost Project Lab Data ("Resource-Aware Lab")
     ------------------------------------------------------------------------ */
  const RESOURCES = [
    { id: "smartphone", label: "Smartphone only", hint: "No laptop needed" },
    { id: "penPaper", label: "Pen & Paper", hint: "Notebook & pencil" },
    { id: "household", label: "Household / Kitchen items", hint: "Turmeric, lemon, bottles, salt" },
    { id: "field", label: "Local field / ground", hint: "Courtyard or village ground" },
    { id: "internet", label: "Basic Internet (2G/3G)", hint: "Intermittent signal" },
    { id: "recycled", label: "Scrap / Cardboard / Wire", hint: "Tin cans, old cell, plastic bottle" }
  ];

  const ZERO_COST_PROJECTS = [
    {
      id: "proj-com-1",
      title: "Local Dairy / Tea Stall Profit & Loss Auditor",
      stream: "commerce",
      stages: ["primary", "secondary", "university"],
      requiredResources: ["penPaper"],
      optionalResources: ["smartphone"],
      timeMin: 30,
      costInr: 0,
      badgeName: "Micro-Finance Analyst",
      nepOutcome: "Applies arithmetic percentages, fixed vs variable cost, and bookkeeping to real village trade.",
      materials: ["1 notebook page", "Pen or pencil", "5-minute chat with a local tea stall, milkman, or vegetable vendor"],
      steps: [
        "Ask a local stall owner (or estimate with family) daily input quantities: e.g., milk, sugar, tea leaves, fuel.",
        "List every Cost Price (CP) item and estimate hidden daily costs like transport or paper cups.",
        "Record total cups/litres sold and calculate Gross Revenue (SP × Quantity).",
        "Compute Net Profit (Revenue − Total Cost) and Profit % = (Profit ÷ Cost) × 100.",
        "Suggest 1 zero-cost improvement (e.g., separating shop cash or buying bulk sugar)."
      ]
    },
    {
      id: "proj-eng-1",
      title: "Overhead Tank Water-Level Indicator",
      stream: "engineering",
      stages: ["secondary", "university"],
      requiredResources: ["recycled"],
      optionalResources: ["household", "penPaper"],
      timeMin: 35,
      costInr: 0,
      badgeName: "Rural Hardware Tinkerer",
      nepOutcome: "Demonstrates open/closed circuits, water conductivity, and water-conservation engineering.",
      materials: ["Old 1.5V/9V torch cell & salvaged LED/buzzer", "2 pieces of insulated copper wire from broken charger/radio", "Plastic bottle cap float or cup of tap water"],
      steps: [
        "Strip 2 cm of insulation from both ends of two spare wires.",
        "Tape one wire to the cell's positive (+) terminal and connect the other end of the cell through a salvaged LED/buzzer.",
        "Alternatively, build a mechanical bob-float gauge: attach a sealed plastic bottle inside a mug/bucket tied via thread over a rim to a paper arrow outside!",
        "Test dipping both probes into tap water (or rising the bottle float) until the LED glows or arrow hits 'FULL'.",
        "Document how this prevents rooftop pump overflow and saves groundwater daily."
      ]
    },
    {
      id: "proj-spt-1",
      title: "20-Minute Zero-Gear Kabaddi & Agility Drill",
      stream: "sports",
      stages: ["primary", "secondary", "university"],
      requiredResources: ["field"],
      optionalResources: ["smartphone"],
      timeMin: 20,
      costInr: 0,
      badgeName: "Field Agility Captain",
      nepOutcome: "Develops anaerobic footwork, reaction balance, and heart-rate self-monitoring without gym equipment.",
      materials: ["Open patch of ground (5m × 5m)", "4 stones or chalk lines as boundary cones", "Water bottle"],
      steps: [
        "Place 4 stones in a 4-metre square on flat ground.",
        "Warm up 4 minutes: high knees, arm circles, ankle rotations, and light jogging.",
        "Run 4 rounds of 30-second 'T-Drill': sprint forward to middle stone, shuffle left, shuffle right, backpedal.",
        "Practice 3 sets of 8 low-stance Kabaddi toe-touch lunges + 20-second plank holds.",
        "Cool down 3 minutes with deep nasal breathing and measure resting pulse drop."
      ]
    },
    {
      id: "proj-art-1",
      title: "Local Folk-Story Audio Script & Storyboard",
      stream: "arts",
      stages: ["primary", "secondary", "university"],
      requiredResources: ["penPaper"],
      optionalResources: ["smartphone"],
      timeMin: 30,
      costInr: 0,
      badgeName: "Heritage Storyteller",
      nepOutcome: "Preserves regional oral history using narrative structure, dialogue cues, and bilingual drafting.",
      materials: ["2 sheets of paper", "Pen/pencil", "Optional smartphone voice recorder for offline audio"],
      steps: [
        "Ask a grandparent, neighbour, or elder for a short local folk tale, proverb origin, or village history.",
        "Break the tale into 4 scenes: Setting, Challenge, Clever Turn, Moral.",
        "Write short spoken dialogues plus simple sound-effect notes (e.g., '[Clap twice for thunder]').",
        "Read it aloud in your regional language—or record a 90-second offline voice memo on a phone—to share with younger siblings."
      ]
    },
    {
      id: "proj-sci-1",
      title: "Soil & Kitchen pH Test Using Turmeric Indicator",
      stream: "science",
      stages: ["primary", "secondary", "university"],
      requiredResources: ["household", "penPaper"],
      optionalResources: [],
      timeMin: 25,
      costInr: 0,
      badgeName: "Kitchen & Soil Chemist",
      nepOutcome: "Applies acid-base indicator chemistry directly to household substances and local farming soil.",
      materials: ["1 teaspoon turmeric (haldi)", "3 small bowls/cups", "Lemon juice, soap water, baking soda, and 1 spoon of garden/farm soil"],
      steps: [
        "Mix turmeric with 2 spoons of clean water to coat 4 small strips of plain paper; let dry for 10 minutes.",
        "Label 3 test cups: Lemon Juice (Acid), Soap Water (Base), and Settled Soil Water.",
        "Dip one turmeric strip into each cup and record the immediate colour shift in a table.",
        "Notice brick-red colour = Alkaline/Base; stays bright yellow = Neutral or Acidic (verify acid by dripping onto a red soap-stained strip to turn it back yellow!).",
        "Write 2 sentences explaining why testing soil pH helps farmers choose right crops/compost."
      ]
    },
    {
      id: "proj-eng-2",
      title: "Gravity-Fed 2-Litre Bottle Drip Irrigator",
      stream: "engineering",
      stages: ["primary", "secondary", "university"],
      requiredResources: ["household", "recycled"],
      optionalResources: ["field"],
      timeMin: 25,
      costInr: 0,
      badgeName: "Agri-Water Designer",
      nepOutcome: "Prototypes low-pressure drip irrigation using recycled plastics and cotton capillary wicks.",
      materials: ["1 used 1L or 2L plastic bottle", "Safety pin or small nail", "A 10cm piece of old cotton cloth/thread", "Plant pot or kitchen garden sapling"],
      steps: [
        "Poke 2 tiny air holes near the top cap and 1 pinhole in the bottle cap (or base).",
        "Thread a rolled cotton wick halfway through the hole so water drips slowly instead of gushing.",
        "Fill with water, bury the bottle neck upright beside a sapling's roots (or hang slightly above).",
        "Count drops per minute and adjust wick tightness until 1 litre lasts 24+ hours."
      ]
    },
    {
      id: "proj-com-2",
      title: "Village Product WhatsApp Catalogue Card (No Ads)",
      stream: "commerce",
      stages: ["secondary", "university"],
      requiredResources: ["smartphone", "penPaper"],
      optionalResources: ["internet"],
      timeMin: 25,
      costInr: 0,
      badgeName: "Digital Micro-Seller",
      nepOutcome: "Builds clear digital product positioning, transparent unit pricing, and trust messaging.",
      materials: ["Smartphone camera (offline OK)", "Any local craft, spice, pickle, or handmade item", "Notebook for copy drafting"],
      steps: [
        "Place the local product near a sunny window on a clean plain cloth or wooden table (never dark indoor flash).",
        "Take 2 sharp photos: full product + close-up texture.",
        "Write a crisp 4-line listing: Product Name + Weight, Exact Price (₹), Origin Story (who made it), and How to Order.",
        "Calculate break-even price including local courier/bus parcel cost."
      ]
    },
    {
      id: "proj-sci-2",
      title: "DIY Pinhole Optics & Steel-Spoon Mirror Lab",
      stream: "science",
      stages: ["primary", "secondary"],
      requiredResources: ["household", "penPaper"],
      optionalResources: [],
      timeMin: 20,
      costInr: 0,
      badgeName: "Optics Explorer",
      nepOutcome: "Demonstrates rectilinear propagation, real inverted images, and spherical mirror focal behavior.",
      materials: ["Shiny stainless-steel spoon", "Small cardboard box or rolled paper tube", "Pin, foil/paper, candle or bright window"],
      steps: [
        "Look closely at the inside bowl of a shiny spoon (concave): notice upright magnification close up, then flip upside-down as you pull it back!",
        "Look at the back of the spoon (convex): note wide-angle smaller upright view (like a bus side mirror).",
        "Poke a clean pinhole in dark paper facing a bright outdoor tree and project its upside-down image onto white paper inside a shaded roll.",
        "Draw the ray path crossing at the pinhole to explain inversion."
      ]
    },
    {
      id: "proj-art-2",
      title: "Warli & Natural Pigment Community Heritage Poster",
      stream: "arts",
      stages: ["primary", "secondary"],
      requiredResources: ["household", "penPaper"],
      optionalResources: [],
      timeMin: 25,
      costInr: 0,
      badgeName: "Folk Art Preservationist",
      nepOutcome: "Combines traditional Indian geometric art forms with natural chemistry and cultural pride.",
      materials: ["Scrap paper/cardboard", "Pinch of turmeric, crushed spinach leaf or charcoal", "Twig or matchstick brush"],
      steps: [
        "Prepare 2 natural dyes in bottle caps (yellow turmeric + water; dark grey soot/charcoal + water).",
        "Use two triangles meeting at tips to draw Warli human figures working, dancing, or harvesting.",
        "Border your poster with repeating geometric diamonds or kolam dots.",
        "Add a 2-sentence caption naming your village festival or harvest season."
      ]
    },
    {
      id: "proj-spt-2",
      title: "₹50/Day Rural Athlete Meal & Hydration Planner",
      stream: "sports",
      stages: ["secondary", "university"],
      requiredResources: ["penPaper"],
      optionalResources: ["household", "smartphone"],
      timeMin: 20,
      costInr: 0,
      badgeName: "Budget Sports Nutritionist",
      nepOutcome: "Optimizes protein, iron, complex carbs, and electrolyte intake using low-cost local kirana foods.",
      materials: ["Notebook & pen", "Local price check of chana, soya chunks, peanuts, bananas, dal, seasonal greens"],
      steps: [
        "List local prices for 100g soya chunks, 100g black chana, 2 bananas, 1 glass buttermilk/curd, and rotis/rice.",
        "Build 3 balanced daily meal slots (Morning Fuel, Post-Training Protein, Evening Recovery) staying under ₹50–₹60.",
        "Estimate grams of protein per meal (aiming for ~55–70g total for an active teen athlete).",
        "Add a homemade ORS hydration formula (1L clean water + 6 tsp sugar + 1/2 tsp salt + lemon)."
      ]
    },
    {
      id: "proj-eng-3",
      title: "Offline Paper Algorithm & Flowchart Challenge",
      stream: "engineering",
      stages: ["primary", "secondary"],
      requiredResources: ["penPaper"],
      optionalResources: ["smartphone"],
      timeMin: 20,
      costInr: 0,
      badgeName: "Logic Architect",
      nepOutcome: "Builds algorithmic thinking, conditional branching (IF/ELSE), and loop debugging without needing a PC.",
      materials: ["Pen & squared or lined paper"],
      steps: [
        "Pick a real community decision: e.g., 'Should the school garden water pump turn ON?'",
        "List 3 inputs: Is soil dry? Is tank water > 20%? Is it daytime?",
        "Draw diamonds for IF questions (Yes/No branches) and rectangles for actions.",
        "Test 4 edge-case scenarios by tracing your arrows with a finger to catch impossible loops."
      ]
    },
    {
      id: "proj-sci-3",
      title: "3-Layer Charcoal & Sand Water Turbidity Test",
      stream: "science",
      stages: ["primary", "secondary", "university"],
      requiredResources: ["household", "recycled"],
      optionalResources: ["field"],
      timeMin: 30,
      costInr: 0,
      badgeName: "Clean Water Engineer",
      nepOutcome: "Tests physical adsorption and mechanical filtration layers on muddy runoff water.",
      materials: ["Cut 1L plastic bottle (inverted funnel)", "Cotton cloth", "Clean gravel, fine washed sand, crushed wood charcoal from chulha", "1 glass muddy pond/garden water"],
      steps: [
        "Invert the cut bottle top into the lower half as a catch cup; place folded cotton cloth at the neck.",
        "Layer bottom-to-top: crushed charcoal (adsorbs odour/organics), fine sand (traps fine silt), top pebbles (slows pour).",
        "Pour muddy water slowly and compare clarity BEFORE vs AFTER in clear glasses.",
        "Record why clarity ≠ drinking safety (must still boil for microbial safety!)."
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Curiosity Explorer (4 Questions -> Cross-Disciplinary Stream Blend)
     ------------------------------------------------------------------------ */
  const CURIOSITY_QUESTIONS = [
    {
      id: "q1",
      question: "When you have 1 free hour with zero homework, what pulls you in first?",
      options: [
        { text: "Sketching, writing stories, music, or hearing elders' history", streams: ["arts"] },
        { text: "Helping track shop bills, planning how to earn & save, or organizing markets", streams: ["commerce"] },
        { text: "Taking things apart to see how they work or testing plants & mixtures", streams: ["science", "engineering"] },
        { text: "Running outside for Kabaddi, Cricket, Football, or organizing team matches", streams: ["sports"] },
        { text: "Building clever fixes around the house with wire, cardboard, or phone puzzles", streams: ["engineering"] }
      ]
    },
    {
      id: "q2",
      question: "If your village or neighbourhood faced a challenge, how would you pitch in?",
      options: [
        { text: "Design a low-cost tool, solar lamp fix, or clean water gadget", streams: ["engineering", "science"] },
        { text: "Start a fair local co-op or help farmers sell produce at better prices", streams: ["commerce"] },
        { text: "Test soil/water quality or teach hygiene & nutrition facts", streams: ["science"] },
        { text: "Create posters, street plays, or local-language awareness stories", streams: ["arts"] },
        { text: "Coach younger kids in evening fitness, drills, and team discipline", streams: ["sports"] }
      ]
    },
    {
      id: "q3",
      question: "Which school or daily activity feels effortless for you?",
      options: [
        { text: "Explaining an idea clearly with analogies, drawings, or acting", streams: ["arts"] },
        { text: "Doing quick mental profit/loss math and spotting wasteful spending", streams: ["commerce"] },
        { text: "Asking 'Why?' until you find the root scientific rule behind nature", streams: ["science"] },
        { text: "Drawing step-by-step plans, circuits, or logical flowcharts", streams: ["engineering"] },
        { text: "Reading movement, game strategy, stamina pacing, and teamwork", streams: ["sports"] }
      ]
    },
    {
      id: "q4",
      question: "Five years from now, which achievement would make you proudest?",
      options: [
        { text: "Preserving India's languages/design or shaping public policy & media", streams: ["arts"] },
        { text: "Running a thriving rural enterprise or financial advisor practice", streams: ["commerce"] },
        { text: "Discovering better crops, healthcare tests, or clean energy solutions", streams: ["science", "engineering"] },
        { text: "Building vernacular software, agri-robots, or sustainable infrastructure", streams: ["engineering"] },
        { text: "Competing at state/national level or training rural athletes scientifically", streams: ["sports"] }
      ]
    }
  ];

  const STREAM_BLENDS = {
    "arts+commerce": {
      title: "Heritage Craft & Rural Brand Strategist",
      summary: "You pair cultural storytelling with sharp business sense—perfect for taking GI-tagged handicrafts, regional media, or community tourism online.",
      careers: ["D2C Craft Founder", "Vernacular Content & Brand Lead", "Rural Cooperative Manager"],
      starterTip: "Combine Arts folk storytelling with Commerce's ONDC/WhatsApp catalogue project!"
    },
    "arts+science": {
      title: "Science Communicator & Environmental Educator",
      summary: "You bridge deep curiosity about nature with clear visual and verbal storytelling—turning complex climate, health, or soil science into local action.",
      careers: ["Public Health & Science Writer", "Museum / EdTech Curriculum Designer", "Environmental Policy Analyst"],
      starterTip: "Try illustrating Science experiments using Warli or regional comic strips."
    },
    "arts+engineering": {
      title: "Vernacular UI/UX & Product Designer",
      summary: "You blend human empathy and visual aesthetics with structured engineering logic—ideal for designing accessible apps, educational toys, and civic tools.",
      careers: ["UI/UX Product Designer", "Industrial & Toy Designer (NID)", "Educational Media Technologist"],
      starterTip: "Explore Design Thinking in Engineering alongside Folk Pattern geometry in Arts."
    },
    "arts+sports": {
      title: "Sports Journalist, Coach Educator & Community Leader",
      summary: "You combine athletic passion with persuasive communication and cultural mobilization—ideal for building grassroots leagues and regional sports media.",
      careers: ["Regional Sports Broadcaster", "Youth Sports Program Director", "Physical Education Lecturer"],
      starterTip: "Document local Kabaddi/Kho-Kho rules and tournament stories in your language."
    },
    "commerce+science": {
      title: "Sustainable Agribusiness & Soil-Lab Entrepreneur",
      summary: "You combine scientific rigor with practical financial sense—turning soil testing, organic dairy, beekeeping, or bio-fertilizers into viable rural livelihoods.",
      careers: ["Agri-Input & Soil Lab Founder", "Food Processing & Quality Manager", "Climate Finance Analyst"],
      starterTip: "Pair Turmeric Soil pH testing with Dairy/Stall Profit & Loss auditing."
    },
    "commerce+engineering": {
      title: "Rural AgriTech & FinTech Product Builder",
      summary: "You think in both systems/circuits AND unit economics—the ideal blend for building low-cost farm tools, solar micro-utilities, or village commerce apps.",
      careers: ["AgriTech / Hardware Startup Founder", "Technical Product Manager", "Solar Microgrid Operations Lead"],
      starterTip: "Build the Water-Level Indicator or Drip Irrigator and calculate its ₹500 micro-business cost."
    },
    "commerce+sports": {
      title: "Sports Management & Grassroots Academy Entrepreneur",
      summary: "You unite team-sport strategy with sharp budgeting and sponsorship skills—ready to manage academies, tournaments, and affordable nutrition brands.",
      careers: ["District Sports League Manager", "Athlete Talent & Sponsorship Coordinator", "Sports Equipment Micro-Entrepreneur"],
      starterTip: "Combine the 8-team tournament fixture plan with the ₹50/day nutrition planner."
    },
    "engineering+science": {
      title: "Clean-Tech, Agri-IoT & Applied R&D Engineer",
      summary: "You seek both why nature works (Science) and how to build resilient solutions from it (Engineering)—from biosand filters to solar sensors.",
      careers: ["Embedded IoT & Agri-Sensor Engineer", "Renewable Energy Systems Engineer", "Bioprocess & Water Engineer"],
      starterTip: "Dive into Biosand Water Filtration + Solar Microgrid & Drip Engineering!"
    },
    "science+sports": {
      title: "Sports Physiotherapy, Biomechanics & Nutrition Specialist",
      summary: "You link human biology and mechanics directly with peak athletic movement—helping rural athletes prevent injuries and fuel smarter.",
      careers: ["Sports Physiotherapist (BPT/MPT)", "NSNIS Strength & Conditioning Coach", "Sports Nutritionist"],
      starterTip: "Study Kabaddi/Sprint mechanics alongside Zero-Gym Strength & Soya Protein science."
    },
    "engineering+sports": {
      title: "Sports Tech, Wearable Biomechanics & Rehab Builder",
      summary: "You connect athletic movement insight with sensors, mobile video analytics, and smart gear design accessible to every rural ground.",
      careers: ["Sports Analytics & Video Engineer", "Prosthetics & Rehab Device Designer", "Stadium & Turf Infrastructure Engineer"],
      starterTip: "Combine Smartphone Side-View Biomechanics with Offline Logic & Sensors."
    }
  };

  /* ------------------------------------------------------------------------
     Indian Career & Scholarship Roadmaps
     ------------------------------------------------------------------------ */
  const CAREER_ROADMAPS = {
    arts: {
      title: "Arts, Humanities, Design & Civil Services",
      steps: [
        { stage: "School Foundation (6–12)", detail: "NCERT History, Polity & Languages; participate in Kala Utsav, Youth Parliament, district essay/debate meets." },
        { stage: "Entrance & Portals", detail: "CUET-UG (Central Universities), NID DAT / UCEED (Design), CLAT (Law), UPSC/State PSC foundations." },
        { stage: "Scholarships & Schemes", detail: "NSP Central Sector Scheme, State Post-Matric Scholarships, Tata Trusts Arts/Design Grants, IGNCA fellowships." },
        { stage: "Remote & Local Careers", detail: "Regional Digital Journalism, UX/Graphic Design, Legal/RTI Paralegal, GI-Craft Exports, Civil Services, Teaching." }
      ]
    },
    commerce: {
      title: "Commerce, Finance & Rural Entrepreneurship",
      steps: [
        { stage: "School Foundation (6–12)", detail: "NCERT Accountancy, Business Studies & Economics; maintain real mock ledgers and SHG/FPO case studies." },
        { stage: "Entrance & Portals", detail: "CUET-UG (B.Com/Economics), ICAI CA Foundation, ICMAI CMA, IPMAT, NSDC Retail/Banking certifications." },
        { stage: "Scholarships & Schemes", detail: "PMMY Mudra Loans (up to ₹10L), PMEGP Subsidy, Stand-Up India, NABARD FPO Grants, NSP Merit Scholarships." },
        { stage: "Remote & Local Careers", detail: "GST & Accounting Practice, ONDC/WhatsApp Agribusiness, Banking Correspondent, Micro-Manufacturing, FinTech Ops." }
      ]
    },
    science: {
      title: "Applied Sciences, Agriculture & Healthcare",
      steps: [
        { stage: "School Foundation (6–12)", detail: "Strong NCERT Physics, Chemistry & Biology; INSPIRE Award MANAK science projects and Olympiad foundations." },
        { stage: "Entrance & Portals", detail: "CUET-UG, ICAR AIEEA (Agriculture), IAT (IISER), NEET-UG (Medical/Allied Health), Paramedical/ANM/GNM state exams." },
        { stage: "Scholarships & Schemes", detail: "DST INSPIRE SHE (₹80k/yr), KVPY/Vigyan Jyoti, ICAR National Talent Scholarship, State Medical/Nursing stipends." },
        { stage: "Remote & Local Careers", detail: "Soil & Water Lab Technician, Agronomist, Allied Healthcare/Lab Specialist, Biotech Researcher, Renewable Bio-Energy." }
      ]
    },
    engineering: {
      title: "Engineering, Polytechnics, Coding & AgriTech",
      steps: [
        { stage: "School Foundation (6–12)", detail: "NCERT Maths & Physics + Logic/Python basics; Atal Tinkering Lab / district science exhibitions." },
        { stage: "Entrance & Portals", detail: "ITI / State Polytechnic Diploma (Class 10 entry!), JEE Main, State CETs (KCET/TNEA/WBJEE/KEAM), GATE." },
        { stage: "Scholarships & Schemes", detail: "AICTE Pragati (Girls: ₹50k/yr), AICTE Saksham, PM-USP Yojana, NSDC Skill India, Free NPTEL/SWAYAM certs." },
        { stage: "Remote & Local Careers", detail: "Remote Web/Software Developer, Solar & EV Technician, Agri-IoT Installer, Embedded Hardware Engineer, Civil/Water Works." }
      ]
    },
    sports: {
      title: "Competitive Sports, Coaching & Sports Science",
      steps: [
        { stage: "School Foundation (6–12)", detail: "SGFI School Nationals, District Athletics/Kabaddi/Kho-Kho meets, Fit India School fitness logs." },
        { stage: "Entrance & Portals", detail: "Khelo India & SAI Talent Trials, LNIPE Gwalior / B.P.Ed Entrance, NSNIS Patiala Coaching Diploma, Sports Quotas (Railways/Services)." },
        { stage: "Scholarships & Schemes", detail: "Khelo India Athlete Scholarship (₹5L/yr support), SAI National Centre of Excellence stipends, State Sports Pensions." },
        { stage: "Remote & Local Careers", detail: "Certified NIS Coach, School PE Teacher, Sports Physiotherapist, District League Organizer, Budget Nutrition Advisor." }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Shared-Device Student Sibling Profiles (Pre-seeded for instant demo)
     ------------------------------------------------------------------------ */
  const DEFAULT_PROFILES = [
    {
      id: "aarav",
      name: "Aarav",
      subtitle: "Class 9 · Rural Science & Tech",
      avatarBg: "#1D4ED8",
      initials: "AA",
      pin: "1234",
      pinEnabled: false,
      stage: "secondary",
      stream: "science",
      lang: "en",
      cachedPacks: ["sci-sec-1", "eng-sec-2"],
      completedLessons: ["sci-sec-1"],
      completedProjects: ["proj-sci-1"],
      badges: ["Kitchen & Soil Chemist"],
      quizHistory: { correct: 3, total: 4 },
      talentBlendKey: null
    },
    {
      id: "meera",
      name: "Meera",
      subtitle: "Class 4 · Stories & Play",
      avatarBg: "#9D174D",
      initials: "ME",
      pin: "0000",
      pinEnabled: false,
      stage: "primary",
      stream: "arts",
      lang: "hi",
      cachedPacks: ["arts-pri-1", "spt-pri-1"],
      completedLessons: ["arts-pri-1"],
      completedProjects: ["proj-art-1"],
      badges: ["Heritage Storyteller"],
      quizHistory: { correct: 2, total: 2 },
      talentBlendKey: null
    },
    {
      id: "karthik",
      name: "Karthik",
      subtitle: "Diploma · AgriTech & Enterprise",
      avatarBg: "#157347",
      initials: "KA",
      pin: "2026",
      pinEnabled: false,
      stage: "university",
      stream: "engineering",
      lang: "ta",
      cachedPacks: ["eng-uni-1", "com-uni-1", "eng-uni-2"],
      completedLessons: ["eng-uni-1", "com-uni-1"],
      completedProjects: ["proj-eng-1", "proj-com-1"],
      badges: ["Rural Hardware Tinkerer", "Micro-Finance Analyst"],
      quizHistory: { correct: 4, total: 4 },
      talentBlendKey: "commerce+engineering"
    }
  ];

  return {
    EDUCATION_STAGES,
    STREAMS,
    LANGUAGES,
    TRANSLATIONS,
    CURRICULUM_MODULES,
    RESOURCES,
    ZERO_COST_PROJECTS,
    CURIOSITY_QUESTIONS,
    STREAM_BLENDS,
    CAREER_ROADMAPS,
    DEFAULT_PROFILES
  };
})();
