/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module content/site
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Locale } from "@/lib/i18n";
import type { SectionGuideItem } from "./faqs";
export * from "./dictionary";
export * from "./topics";
export * from "./faqs";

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
        en: "Use this when you want simple guidance on conveyance, builder handover, society formation, statutory registers, redevelopment, audit, recovery, nomination, structural audit, and other society matters. Guides explain the journey at a high level; experts handle filings and follow-through.",
        mr: "कन्व्हेअन्स, बिल्डर हस्तांतर, सोसायटी नोंदणी, कायदेशीर नोंदी, पुनर्विकास, ऑडिट, वसुली, नामनिर्देशन, स्ट्रक्चरल ऑडिट आणि इतर सोसायटी विषयांवर सोपे मार्गदर्शन हवे असल्यास. मार्गदर्शक प्रक्रिया सांगतात; दाखल व पुढची अंमलबजावणी तज्ञ करतात.",
        hi: "कन्वेयंस, बिल्डर हैंडओवर, सोसायटी गठन, वैधानिक रजिस्टर, रिडेवलपमेंट, ऑडिट, रिकवरी, नॉमिनेशन, स्ट्रक्चरल ऑडिट और अन्य सोसायटी विषयों पर सरल जानकारी के लिए. गाइड यात्रा समझाते हैं; दाखिल और आगे का काम विशेषज्ञ करते हैं.",
      },
      bestFor: {
        en: "Best for owners, members, secretaries, and committee teams who want to understand basics first, then connect with a professional when work must get done.",
        mr: "मूलभूत माहिती आधी समजून घ्यायची आणि नंतर कामासाठी तज्ञाशी जोडायचे असलेल्या मालक, सभासद, सचिव आणि समितीसाठी.",
        hi: "मूल बातें पहले समझना और फिर काम के लिए पेशेवर से जुड़ना चाहने वाले मालिक, सदस्य, सचिव और कमेटी के लिए.",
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

