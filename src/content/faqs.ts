/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module content/faqs
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Locale } from "@/lib/i18n";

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
  {
    topicSlug: "society-elections",
    question: {
      en: "What happens if a society does not hold elections on time?",
      mr: "सोसायटीने वेळेत निवडणुका न घेतल्यास काय होते?",
      hi: "अगर सोसायटी समय पर चुनाव नहीं कराती तो क्या होता है?",
    },
    answer: {
      en: "An overdue managing committee loses its authority to make binding decisions. The Registrar of Co-operative Societies can appoint an authorised officer (administrator) to manage the society, and members can file a complaint to enforce elections.",
      mr: "मुदत संपलेल्या व्यवस्थापन समितीला बंधनकारक निर्णय घेण्याचा अधिकार नसतो. सहकारी संस्थांचे निबंधक सोसायटी व्यवस्थापनासाठी अधिकृत अधिकारी (प्रशासक) नियुक्त करू शकतात, आणि सभासद निवडणुकीसाठी तक्रार दाखल करू शकतात.",
      hi: "अवधि समाप्त प्रबंध समिति के पास बाध्यकारी निर्णय लेने का अधिकार नहीं रहता. सहकारी समितियों के रजिस्ट्रार सोसायटी प्रबंधन के लिए एक अधिकृत अधिकारी (प्रशासक) नियुक्त कर सकते हैं, और सदस्य चुनाव के लिए शिकायत दर्ज कर सकते हैं.",
    },
  },
  {
    topicSlug: "builder-handover-rera",
    question: {
      en: "Should we sign a builder handover before an independent technical audit?",
      mr: "स्वतंत्र तांत्रिक ऑडिटपूर्वी बिल्डर हस्तांतर करावे का?",
      hi: "स्वतंत्र तकनीकी ऑडिट से पहले बिल्डर हैंडओवर पर हस्ताक्षर करना चाहिए?",
    },
    answer: {
      en: "Most committees wait for an engineer or architect review of structure, services, and inventory before full and final closure, so issues stay mapped to promoter defect-liability discussions with your lawyer.",
      mr: "बहुतेक समित्या स्ट्रक्चर, सेवा व यादीच्या अहवालानंतर अंतिम समाप्ती करतात जेणेकरून दोष जबाबदारीबाबत वकिलांच्या चर्चेत मुद्दे स्पष्ट राहतील.",
      hi: "ज्यादातर समितियां संरचना, सेवाओं और सूची की समीक्षा के बाद अंतिम रूप से बंद करती हैं ताकि दोष देयता पर वकील के साथ बिंदु साफ रहें।",
    },
  },
  {
    topicSlug: "chs-formation-maharashtra",
    question: {
      en: "What is the role of the chief promoter in CHS registration?",
      mr: "CHS नोंदणीत मुख्य प्रमोटरची भूमिका काय?",
      hi: "CHS पंजीकरण में मुख्य प्रमोटर की भूमिका क्या है?",
    },
    answer: {
      en: "The chief promoter leads name reservation, opens the proposed society bank account, assembles Form A and attachments, and corresponds with the Registrar until the certificate is issued.",
      mr: "मुख्य प्रमोटर नाव आरक्षण, प्रस्तावित बँक खाते, फॉर्म A व जोडपत्रे घेऊन निबंधकाशी पत्रव्यवहार करतो.",
      hi: "मुख्य प्रमोटर नाम आरक्षण, प्रस्तावित बैंक खाता, फॉर्म A और संलग्नक जोड़कर सर्टिफिकेट जारी होने तक रजिस्ट्रार से संपर्क रखता है।",
    },
  },
  {
    topicSlug: "statutory-registers-chs",
    question: {
      en: "Can the secretary update Form I without a managing committee resolution?",
      mr: "व्यवस्थापन समिती ठरावाशिवाय सचिव फॉर्म I अद्यतन करू शकतो का?",
      hi: "क्या सचिव मैनेजिंग कमेटी प्रस्ताव के बिना फॉर्म I अपडेट कर सकता है?",
    },
    answer: {
      en: "Registrations and transfers should follow documentary proof plus an MC resolution with number and date referenced in the register and share certificate endorsement — avoid informal notebook edits.",
      mr: "नोंदी व हस्तांतरांसाठी पुरावा व ठराव क्रमांक/तारीख नोंदी व शेअर पाठ टिपणीत नमूद करा — अनौपचारिक नोंदी टाळा.",
      hi: "प्रमाण और कमेटी प्रस्ताव की संख्या/तारीख रजिस्टर और शेयर प्रमाणपत्र पर दर्ज करें — अनौपचारिक नोट्स से बचें।",
    },
  },
];

