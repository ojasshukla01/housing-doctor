import type {
  SourceBackedContent,
  SourceReference,
  VerificationStatus,
} from "@/content/legalSources";
import type { Locale } from "@/lib/i18n";

export type Topic = SourceBackedContent & {
  slug: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  whyItMatters: Record<Locale, string>;
  steps: Record<Locale, string[]>;
  documents: Record<Locale, string[]>;
  expertTypes: Record<Locale, string[]>;
};

export type Faq = {
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
  topicSlug: string;
};

export type SectionGuideItem = {
  id: string;
  href: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  bestFor: Record<Locale, string>;
};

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
        "Tell us the issue, city, and urgency. This first version stores no backend data and shows a confirmation so the flow is safe to test.",
      note: "This app provides general information only. Final legal, audit, redevelopment, tax, or structural decisions should be reviewed by qualified professionals.",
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
        "प्रश्न, शहर आणि तातडी सांगा. या पहिल्या आवृत्तीत बॅकएंड डेटा साठवला जात नाही आणि फक्त पुष्टी संदेश दाखवला जातो.",
      note: "ही माहिती सामान्य मार्गदर्शनासाठी आहे. अंतिम कायदेशीर, ऑडिट, पुनर्विकास, कर किंवा स्ट्रक्चरल निर्णय तज्ञांकडून तपासून घ्यावेत.",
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
        "मुद्दा, शहर और तात्कालिकता बताएं. पहले संस्करण में बैकएंड डेटा सेव नहीं होता और केवल पुष्टि संदेश दिखता है.",
      note: "यह ऐप सामान्य जानकारी देता है. अंतिम कानूनी, ऑडिट, रिडेवलपमेंट, टैक्स या स्ट्रक्चरल निर्णय योग्य विशेषज्ञों से जांचें.",
    },
  },
};

function sourceBacked(
  verificationStatus: VerificationStatus,
  sourceRefs: SourceReference[],
  reviewNote?: Record<Locale, string>,
): SourceBackedContent {
  return {
    verificationStatus,
    lastReviewedAt: "2026-05-05",
    reviewNote:
      reviewNote ?? {
        en: "Guidance is based on the listed sources for general understanding. Society-specific bye-laws, amendments, resolutions, orders, and professional advice may change the final answer.",
        mr: "ही माहिती सामान्य समजासाठी दिलेल्या स्रोतांवर आधारित आहे. सोसायटीचे विशिष्ट बायलॉज, दुरुस्त्या, ठराव, आदेश आणि तज्ञ सल्ला अंतिम उत्तर बदलू शकतात.",
        hi: "यह जानकारी सामान्य समझ के लिए सूचीबद्ध स्रोतों पर आधारित है. सोसायटी के विशेष बायलॉज, संशोधन, प्रस्ताव, आदेश और विशेषज्ञ सलाह अंतिम उत्तर बदल सकते हैं.",
      },
    sourceRefs,
  };
}

