/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module content/dictionary
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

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
    dashboard: {
      suggestedNextEyebrow: string;
      suggestedNextTitlePrefix: string;
      suggestedNextCtaExpert: string;
      suggestedNextCtaTopic: string;
      signOut: string;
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
      howWeHelpEyebrow: string;
      howWeHelpTitle: string;
      howWeHelpBody: string;
      howWeHelpDisclaimer: string;
      cardExpertHint: string;
    };
    faqs: {
      title: string;
      subtitle: string;
    };
    expertHelp: {
      title: string;
      subtitle: string;
      note: string;
      valueProp: string;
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
      captchaRequired: string;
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
    dashboard: {
      suggestedNextEyebrow: "Suggested next step",
      suggestedNextTitlePrefix: "Speak with a",
      suggestedNextCtaExpert: "Request expert help",
      suggestedNextCtaTopic: "Read: {title}",
      signOut: "Sign out",
    },
    home: {
      eyebrow: "For Mumbai, suburbs, and Maharashtra housing societies",
      title: "Clear society guidance before you call a lawyer, auditor, or consultant.",
      subtitle:
        "Housing Doctor explains conveyance, redevelopment, audits, elections, recovery, nominations, and other cooperative housing society matters in simple language — then helps you reach the right professional when you're ready to act.",
      primaryCta: "Explore guidance",
      secondaryCta: "Ask for expert help",
      coverage: "Starting with Mumbai, Thane, Kalyan-Dombivli, Navi Mumbai, and Pune.",
      categoriesTitle: "Core society subjects",
      categoriesSubtitle:
        "Each guide gives vocabulary, documents, and a step outline. When you need filings, notices, hearings, or signed professional work, use Expert help and we'll route your society to the right specialist.",
      expertTitle: "Ready to move from reading to doing?",
      expertSubtitle:
        "Share your society name, city, and issue. We introduce you to lawyers, secretaries, auditors, engineers, architects, or redevelopment consultants who navigate Registrar offices and co-operative practice every week.",
    },
    topics: {
      title: "Housing society guidance",
      subtitle:
        "Plain-language orientation on Maharashtra cooperative housing topics. Read to understand the process — request expert help when you need filings, hearings, or someone to execute with you.",
      whyItMatters: "Why it matters",
      firstSteps: "First steps",
      documents: "Useful documents",
      experts: "Experts who can help",
      howWeHelpEyebrow: "How Housing Doctor helps",
      howWeHelpTitle: "Use this page to learn — use experts to get it done",
      howWeHelpBody:
        "These guides explain what the process usually looks like, which documents tend to appear, and how steps connect. That helps your committee ask better questions and avoid surprises. It is not a substitute for advice tailored to your society: Registrar practice, notices, forms, and disputes still need qualified professionals. Housing Doctor shortens the journey—once you understand the map, we can connect you with lawyers, co-operative secretaries, auditors, structural or fire consultants, election specialists, redevelopment teams, and other experts who handle this work end to end.",
      howWeHelpDisclaimer:
        "Confirm dates, fees, and prescribed forms for your district with the professional handling your file.",
      cardExpertHint: "Basics on the page • Experts when you're ready to file or decide",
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
      valueProp:
        "If you started with a topic guide, you've seen the outline. The next step is someone who knows how your district actually works—timelines, filings, and authority practice. Submit this form or message us and we'll route your society to the right specialist.",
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
      captchaRequired: "Please complete the security check before submitting.",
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
    dashboard: {
      suggestedNextEyebrow: "सुचवलेली पुढची पायरी",
      suggestedNextTitlePrefix: "यांच्याशी बोला:",
      suggestedNextCtaExpert: "तज्ञ मदतीची विनंती",
      suggestedNextCtaTopic: "वाचा: {title}",
      signOut: "साइन आउट",
    },
    home: {
      eyebrow: "मुंबई, उपनगरे आणि महाराष्ट्रातील गृहनिर्माण संस्थांसाठी",
      title: "वकील, ऑडिटर किंवा सल्लागाराकडे जाण्यापूर्वी स्पष्ट मार्गदर्शन.",
      subtitle:
        "हाऊसिंग डॉक्टर कन्व्हेअन्स, पुनर्विकास, ऑडिट, निवडणूक, थकबाकी वसुली, नामनिर्देशन आणि इतर सहकारी गृहनिर्माण विषय सोप्या भाषेत समजावतो — नंतर कृतीसाठी योग्य तज्ञापर्यंत पोहोचण्यात मदत करतो.",
      primaryCta: "मार्गदर्शन पाहा",
      secondaryCta: "तज्ञ मदत मागा",
      coverage: "सुरुवात मुंबई, ठाणे, कल्याण-डोंबिवली, नवी मुंबई आणि पुणे येथून.",
      categoriesTitle: "मुख्य सोसायटी विषय",
      categoriesSubtitle:
        "प्रत्येक मार्गदर्शिकेत शब्दसंग्रह, कागदपत्रे आणि पायऱ्यांची रूपरेषा. दाखले, नोटिस, सुनावणी किंवा तज्ञ स्वाक्षरी हवी असल्यास तज्ञ मदत वापरा; आम्ही योग्य विशेषज्ञाकडे मार्ग दाखवू.",
      expertTitle: "वाचनापासून कृतीपर्यंत हवे आहे का?",
      expertSubtitle:
        "सोसायटीचे नाव, शहर आणि प्रश्न पाठवा. आम्ही वकील, सचिव, ऑडिटर, अभियंता, आर्किटेक्ट किंवा पुनर्विकास सल्लागारांशी जोडतो जे निबंधक कार्यालय व सहकारी प्रक्रिया नियमित हाताळतात.",
    },
    topics: {
      title: "गृहनिर्माण सोसायटी मार्गदर्शन",
      subtitle:
        "महाराष्ट्रातील सहकारी गृहनिर्माण विषयांवर सोपी ओळख. प्रक्रिया समजून घ्या — दाखले, सुनावण्या किंवा अंमलबजावणीसाठी तज्ञ मदतीची विनंती करा.",
      whyItMatters: "हे महत्त्वाचे का आहे",
      firstSteps: "पहिल्या पायऱ्या",
      documents: "उपयुक्त कागदपत्रे",
      experts: "मदत करू शकणारे तज्ञ",
      howWeHelpEyebrow: "हाऊसिंग डॉक्टर कसा मदत करतो",
      howWeHelpTitle: "येथे शिका — काम तज्ञांकडून पूर्ण करा",
      howWeHelpBody:
        "या मार्गदर्शिका सामान्यतः प्रक्रिया कशी असते, कोणती कागदपत्रे लागतात आणि पायऱ्या कशा जोडल्या जातात हे सांगतात. त्यामुळे समिती चांगली प्रश्न विचारू शकते. हे तुमच्या सोसायटीसाठी वैयक्तिक कायदेशीर सल्ल्याचे स्थान घेत नाही: निबंधकांची प्रथा, नोटिस, नमुने आणि वाद अजूनही तज्ञ हाताळतात. मानचित्र समजून घेतल्यावर हाऊसिंग डॉक्टर वकील, सहकारी सचिव, ऑडिटर, स्ट्रक्चर/फायर सल्लागार, निवडणूक सल्लागार, पुनर्विकास संघ आणि इतर तज्ञांशी संपर्क साधण्यास मदत करतो जे हे काम शेवटपर्यंत करतात.",
      howWeHelpDisclaimer:
        "तारखा, शुल्क व जिल्हानुसार नमुने तुमच्या फाइल हाताळणाऱ्या तज्ञाशी निश्चित करा.",
      cardExpertHint: "पृष्ठावर मूलभूत माहिती • दाखल/निर्णयासाठी तज्ञ",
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
      valueProp:
        "तुम्ही विषय मार्गदर्शक वाचला असेल तर रूपरेषा समजली. पुढचा पायरी कोण तुमच्या जिल्ह्यात कशा प्रथा आहेत—वेळ, दाखले, प्राधिकरण—हे ओळखणारा तज्ञ. फॉर्म सबमिट करा किंवा WhatsApp; आम्ही योग्य तज्ञाकडे मार्ग दाखवू.",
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
      captchaRequired: "कृपया सबमिट करण्यापूर्वी सुरक्षा तपास पूर्ण करा.",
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
    dashboard: {
      suggestedNextEyebrow: "सुझाया अगला कदम",
      suggestedNextTitlePrefix: "इनसे बात करें:",
      suggestedNextCtaExpert: "विशेषज्ञ सहायता का अनुरोध",
      suggestedNextCtaTopic: "पढ़ें: {title}",
      signOut: "साइन आउट",
    },
    home: {
      eyebrow: "मुंबई, उपनगरों और महाराष्ट्र की हाउसिंग सोसायटियों के लिए",
      title: "वकील, ऑडिटर या सलाहकार से बात करने से पहले स्पष्ट मार्गदर्शन.",
      subtitle:
        "हाउसिंग डॉक्टर कन्वेयंस, रिडेवलपमेंट, ऑडिट, चुनाव, बकाया वसूली, नॉमिनेशन और अन्य सहकारी हाउसिंग विषय सरल भाषा में समझाता है — फिर जब आप कार्रवाई के लिए तैयार हों तो सही पेशेवर तक पहुँचने में मदद करता है.",
      primaryCta: "गाइड देखें",
      secondaryCta: "विशेषज्ञ सहायता लें",
      coverage: "शुरुआत मुंबई, ठाणे, कल्याण-डोंबिवली, नवी मुंबई और पुणे से.",
      categoriesTitle: "मुख्य सोसायटी विषय",
      categoriesSubtitle:
        "हर गाइड में शब्दावली, दस्तावेज़ और कदमों की रूपरेखा। जब दाखिल, नोटिस, सुनवाई या हस्ताक्षरित पेशेवर काम चाहिए, विशेषज्ञ सहायता लें — हम सही विशेषज्ञ तक मार्ग दिखाएंगे.",
      expertTitle: "पढ़ने से करने तक तैयार हैं?",
      expertSubtitle:
        "सोसायटी का नाम, शहर और मुद्दा भेजें। हम वकील, सचिव, ऑडिटर, इंजीनियर, आर्किटेक्ट या रिडेवलपमेंट सलाहकार से जोड़ते हैं जो रजिस्ट्रार कार्यालय और सहकारी प्रक्रिया रोज़ाना संभालते हैं.",
    },
    topics: {
      title: "हाउसिंग सोसायटी गाइडेंस",
      subtitle:
        "महाराष्ट्र की सहकारी हाउसिंग सोसायटी विषयों पर सरल परिचय। प्रक्रिया समझें — दाखिल, सुनवाई या अंमलबजावनी के लिए विशेषज्ञ सहायता माँगें।",
      whyItMatters: "यह क्यों जरूरी है",
      firstSteps: "पहले कदम",
      documents: "उपयोगी दस्तावेज",
      experts: "मदद करने वाले विशेषज्ञ",
      howWeHelpEyebrow: "हाउसिंग डॉक्टर कैसे मदद करता है",
      howWeHelpTitle: "यहाँ सीखें — काम विशेषज्ञों से कराएँ",
      howWeHelpBody:
        "ये गाइड बताते हैं कि प्रक्रिया सामान्यतः कैसी होती है, कौन से दस्तावेज़ आते हैं और कदम कैसे जुड़ते हैं। इससे कमेटी बेहतर सवाल पूछती है। यह आपकी सोसायटी के लिए व्यक्तिगत कानूनी सलाह नहीं है: रजिस्ट्रार की प्रथा, नोटिस, प्रपत्र और विवाद अभी भी योग्य विशेषज्ञों के पास जाते हैं। नक्शा समझने के बाद हाउसिंग डॉक्टर वकील, सहकारी सचिव, ऑडिटर, संरचना/अग्नि सलाहकार, चुनाव सलाहकार, रिडेवलपमेंट टीम और अन्य विशेषज्ञों से जोड़ता है जो यह काम अंत तक करते हैं।",
      howWeHelpDisclaimer:
        "तारीख, शुल्क और जिले के निर्धारित प्रपत्र अपनी फाइल देखने वाले विशेषज्ञ से पुष्टि करें।",
      cardExpertHint: "पृष्ठ पर मूल जानकारी • दाखिल/निर्णय हेतु विशेषज्ञ",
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
      valueProp:
        "अगर आपने विषय गाइड पढ़ा है तो रूपरेखा मिल गई। अगला कदम वह व्यक्ति है जो जानता है कि आपके जिले में वास्तव में क्या होता है—समयसारणी, दाखिल, प्राधिकरण। फॉर्म भेजें या WhatsApp करें; हम सही विशेषज्ञ तक पहुँचाएँगे.",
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
      captchaRequired: "कृपया सबमिट करने से पहले सुरक्षा जाँच पूरी करें.",
    },
    whatsapp: {
      cta: "WhatsApp पर बात करें",
    },
  },
};
