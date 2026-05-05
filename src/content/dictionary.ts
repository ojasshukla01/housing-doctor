import type {
  SourceBackedContent,
  SourceReference,
  VerificationStatus,
} from "@/content/legalSources";
import type { Locale } from "@/lib/i18n";




export const dictionary: Record<
  Locale,
  {
    common: {
      tagline: string;
      menu: string;
      closeMenu: string;
      guide: string;
      readGuide: string;
      backToTopics: string;
      serviceAreas: string;
      launchFocus: string;
      startingAreas: string;
      expertAreas: string;
    };
    nav: {
      platform: string;
      services: string;
      dashboard: string;
      topics: string;
      faqs: string;
      expertHelp: string;
    };
    home: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      coverage: string;
      categoriesTitle: string;
      categoriesSubtitle: string;
      expertTitle: string;
      expertSubtitle: string;
    };
    topics: {
      title: string;
      subtitle: string;
      whyItMatters: string;
      firstSteps: string;
      documents: string;
      experts: string;
    };
    faqs: {
      title: string;
      subtitle: string;
    };
    expertHelp: {
      title: string;
      subtitle: string;
      note: string;
    };
    form: {
      name: string;
      phone: string;
      city: string;
      issue: string;
      urgency: string;
      cityPlaceholder: string;
      urgencyOptions: string[];
      submit: string;
      submitting: string;
      success: string;
      errorGeneric: string;
    };
    whatsapp: {
      cta: string;
    };
  }