export const topics: Topic[] = [
  {
    slug: "deemed-conveyance",
    ...sourceBacked("officially_sourced", [
      {
        sourceId: "maha-deemed-conveyance-system",
        sections: ["Online deemed conveyance application process", "Competent authority hearing process"],
        relevance: {
          en: "Official process reference for online deemed conveyance applications and hearings.",
          mr: "ऑनलाइन डीम्ड कन्व्हेअन्स अर्ज आणि सुनावणी प्रक्रियेचा अधिकृत संदर्भ.",
          hi: "ऑनलाइन डीम्ड कन्वेयंस आवेदन और सुनवाई प्रक्रिया का आधिकारिक संदर्भ.",
        },
      },
      {
        sourceId: "mofa-section-11-deemed-conveyance",
        sections: ["MOFA Section 11"],
        relevance: {
          en: "Statutory context for unilateral/deemed conveyance where a promoter has not conveyed title.",
          mr: "प्रमोटरने मालकी हस्तांतरित केली नसल्यास एकतर्फी/डीम्ड कन्व्हेअन्सचा कायदेशीर संदर्भ.",
          hi: "प्रमोटर ने टाइटल ट्रांसफर न किया हो तो एकतरफा/डीम्ड कन्वेयंस का कानूनी संदर्भ.",
        },
      },
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Bye-laws 154 to 161"],
        relevance: {
          en: "Model bye-law conveyance section for property conveyance and related society obligations.",
          mr: "मालमत्ता कन्व्हेअन्स आणि संबंधित सोसायटी जबाबदाऱ्यांसाठी मॉडेल बायलॉजचा संदर्भ.",
          hi: "प्रॉपर्टी कन्वेयंस और संबंधित सोसायटी जिम्मेदारियों के लिए मॉडल बायलॉज संदर्भ.",
        },
      },
    ]),
    title: {
      en: "Conveyance and deemed conveyance",
      mr: "कन्व्हेअन्स आणि डीम्ड कन्व्हेअन्स",
      hi: "कन्वेयंस और डीम्ड कन्वेयंस",
    },
    summary: {
      en: "Understand how a society gets land and building title transferred when the builder has not completed conveyance.",
      mr: "बिल्डरने कन्व्हेअन्स केले नसल्यास सोसायटीकडे जमीन व इमारतीचा हक्क कसा येतो हे समजून घ्या.",
      hi: "बिल्डर ने कन्वेयंस पूरा न किया हो तो सोसायटी को जमीन और इमारत का हक कैसे मिलता है, यह समझें.",
    },
    whyItMatters: {
      en: "Clear title is often essential for redevelopment, loans, major repairs, and protecting member rights.",
      mr: "पुनर्विकास, कर्ज, मोठी दुरुस्ती आणि सभासदांचे हक्क सुरक्षित ठेवण्यासाठी स्पष्ट मालकी महत्त्वाची असते.",
      hi: "रिडेवलपमेंट, लोन, बड़ी मरम्मत और सदस्यों के अधिकार सुरक्षित रखने के लिए स्पष्ट टाइटल जरूरी है.",
    },
    steps: {
      en: [
        "Verify whether conveyance is already completed.",
        "Collect society registration, property, builder, and member documents.",
        "Pass a managing committee or general body resolution.",
        "File the application with the competent authority and attend hearings.",
      ],
      mr: [
        "कन्व्हेअन्स आधीच झाले आहे का ते तपासा.",
        "सोसायटी नोंदणी, मालमत्ता, बिल्डर आणि सभासदांची कागदपत्रे जमा करा.",
        "समिती किंवा सर्वसाधारण सभेचा ठराव करा.",
        "सक्षम प्राधिकरणाकडे अर्ज करा आणि सुनावणीस हजर राहा.",
      ],
      hi: [
        "पहले जांचें कि कन्वेयंस पूरा हुआ है या नहीं.",
        "सोसायटी रजिस्ट्रेशन, प्रॉपर्टी, बिल्डर और सदस्य दस्तावेज जुटाएं.",
        "कमेटी या जनरल बॉडी का प्रस्ताव पास करें.",
        "सक्षम प्राधिकरण के पास आवेदन करें और सुनवाई में उपस्थित रहें.",
      ],
    },
    documents: {
      en: ["Society registration certificate", "Property card or 7/12 extract", "Agreement copies", "Approved plans", "Resolution"],
      mr: ["सोसायटी नोंदणी प्रमाणपत्र", "प्रॉपर्टी कार्ड किंवा 7/12 उतारा", "कराराच्या प्रती", "मंजूर नकाशे", "ठराव"],
      hi: ["सोसायटी रजिस्ट्रेशन सर्टिफिकेट", "प्रॉपर्टी कार्ड या 7/12 उतारा", "एग्रीमेंट कॉपी", "स्वीकृत प्लान", "प्रस्ताव"],
    },
    expertTypes: {
      en: ["Society lawyer", "Conveyance consultant", "Architect", "Property documentation expert"],
      mr: ["सोसायटी वकील", "कन्व्हेअन्स सल्लागार", "आर्किटेक्ट", "मालमत्ता कागदपत्र तज्ञ"],
      hi: ["सोसायटी वकील", "कन्वेयंस कंसल्टेंट", "आर्किटेक्ट", "प्रॉपर्टी डॉक्यूमेंट विशेषज्ञ"],
    },
  },
  {
    slug: "redevelopment",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Bye-law 157(d)", "Bye-laws 154 to 161"],
        relevance: {
          en: "Model bye-law references for repairs, redevelopment-related procedures, and conveyance readiness.",
          mr: "दुरुस्ती, पुनर्विकासाशी संबंधित प्रक्रिया आणि कन्व्हेअन्स तयारीसाठी मॉडेल बायलॉज संदर्भ.",
          hi: "मरम्मत, रिडेवलपमेंट से जुड़ी प्रक्रिया और कन्वेयंस तैयारी के लिए मॉडल बायलॉज संदर्भ.",
        },
      },
      {
        sourceId: "society-specific-bylaws",
        sections: ["Society-adopted bye-laws", "General body resolutions"],
        relevance: {
          en: "Redevelopment decisions depend on society-specific documents, approvals, and current government directions.",
          mr: "पुनर्विकास निर्णय सोसायटीची कागदपत्रे, मंजुरी आणि चालू सरकारी निर्देशांवर अवलंबून असतात.",
          hi: "रिडेवलपमेंट निर्णय सोसायटी दस्तावेज, मंजूरी और वर्तमान सरकारी निर्देशों पर निर्भर करते हैं.",
        },
      },
    ]),
    title: {
      en: "Redevelopment and self-redevelopment",
      mr: "पुनर्विकास आणि स्व-पुनर्विकास",
      hi: "रिडेवलपमेंट और सेल्फ-रिडेवलपमेंट",
    },
    summary: {
      en: "Plan redevelopment with transparent member consent, feasibility checks, developer selection, and professional due diligence.",
      mr: "सभासदांची संमती, व्यवहार्यता, विकासक निवड आणि तज्ञ तपासणीसह पुनर्विकासाची तयारी करा.",
      hi: "सदस्यों की सहमति, व्यवहार्यता, डेवलपर चयन और प्रोफेशनल जांच के साथ रिडेवलपमेंट की योजना बनाएं.",
    },
    whyItMatters: {
      en: "Redevelopment affects every member's home, rent, corpus, timeline, and legal security.",
      mr: "पुनर्विकास प्रत्येक सभासदाचे घर, भाडे, कॉर्पस, वेळापत्रक आणि कायदेशीर सुरक्षिततेवर परिणाम करतो.",
      hi: "रिडेवलपमेंट हर सदस्य के घर, किराए, कॉर्पस, समयसीमा और कानूनी सुरक्षा को प्रभावित करता है.",
    },
    steps: {
      en: [
        "Get a structural audit and feasibility view.",
        "Discuss member expectations before inviting offers.",
        "Appoint a project management consultant and legal advisor.",
        "Follow transparent tendering, voting, and agreement processes.",
      ],
      mr: [
        "स्ट्रक्चरल ऑडिट आणि व्यवहार्यता तपासणी करा.",
        "ऑफर मागवण्यापूर्वी सभासदांच्या अपेक्षा समजून घ्या.",
        "PMC आणि कायदेशीर सल्लागार नियुक्त करा.",
        "टेंडर, मतदान आणि करार प्रक्रिया पारदर्शक ठेवा.",
      ],
      hi: [
        "स्ट्रक्चरल ऑडिट और फिजिबिलिटी जांच कराएं.",
        "ऑफर बुलाने से पहले सदस्यों की अपेक्षाएं समझें.",
        "PMC और कानूनी सलाहकार नियुक्त करें.",
        "टेंडर, वोटिंग और एग्रीमेंट प्रक्रिया पारदर्शी रखें.",
      ],
    },
    documents: {
      en: ["Structural audit report", "Title documents", "Member list", "Tender documents", "Development agreement draft"],
      mr: ["स्ट्रक्चरल ऑडिट अहवाल", "मालकी कागदपत्रे", "सभासद यादी", "टेंडर कागदपत्रे", "विकास करार मसुदा"],
      hi: ["स्ट्रक्चरल ऑडिट रिपोर्ट", "टाइटल दस्तावेज", "सदस्य सूची", "टेंडर दस्तावेज", "डेवलपमेंट एग्रीमेंट ड्राफ्ट"],
    },
    expertTypes: {
      en: ["PMC", "Redevelopment lawyer", "Architect", "Chartered accountant"],
      mr: ["PMC", "पुनर्विकास वकील", "आर्किटेक्ट", "चार्टर्ड अकाउंटंट"],
      hi: ["PMC", "रिडेवलपमेंट वकील", "आर्किटेक्ट", "चार्टर्ड अकाउंटेंट"],
    },
  },
  {
    slug: "accounts-audit",
    ...sourceBacked("officially_sourced", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Section XVI - Audit of Accounts"],
        relevance: {
          en: "Model bye-law section for society accounts and audit requirements.",
          mr: "सोसायटी हिशेब आणि ऑडिट आवश्यकतांसाठी मॉडेल बायलॉज विभाग.",
          hi: "सोसायटी अकाउंट्स और ऑडिट आवश्यकताओं के लिए मॉडल बायलॉज सेक्शन.",
        },
      },
      {
        sourceId: "mcs-act-1960",
        sections: ["Audit and accounts provisions"],
        relevance: {
          en: "Statutory co-operative society audit framework.",
          mr: "सहकारी संस्थांच्या ऑडिटचा कायदेशीर आराखडा.",
          hi: "सहकारी सोसायटी ऑडिट का वैधानिक ढांचा.",
        },
      },
    ]),
    title: {
      en: "Accounts and audit",
      mr: "हिशेब आणि ऑडिट",
      hi: "अकाउंट्स और ऑडिट",
    },
    summary: {
      en: "Keep society accounts compliant with maintenance billing, vouchers, bank reconciliation, statutory registers, and annual audit.",
      mr: "मेंटेनन्स बिलिंग, व्हाउचर, बँक रीकन्सिलिएशन, नोंदवही आणि वार्षिक ऑडिट व्यवस्थित ठेवा.",
      hi: "मेंटेनेंस बिलिंग, वाउचर, बैंक रिकंसिलिएशन, रजिस्टर और वार्षिक ऑडिट सही रखें.",
    },
    whyItMatters: {
      en: "Clean accounts reduce disputes, support recovery action, and build member trust.",
      mr: "स्वच्छ हिशेब वाद कमी करतात, वसुलीस मदत करतात आणि सभासदांचा विश्वास वाढवतात.",
      hi: "साफ अकाउंट्स विवाद कम करते हैं, रिकवरी में मदद करते हैं और सदस्यों का भरोसा बढ़ाते हैं.",
    },
    steps: {
      en: [
        "Maintain member ledgers and bill registers monthly.",
        "Keep vouchers and approvals for all expenses.",
        "Reconcile bank accounts regularly.",
        "Complete audit and present statements in the AGM.",
      ],
      mr: [
        "दर महिन्याला सभासद लेजर आणि बिल रजिस्टर ठेवा.",
        "प्रत्येक खर्चासाठी व्हाउचर आणि मंजुरी जतन करा.",
        "बँक खाते नियमित जुळवा.",
        "ऑडिट पूर्ण करून AGM मध्ये हिशेब मांडा.",
      ],
      hi: [
        "हर महीने सदस्य लेजर और बिल रजिस्टर बनाए रखें.",
        "हर खर्च के लिए वाउचर और मंजूरी रखें.",
        "बैंक अकाउंट नियमित मिलाएं.",
        "ऑडिट पूरा करके AGM में स्टेटमेंट रखें.",
      ],
    },
    documents: {
      en: ["Bank statements", "Cash book", "Member ledger", "Expense vouchers", "Audit report"],
      mr: ["बँक स्टेटमेंट", "कॅश बुक", "सभासद लेजर", "खर्च व्हाउचर", "ऑडिट अहवाल"],
      hi: ["बैंक स्टेटमेंट", "कैश बुक", "सदस्य लेजर", "खर्च वाउचर", "ऑडिट रिपोर्ट"],
    },
    expertTypes: {
      en: ["Society auditor", "Accountant", "Chartered accountant"],
      mr: ["सोसायटी ऑडिटर", "अकाउंटंट", "चार्टर्ड अकाउंटंट"],
      hi: ["सोसायटी ऑडिटर", "अकाउंटेंट", "चार्टर्ड अकाउंटेंट"],
    },
  },
  {
    slug: "defaulter-recovery",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "mcs-act-1960",
        sections: ["Recovery of society dues provisions", "Dispute/recovery framework"],
        relevance: {
          en: "Statutory framework for recovery of dues and escalation where settlement fails.",
          mr: "थकबाकी वसुली आणि समेट न झाल्यास पुढील प्रक्रियेचा कायदेशीर आराखडा.",
          hi: "बकाया रिकवरी और समझौता न होने पर आगे की प्रक्रिया का वैधानिक ढांचा.",
        },
      },
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Society charges and member obligations"],
        relevance: {
          en: "Model bye-law context for member charges, payment obligations, and records.",
          mr: "सभासद शुल्क, पेमेंट जबाबदारी आणि नोंदींसाठी मॉडेल बायलॉज संदर्भ.",
          hi: "सदस्य शुल्क, भुगतान जिम्मेदारी और रिकॉर्ड के लिए मॉडल बायलॉज संदर्भ.",
        },
      },
    ]),
    title: {
      en: "Defaulter recovery",
      mr: "थकबाकी वसुली",
      hi: "डिफॉल्टर रिकवरी",
    },
    summary: {
      en: "Recover unpaid maintenance through records, notices, committee approvals, and legally valid recovery steps.",
      mr: "नोंदी, नोटिस, समिती मंजुरी आणि कायदेशीर प्रक्रियेद्वारे थकबाकी वसूल करा.",
      hi: "रिकॉर्ड, नोटिस, कमेटी मंजूरी और कानूनी प्रक्रिया से बकाया वसूल करें.",
    },
    whyItMatters: {
      en: "Unpaid dues affect repairs, staff salaries, services, and fairness for paying members.",
      mr: "थकबाकीमुळे दुरुस्ती, कर्मचारी पगार, सेवा आणि नियमित पैसे भरणाऱ्या सभासदांवर परिणाम होतो.",
      hi: "बकाया से मरम्मत, स्टाफ वेतन, सेवाएं और भुगतान करने वाले सदस्यों पर असर पड़ता है.",
    },
    steps: {
      en: [
        "Confirm ledger accuracy before labeling a member as defaulter.",
        "Send reminders and formal notices with amount breakup.",
        "Record committee approvals and communication.",
        "Use statutory recovery routes where settlement fails.",
      ],
      mr: [
        "सभासदाला थकबाकीदार म्हणण्यापूर्वी लेजर अचूक आहे का तपासा.",
        "रक्कम तपशीलासह स्मरणपत्रे आणि औपचारिक नोटिस पाठवा.",
        "समिती मंजुरी आणि पत्रव्यवहार नोंदवा.",
        "समेट न झाल्यास कायदेशीर वसुली मार्ग वापरा.",
      ],
      hi: [
        "सदस्य को डिफॉल्टर कहने से पहले लेजर सही है या नहीं जांचें.",
        "रकम के ब्रेकअप के साथ रिमाइंडर और नोटिस भेजें.",
        "कमेटी मंजूरी और कम्युनिकेशन रिकॉर्ड करें.",
        "समझौता न हो तो वैधानिक रिकवरी प्रक्रिया अपनाएं.",
      ],
    },
    documents: {
      en: ["Member ledger", "Bill copies", "Notice copies", "Committee minutes", "Payment history"],
      mr: ["सभासद लेजर", "बिल प्रती", "नोटिस प्रती", "समिती मिनिट्स", "पेमेंट इतिहास"],
      hi: ["सदस्य लेजर", "बिल कॉपी", "नोटिस कॉपी", "कमेटी मिनट्स", "पेमेंट हिस्ट्री"],
    },
    expertTypes: {
      en: ["Recovery officer", "Society lawyer", "Accountant"],
      mr: ["वसुली अधिकारी", "सोसायटी वकील", "अकाउंटंट"],
      hi: ["रिकवरी अधिकारी", "सोसायटी वकील", "अकाउंटेंट"],
    },
  },
  {
    slug: "nomination-transfer",
    ...sourceBacked("officially_sourced", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Bye-law 31", "Bye-law 37"],
        relevance: {
          en: "Model bye-law references for nomination and transfer of shares/interest.",
          mr: "नामनिर्देशन आणि शेअर्स/हितसंबंध हस्तांतरणासाठी मॉडेल बायलॉज संदर्भ.",
          hi: "नॉमिनेशन और शेयर/हित ट्रांसफर के लिए मॉडल बायलॉज संदर्भ.",
        },
      },
      {
        sourceId: "society-specific-bylaws",
        sections: ["Registered amendments", "Succession documents"],
        relevance: {
          en: "Final transfer handling can depend on society records, succession documents, and legal review.",
          mr: "अंतिम हस्तांतरण सोसायटी नोंदी, वारसा कागदपत्रे आणि कायदेशीर तपासणीवर अवलंबून असू शकते.",
          hi: "अंतिम ट्रांसफर सोसायटी रिकॉर्ड, उत्तराधिकार दस्तावेज और कानूनी समीक्षा पर निर्भर हो सकता है.",
        },
      },
    ]),
    title: {
      en: "Nomination, will, gift deed, and transfer",
      mr: "नामनिर्देशन, वसीयत, गिफ्ट डीड आणि हस्तांतरण",
      hi: "नॉमिनेशन, विल, गिफ्ट डीड और ट्रांसफर",
    },
    summary: {
      en: "Understand how membership records, nomination, inheritance, gifts, and ownership transfer should be handled.",
      mr: "सभासद नोंदी, नामनिर्देशन, वारसा, गिफ्ट आणि मालकी हस्तांतरण कसे हाताळावे ते समजून घ्या.",
      hi: "सदस्य रिकॉर्ड, नॉमिनेशन, उत्तराधिकार, गिफ्ट और स्वामित्व ट्रांसफर कैसे संभालें, यह समझें.",
    },
    whyItMatters: {
      en: "Incorrect transfer handling creates family disputes, society liability, and future sale issues.",
      mr: "चुकीचे हस्तांतरण कौटुंबिक वाद, सोसायटीची जबाबदारी आणि भविष्यातील विक्री अडचणी निर्माण करू शकते.",
      hi: "गलत ट्रांसफर से परिवार विवाद, सोसायटी की जिम्मेदारी और भविष्य की बिक्री में समस्या हो सकती है.",
    },
    steps: {
      en: [
        "Check current share certificate and nomination records.",
        "Collect death, succession, gift, or sale documents as applicable.",
        "Take legal advice where ownership is disputed.",
        "Update society records only after proper committee review.",
      ],
      mr: [
        "सध्याचे शेअर सर्टिफिकेट आणि नामनिर्देशन नोंदी तपासा.",
        "लागू असल्यास मृत्यू, वारसा, गिफ्ट किंवा विक्री कागदपत्रे घ्या.",
        "मालकीवर वाद असल्यास कायदेशीर सल्ला घ्या.",
        "समिती तपासणीनंतरच सोसायटी नोंदी अद्ययावत करा.",
      ],
      hi: [
        "मौजूदा शेयर सर्टिफिकेट और नॉमिनेशन रिकॉर्ड जांचें.",
        "जरूरत के अनुसार मृत्यु, उत्तराधिकार, गिफ्ट या बिक्री दस्तावेज लें.",
        "स्वामित्व विवाद हो तो कानूनी सलाह लें.",
        "कमेटी समीक्षा के बाद ही सोसायटी रिकॉर्ड अपडेट करें.",
      ],
    },
    documents: {
      en: ["Nomination form", "Share certificate", "Death certificate", "Will or gift deed", "Transfer forms"],
      mr: ["नामनिर्देशन फॉर्म", "शेअर सर्टिफिकेट", "मृत्यू प्रमाणपत्र", "वसीयत किंवा गिफ्ट डीड", "हस्तांतरण फॉर्म"],
      hi: ["नॉमिनेशन फॉर्म", "शेयर सर्टिफिकेट", "डेथ सर्टिफिकेट", "विल या गिफ्ट डीड", "ट्रांसफर फॉर्म"],
    },
    expertTypes: {
      en: ["Property lawyer", "Society secretary consultant", "Document registration expert"],
      mr: ["मालमत्ता वकील", "सोसायटी सचिव सल्लागार", "कागदपत्र नोंदणी तज्ञ"],
      hi: ["प्रॉपर्टी वकील", "सोसायटी सचिव कंसल्टेंट", "दस्तावेज रजिस्ट्रेशन विशेषज्ञ"],
    },
  },
  {
    slug: "structural-audit",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Repairs and maintenance provisions", "Bye-law 156", "Bye-law 157"],
        relevance: {
          en: "Model bye-law context for inspection, repairs, spending limits, and general body approval.",
          mr: "तपासणी, दुरुस्ती, खर्च मर्यादा आणि सर्वसाधारण सभेच्या मंजुरीसाठी मॉडेल बायलॉज संदर्भ.",
          hi: "निरीक्षण, मरम्मत, खर्च सीमा और जनरल बॉडी मंजूरी के लिए मॉडल बायलॉज संदर्भ.",
        },
      },
      {
        sourceId: "society-specific-bylaws",
        sections: ["Municipal requirements", "Engineer report", "Society repair resolutions"],
        relevance: {
          en: "Structural safety advice needs a qualified engineer and may depend on municipal requirements and society records.",
          mr: "स्ट्रक्चरल सुरक्षा सल्ल्यासाठी पात्र इंजिनिअर आवश्यक असून नगरपालिका आवश्यकता आणि सोसायटी नोंदी लागू होऊ शकतात.",
          hi: "स्ट्रक्चरल सुरक्षा सलाह के लिए योग्य इंजीनियर जरूरी है और नगरपालिका आवश्यकताएं तथा सोसायटी रिकॉर्ड लागू हो सकते हैं.",
        },
      },
    ]),
    title: {
      en: "Structural audit",
      mr: "स्ट्रक्चरल ऑडिट",
      hi: "स्ट्रक्चरल ऑडिट",
    },
    summary: {
      en: "Assess building safety, repair needs, and redevelopment readiness through a qualified structural engineer.",
      mr: "पात्र स्ट्रक्चरल इंजिनिअरकडून इमारतीची सुरक्षितता, दुरुस्ती आणि पुनर्विकास तयारी तपासा.",
      hi: "योग्य स्ट्रक्चरल इंजीनियर से बिल्डिंग सुरक्षा, मरम्मत और रिडेवलपमेंट तैयारी जांचें.",
    },
    whyItMatters: {
      en: "Structural issues can become life-safety risks and major financial liabilities.",
      mr: "स्ट्रक्चरल समस्या जीवितास धोका आणि मोठी आर्थिक जबाबदारी बनू शकतात.",
      hi: "स्ट्रक्चरल समस्याएं जीवन सुरक्षा और बड़ी आर्थिक जिम्मेदारी का कारण बन सकती हैं.",
    },
    steps: {
      en: [
        "Appoint a qualified structural engineer.",
        "Inspect visible distress, leakage, corrosion, and load-bearing areas.",
        "Classify repairs by urgency and estimated cost.",
        "Use the report for repairs, notices, or redevelopment discussions.",
      ],
      mr: [
        "पात्र स्ट्रक्चरल इंजिनिअर नियुक्त करा.",
        "तडे, गळती, गंज आणि लोड-बेअरिंग भाग तपासा.",
        "दुरुस्तीची तातडी आणि खर्चानुसार वर्गवारी करा.",
        "अहवाल दुरुस्ती, नोटिस किंवा पुनर्विकास चर्चेसाठी वापरा.",
      ],
      hi: [
        "योग्य स्ट्रक्चरल इंजीनियर नियुक्त करें.",
        "दरार, लीकेज, जंग और लोड-बेयरिंग हिस्सों की जांच करें.",
        "मरम्मत को तात्कालिकता और खर्च के अनुसार वर्गीकृत करें.",
        "रिपोर्ट को मरम्मत, नोटिस या रिडेवलपमेंट चर्चा में उपयोग करें.",
      ],
    },
    documents: {
      en: ["Building plans", "Past repair records", "Leakage complaints", "Photographs", "Structural audit report"],
      mr: ["इमारत नकाशे", "मागील दुरुस्ती नोंदी", "गळती तक्रारी", "फोटो", "स्ट्रक्चरल ऑडिट अहवाल"],
      hi: ["बिल्डिंग प्लान", "पुराने मरम्मत रिकॉर्ड", "लीकेज शिकायतें", "फोटो", "स्ट्रक्चरल ऑडिट रिपोर्ट"],
    },
    expertTypes: {
      en: ["Structural engineer", "Architect", "PMC"],
      mr: ["स्ट्रक्चरल इंजिनिअर", "आर्किटेक्ट", "PMC"],
      hi: ["स्ट्रक्चरल इंजीनियर", "आर्किटेक्ट", "PMC"],
    },
  },
];

export const faqs: Faq[] = [
  {
    topicSlug: "deemed-conveyance",
    question: {
      en: "Can a society apply for deemed conveyance without builder cooperation?",
      mr: "बिल्डर सहकार्य करत नसल्यास सोसायटी डीम्ड कन्व्हेअन्स करू शकते का?",
      hi: "बिल्डर सहयोग न करे तो क्या सोसायटी डीम्ड कन्वेयंस कर सकती है?",
    },
    answer: {
      en: "Yes, Maharashtra provides a deemed conveyance route where the society can apply through the competent authority with required documents and notices.",
      mr: "होय, महाराष्ट्रात सक्षम प्राधिकरणाकडे आवश्यक कागदपत्रे आणि नोटिससह अर्ज करण्याची डीम्ड कन्व्हेअन्स प्रक्रिया आहे.",
      hi: "हां, महाराष्ट्र में सक्षम प्राधिकरण के पास जरूरी दस्तावेज और नोटिस के साथ आवेदन करने की डीम्ड कन्वेयंस प्रक्रिया है.",
    },
  },
  {
    topicSlug: "redevelopment",
    question: {
      en: "Should a society appoint a PMC before selecting a developer?",
      mr: "विकासक निवडण्यापूर्वी PMC नियुक्त करावा का?",
      hi: "डेवलपर चुनने से पहले क्या PMC नियुक्त करना चाहिए?",
    },
    answer: {
      en: "Usually yes. A PMC helps with feasibility, tender comparison, technical review, and member communication.",
      mr: "बहुतेक वेळा होय. PMC व्यवहार्यता, टेंडर तुलना, तांत्रिक तपासणी आणि सभासद संवादात मदत करतो.",
      hi: "आमतौर पर हां. PMC फिजिबिलिटी, टेंडर तुलना, तकनीकी समीक्षा और सदस्य संवाद में मदद करता है.",
    },
  },
  {
    topicSlug: "accounts-audit",
    question: {
      en: "Is annual audit compulsory for a cooperative housing society?",
      mr: "सहकारी गृहनिर्माण संस्थेसाठी वार्षिक ऑडिट बंधनकारक आहे का?",
      hi: "क्या सहकारी हाउसिंग सोसायटी के लिए वार्षिक ऑडिट अनिवार्य है?",
    },
    answer: {
      en: "Yes, societies should maintain accounts and complete annual audit as required under applicable cooperative society rules.",
      mr: "होय, लागू सहकारी संस्था नियमांनुसार हिशेब ठेवणे आणि वार्षिक ऑडिट करणे आवश्यक आहे.",
      hi: "हां, लागू सहकारी सोसायटी नियमों के अनुसार अकाउंट्स रखना और वार्षिक ऑडिट करना जरूरी है.",
    },
  },
  {
    topicSlug: "defaulter-recovery",
    question: {
      en: "Can the society stop essential services for a defaulter?",
      mr: "थकबाकीदारासाठी सोसायटी आवश्यक सेवा बंद करू शकते का?",
      hi: "क्या सोसायटी डिफॉल्टर की जरूरी सेवाएं बंद कर सकती है?",
    },
    answer: {
      en: "Societies should be cautious and follow legal recovery procedures instead of taking steps that may be treated as harassment or illegal disconnection.",
      mr: "सोसायटीने छळ किंवा बेकायदेशीर सेवा बंद म्हणून समजल्या जाणाऱ्या कृतीऐवजी कायदेशीर वसुली प्रक्रिया पाळावी.",
      hi: "सोसायटी को उत्पीड़न या अवैध डिस्कनेक्शन माने जाने वाले कदमों की जगह कानूनी रिकवरी प्रक्रिया अपनानी चाहिए.",
    },
  },
  {
    topicSlug: "nomination-transfer",
    question: {
      en: "Does nomination make the nominee the final owner?",
      mr: "नामनिर्देशनामुळे नामनिर्देशित व्यक्ती अंतिम मालक होते का?",
      hi: "क्या नॉमिनेशन से नॉमिनी अंतिम मालिक बन जाता है?",
    },
    answer: {
      en: "Nomination helps the society transfer records, but final ownership can still depend on succession, will, and property law.",
      mr: "नामनिर्देशन सोसायटी नोंदी हस्तांतरित करण्यास मदत करते, पण अंतिम मालकी वारसा, वसीयत आणि मालमत्ता कायद्यावर अवलंबून असू शकते.",
      hi: "नॉमिनेशन सोसायटी रिकॉर्ड ट्रांसफर में मदद करता है, लेकिन अंतिम स्वामित्व उत्तराधिकार, विल और प्रॉपर्टी कानून पर निर्भर हो सकता है.",
    },
  },
  {
    topicSlug: "structural-audit",
    question: {
      en: "Who should conduct a structural audit?",
      mr: "स्ट्रक्चरल ऑडिट कोणी करावे?",
      hi: "स्ट्रक्चरल ऑडिट कौन करे?",
    },
    answer: {
      en: "A qualified structural engineer should inspect the building and issue a written report with repair recommendations.",
      mr: "पात्र स्ट्रक्चरल इंजिनिअरने इमारत तपासून दुरुस्ती शिफारशींसह लेखी अहवाल द्यावा.",
      hi: "योग्य स्ट्रक्चरल इंजीनियर को बिल्डिंग जांचकर मरम्मत सुझावों के साथ लिखित रिपोर्ट देनी चाहिए.",
    },
  },
];