> = {
  en: {
    common: {
      tagline: "Society Guidance",
      menu: "Menu",
      closeMenu: "Close menu",
      guide: "Guide",
      readGuide: "Read guide",
      backToTopics: "Back to topics",
      serviceAreas: "Service areas",
      launchFocus: "Launch focus",
      startingAreas: "starting guidance areas with FAQs and expert routing.",
      expertAreas: "Common expert areas",
    },
    nav: {
      platform: "Platform",
      services: "Services",
      dashboard: "Dashboard",
      topics: "Topics",
      faqs: "FAQs",
      expertHelp: "Expert help",
    },
    home: {
      eyebrow: "For Mumbai, suburbs, and Maharashtra housing societies",
      title: "Clear society guidance before you call a lawyer, auditor, or consultant.",
      subtitle:
        "Housing Doctor explains conveyance, redevelopment, audits, elections, recovery, nominations, and other cooperative housing society matters in simple language.",
      primaryCta: "Explore guidance",
      secondaryCta: "Ask for expert help",
      coverage: "Starting with Mumbai, Thane, Kalyan-Dombivli, Navi Mumbai, and Pune.",
      categoriesTitle: "Core society subjects",
      categoriesSubtitle:
        "Each guide includes practical steps, documents, and the right expert to contact.",
      expertTitle: "Need a professional opinion?",
      expertSubtitle:
        "Send your society issue and we will route it to the right lawyer, auditor, engineer, architect, or redevelopment consultant.",
    },
    topics: {
      title: "Housing society guidance",
      subtitle:
        "Practical explainers for common Maharashtra cooperative housing society matters.",
      whyItMatters: "Why it matters",
      firstSteps: "First steps",
      documents: "Useful documents",
      experts: "Experts who can help",
    },
    faqs: {
      title: "Frequently asked questions",
      subtitle:
        "Short answers for society members, secretaries, chairpersons, and managing committee teams.",
    },
    expertHelp: {
      title: "Request expert help",
      subtitle:
        "Tell us the issue, city, and urgency and we'll connect you with the right expert for your society's situation.",
      note: "This app provides general information only. Final legal, audit, redevelopment, tax, or structural decisions should be reviewed by qualified professionals.",
    },
    form: {
      name: "Your name",
      phone: "Phone or WhatsApp",
      city: "City",
      issue: "What do you need help with?",
      urgency: "Urgency",
      cityPlaceholder: "Mumbai, Thane, Kalyan...",
      urgencyOptions: ["General guidance", "Within 7 days", "Urgent"],
      submit: "Request guidance",
      submitting: "Sending...",
      success:
        "Thank you! We have received your request and will be in touch shortly to connect you with the right expert.",
      errorGeneric:
        "Something went wrong. Please try again or WhatsApp us directly.",
    },
    whatsapp: {
      cta: "Chat on WhatsApp",
    },
  },
  mr: {
    common: {
      tagline: "सोसायटी मार्गदर्शन",
      menu: "मेनू",
      closeMenu: "मेनू बंद करा",
      guide: "मार्गदर्शक",
      readGuide: "मार्गदर्शक वाचा",
      backToTopics: "विषयांकडे परत",
      serviceAreas: "सेवा क्षेत्रे",
      launchFocus: "लाँच फोकस",
      startingAreas: "प्रश्नोत्तरे आणि तज्ञ मार्गदर्शनासह सुरुवातीचे विषय.",
      expertAreas: "सामान्य तज्ञ क्षेत्रे",
    },
    nav: {
      platform: "प्लॅटफॉर्म",
      services: "सेवा",
      dashboard: "डॅशबोर्ड",
      topics: "विषय",
      faqs: "प्रश्नोत्तरे",
      expertHelp: "तज्ञ मदत",
    },
    home: {
      eyebrow: "मुंबई, उपनगरे आणि महाराष्ट्रातील गृहनिर्माण संस्थांसाठी",
      title: "वकील, ऑडिटर किंवा सल्लागाराकडे जाण्यापूर्वी स्पष्ट मार्गदर्शन.",
      subtitle:
        "हाऊसिंग डॉक्टर कन्व्हेअन्स, पुनर्विकास, ऑडिट, निवडणूक, थकबाकी वसुली, नामनिर्देशन आणि इतर सहकारी गृहनिर्माण विषय सोप्या भाषेत समजावतो.",
      primaryCta: "मार्गदर्शन पाहा",
      secondaryCta: "तज्ञ मदत मागा",
      coverage: "सुरुवात मुंबई, ठाणे, कल्याण-डोंबिवली, नवी मुंबई आणि पुणे येथून.",
      categoriesTitle: "मुख्य सोसायटी विषय",
      categoriesSubtitle:
        "प्रत्येक मार्गदर्शिकेत पायऱ्या, कागदपत्रे आणि योग्य तज्ञाची माहिती आहे.",
      expertTitle: "व्यावसायिक मत हवे आहे का?",
      expertSubtitle:
        "तुमचा सोसायटी प्रश्न पाठवा. आम्ही तो योग्य वकील, ऑडिटर, अभियंता, आर्किटेक्ट किंवा पुनर्विकास सल्लागाराकडे नेऊ.",
    },
    topics: {
      title: "गृहनिर्माण सोसायटी मार्गदर्शन",
      subtitle: "महाराष्ट्रातील सहकारी गृहनिर्माण विषयांसाठी उपयुक्त माहिती.",
      whyItMatters: "हे महत्त्वाचे का आहे",
      firstSteps: "पहिल्या पायऱ्या",
      documents: "उपयुक्त कागदपत्रे",
      experts: "मदत करू शकणारे तज्ञ",
    },
    faqs: {
      title: "वारंवार विचारले जाणारे प्रश्न",
      subtitle: "सभासद, सचिव, अध्यक्ष आणि समितीसाठी थोडक्यात उत्तरे.",
    },
    expertHelp: {
      title: "तज्ञ मदतीची विनंती करा",
      subtitle:
        "प्रश्न, शहर आणि तातडी सांगा. योग्य तज्ञाशी संपर्क साधण्यासाठी आम्ही तुम्हाला मदत करू.",
      note: "ही माहिती सामान्य मार्गदर्शनासाठी आहे. अंतिम कायदेशीर, ऑडिट, पुनर्विकास, कर किंवा स्ट्रक्चरल निर्णय तज्ञांकडून तपासून घ्यावेत.",
    },
    form: {
      name: "तुमचे नाव",
      phone: "फोन किंवा WhatsApp",
      city: "शहर",
      issue: "तुम्हाला कोणत्या विषयात मदत हवी आहे?",
      urgency: "तातडी",
      cityPlaceholder: "मुंबई, ठाणे, कल्याण...",
      urgencyOptions: ["सामान्य मार्गदर्शन", "7 दिवसांत", "तातडीचे"],
      submit: "मार्गदर्शनाची विनंती करा",
      submitting: "पाठवत आहे...",
      success:
        "धन्यवाद! आम्हाला तुमची विनंती मिळाली आहे. लवकरच योग्य तज्ञाशी संपर्क साधण्यासाठी आम्ही तुमच्याशी संपर्क करू.",
      errorGeneric:
        "काहीतरी चुकले. कृपया पुन्हा प्रयत्न करा किंवा आम्हाला WhatsApp करा.",
    },
    whatsapp: {
      cta: "WhatsApp वर बोला",
    },
  },
  hi: {
    common: {
      tagline: "सोसायटी गाइडेंस",
      menu: "मेनू",
      closeMenu: "मेनू बंद करें",
      guide: "गाइड",
      readGuide: "गाइड पढ़ें",
      backToTopics: "विषयों पर वापस",
      serviceAreas: "सेवा क्षेत्र",
      launchFocus: "लॉन्च फोकस",
      startingAreas: "FAQs और विशेषज्ञ रूटिंग के साथ शुरुआती गाइडेंस क्षेत्र.",
      expertAreas: "सामान्य विशेषज्ञ क्षेत्र",
    },
    nav: {
      platform: "प्लेटफॉर्म",
      services: "सेवाएं",
      dashboard: "डैशबोर्ड",
      topics: "विषय",
      faqs: "प्रश्नोत्तर",
      expertHelp: "विशेषज्ञ सहायता",
    },
    home: {
      eyebrow: "मुंबई, उपनगरों और महाराष्ट्र की हाउसिंग सोसायटियों के लिए",
      title: "वकील, ऑडिटर या सलाहकार से बात करने से पहले स्पष्ट मार्गदर्शन.",
      subtitle:
        "हाउसिंग डॉक्टर कन्वेयंस, रिडेवलपमेंट, ऑडिट, चुनाव, बकाया वसूली, नॉमिनेशन और अन्य सहकारी हाउसिंग विषय सरल भाषा में समझाता है.",
      primaryCta: "गाइड देखें",
      secondaryCta: "विशेषज्ञ सहायता लें",
      coverage: "शुरुआत मुंबई, ठाणे, कल्याण-डोंबिवली, नवी मुंबई और पुणे से.",
      categoriesTitle: "मुख्य सोसायटी विषय",
      categoriesSubtitle:
        "हर गाइड में व्यावहारिक कदम, दस्तावेज और सही विशेषज्ञ की जानकारी है.",
      expertTitle: "पेशेवर राय चाहिए?",
      expertSubtitle:
        "अपना सोसायटी मुद्दा भेजें. हम उसे सही वकील, ऑडिटर, इंजीनियर, आर्किटेक्ट या रिडेवलपमेंट कंसल्टेंट तक पहुंचाने में मदद करेंगे.",
    },
    topics: {
      title: "हाउसिंग सोसायटी गाइडेंस",
      subtitle: "महाराष्ट्र की सहकारी हाउसिंग सोसायटी से जुड़े सामान्य विषयों की जानकारी.",
      whyItMatters: "यह क्यों जरूरी है",
      firstSteps: "पहले कदम",
      documents: "उपयोगी दस्तावेज",
      experts: "मदद करने वाले विशेषज्ञ",
    },
    faqs: {
      title: "अक्सर पूछे जाने वाले सवाल",
      subtitle: "सदस्यों, सचिवों, अध्यक्षों और मैनेजिंग कमेटी के लिए छोटे जवाब.",
    },
    expertHelp: {
      title: "विशेषज्ञ सहायता का अनुरोध करें",
      subtitle:
        "मुद्दा, शहर और तात्कालिकता बताएं. हम आपकी स्थिति के लिए सही विशेषज्ञ से जोड़ेंगे.",
      note: "यह ऐप सामान्य जानकारी देता है. अंतिम कानूनी, ऑडिट, रिडेवलपमेंट, टैक्स या स्ट्रक्चरल निर्णय योग्य विशेषज्ञों से जांचें.",
    },
    form: {
      name: "आपका नाम",
      phone: "फोन या WhatsApp",
      city: "शहर",
      issue: "आपको किस विषय में मदद चाहिए?",
      urgency: "तात्कालिकता",
      cityPlaceholder: "मुंबई, ठाणे, कल्याण...",
      urgencyOptions: ["सामान्य गाइडेंस", "7 दिनों के भीतर", "तुरंत"],
      submit: "गाइडेंस का अनुरोध करें",
      submitting: "भेज रहे हैं...",
      success:
        "धन्यवाद! हमें आपका अनुरोध मिल गया है. सही विशेषज्ञ से जोड़ने के लिए हम जल्द ही आपसे संपर्क करेंगे.",
      errorGeneric:
        "कुछ गलत हुआ. कृपया पुनः प्रयास करें या हमें WhatsApp करें.",
    },
    whatsapp: {
      cta: "WhatsApp पर बात करें",
    },
  },
};