export const serviceAreas = [
  "Mumbai",
  "Thane",
  "Kalyan-Dombivli",
  "Navi Mumbai",
  "Pune",
  "Maharashtra",
];

export const sectionGuide = {
  title: {
    en: "Choose where to start",
    mr: "कुठून सुरुवात करायची ते निवडा",
    hi: "कहां से शुरू करना है चुनें",
  },
  subtitle: {
    en: "Each section has a clear purpose. Pick the option that matches your current society need.",
    mr: "प्रत्येक विभागाचा उद्देश स्पष्ट आहे. तुमच्या सोसायटीच्या सध्याच्या गरजेनुसार पर्याय निवडा.",
    hi: "हर सेक्शन का उद्देश्य साफ है. अपनी सोसायटी की जरूरत के अनुसार विकल्प चुनें.",
  },
  items: [
    {
      id: "topics",
      href: "/topics",
      title: {
        en: "Learn about a topic",
        mr: "विषय समजून घ्या",
        hi: "विषय समझें",
      },
      summary: {
        en: "Use this when you want simple guidance on conveyance, redevelopment, audit, recovery, nomination, structural audit, and other society matters.",
        mr: "कन्व्हेअन्स, पुनर्विकास, ऑडिट, वसुली, नामनिर्देशन, स्ट्रक्चरल ऑडिट आणि इतर सोसायटी विषयांवर सोपे मार्गदर्शन हवे असल्यास.",
        hi: "कन्वेयंस, रिडेवलपमेंट, ऑडिट, रिकवरी, नॉमिनेशन, स्ट्रक्चरल ऑडिट और अन्य सोसायटी विषयों पर सरल जानकारी के लिए.",
      },
      bestFor: {
        en: "Best for owners, members, secretaries, and committee teams who want to understand the basics first.",
        mr: "मूलभूत माहिती आधी समजून घ्यायची असलेल्या मालक, सभासद, सचिव आणि समितीसाठी.",
        hi: "मूल बातें पहले समझना चाहने वाले मालिक, सदस्य, सचिव और कमेटी के लिए.",
      },
    },
    {
      id: "services",
      href: "/services",
      title: {
        en: "Find a service package",
        mr: "सेवा पॅकेज शोधा",
        hi: "सेवा पैकेज खोजें",
      },
      summary: {
        en: "Use this when your society needs practical help for deemed conveyance, redevelopment, accounts, audit, recovery, formation, or elections.",
        mr: "डीम्ड कन्व्हेअन्स, पुनर्विकास, हिशेब, ऑडिट, वसुली, नोंदणी किंवा निवडणुकीसाठी प्रत्यक्ष मदत हवी असल्यास.",
        hi: "डीम्ड कन्वेयंस, रिडेवलपमेंट, अकाउंट्स, ऑडिट, रिकवरी, फॉर्मेशन या चुनाव के लिए व्यावहारिक मदद चाहिए तो.",
      },
      bestFor: {
        en: "Best when you know the problem and want documents, steps, outcomes, and expert categories.",
        mr: "समस्या माहीत आहे आणि कागदपत्रे, पायऱ्या, परिणाम व तज्ञ प्रकार पाहायचे असल्यास.",
        hi: "जब समस्या पता हो और दस्तावेज, कदम, परिणाम और विशेषज्ञ श्रेणियां देखनी हों.",
      },
    },
    {
      id: "dashboard",
      href: "/dashboard",
      title: {
        en: "Manage society work",
        mr: "सोसायटीचे काम व्यवस्थापित करा",
        hi: "सोसायटी का काम मैनेज करें",
      },
      summary: {
        en: "Use this demo to see how notices, complaints, members, vendors, billing, audit items, documents, and meetings can be managed in one place.",
        mr: "नोटिस, तक्रारी, सभासद, विक्रेते, बिलिंग, ऑडिट आयटम, कागदपत्रे आणि सभा एकाच ठिकाणी कशा व्यवस्थापित होतात ते पाहा.",
        hi: "नोटिस, शिकायत, सदस्य, वेंडर, बिलिंग, ऑडिट आइटम, दस्तावेज और मीटिंग एक जगह कैसे मैनेज हो सकते हैं, यह देखें.",
      },
      bestFor: {
        en: "Best for committees that want one operational dashboard for day-to-day society tasks.",
        mr: "दैनंदिन सोसायटी कामांसाठी एक डॅशबोर्ड हवा असलेल्या समितीसाठी.",
        hi: "रोजमर्रा के सोसायटी कामों के लिए एक डैशबोर्ड चाहने वाली कमेटी के लिए.",
      },
    },
    {
      id: "faqs",
      href: "/faqs",
      title: {
        en: "Get quick answers",
        mr: "झटपट उत्तरे मिळवा",
        hi: "जल्दी जवाब पाएं",
      },
      summary: {
        en: "Use this when you have a common question and want a short, direct answer before reading a full guide.",
        mr: "सामान्य प्रश्नाचे पूर्ण मार्गदर्शक वाचण्यापूर्वी थोडक्यात उत्तर हवे असल्यास.",
        hi: "पूरी गाइड पढ़ने से पहले किसी सामान्य सवाल का छोटा और सीधा जवाब चाहिए तो.",
      },
      bestFor: {
        en: "Best for quick doubts during meetings, billing discussions, transfers, or repair issues.",
        mr: "सभा, बिलिंग चर्चा, हस्तांतरण किंवा दुरुस्तीच्या प्रश्नांतील झटपट शंकांसाठी.",
        hi: "मीटिंग, बिलिंग चर्चा, ट्रांसफर या मरम्मत मामलों की जल्दी शंकाओं के लिए.",
      },
    },
    {
      id: "expert-help",
      href: "/expert-help",
      title: {
        en: "Ask for expert help",
        mr: "तज्ञ मदत मागा",
        hi: "विशेषज्ञ सहायता लें",
      },
      summary: {
        en: "Use this when the issue may need a lawyer, auditor, engineer, architect, accountant, recovery officer, or redevelopment consultant.",
        mr: "प्रश्नासाठी वकील, ऑडिटर, इंजिनिअर, आर्किटेक्ट, अकाउंटंट, वसुली अधिकारी किंवा पुनर्विकास सल्लागार लागण्याची शक्यता असल्यास.",
        hi: "मामले में वकील, ऑडिटर, इंजीनियर, आर्किटेक्ट, अकाउंटेंट, रिकवरी अधिकारी या रिडेवलपमेंट कंसल्टेंट की जरूरत हो तो.",
      },
      bestFor: {
        en: "Best when the matter is urgent, technical, legal, financial, or needs professional review.",
        mr: "मुद्दा तातडीचा, तांत्रिक, कायदेशीर, आर्थिक किंवा तज्ञ पुनरावलोकनाचा असल्यास.",
        hi: "मामला जरूरी, तकनीकी, कानूनी, वित्तीय या विशेषज्ञ समीक्षा वाला हो तो.",
      },
    },
    {
      id: "platform",
      href: "/platform",
      title: {
        en: "Understand the full platform",
        mr: "संपूर्ण प्लॅटफॉर्म समजून घ्या",
        hi: "पूरा प्लेटफॉर्म समझें",
      },
      summary: {
        en: "Use this to see how Housing Doctor brings guidance, services, compliance, operations, and future role-based access together.",
        mr: "हाऊसिंग डॉक्टर मार्गदर्शन, सेवा, अनुपालन, ऑपरेशन्स आणि भविष्यातील भूमिकानिहाय प्रवेश कसे एकत्र आणतो ते पाहा.",
        hi: "हाउसिंग डॉक्टर गाइडेंस, सेवाएं, कंप्लायंस, ऑपरेशन्स और भविष्य के रोल-बेस्ड एक्सेस को कैसे साथ लाता है, यह देखें.",
      },
      bestFor: {
        en: "Best for society leaders who want to evaluate the complete product direction.",
        mr: "संपूर्ण उत्पादन दिशा समजून घ्यायची असलेल्या सोसायटी नेतृत्वासाठी.",
        hi: "पूरी प्रोडक्ट दिशा समझना चाहने वाले सोसायटी नेतृत्व के लिए.",
      },
    },
  ],
} satisfies {
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  items: SectionGuideItem[];
};
