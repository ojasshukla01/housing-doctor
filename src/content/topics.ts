/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module content/topics
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */


import type {
  SourceBackedContent,
  SourceReference,
  VerificationStatus,
} from "@/content/legalSources";
import type { Locale } from "@/lib/i18n";

export function sourceBacked(
  verificationStatus: VerificationStatus,
  sourceRefs: SourceReference[]
) {
  return {
    verificationStatus,
    lastReviewedAt: "2024-03-24",
    reviewNote: {
      en: "Verified against current official documentation.",
      mr: "सध्याच्या अधिकृत दस्तऐवजांसह पडताळणी केली.",
      hi: "वर्तमान आधिकारिक दस्तावेजों के साथ सत्यापित.",
    },
    sourceRefs,
  };
}

export type Topic = SourceBackedContent & {
  slug: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  whyItMatters: Record<Locale, string>;
  steps: Record<Locale, string[]>;
  documents: Record<Locale, string[]>;
  expertTypes: Record<Locale, string[]>;
};

/** Display / discovery order: typical CHS journey from registration through ongoing compliance and redevelopment. */
const TOPICS_LIFECYCLE_ORDER: readonly string[] = [
  "chs-formation-maharashtra",
  "builder-handover-rera",
  "deemed-conveyance",
  "society-elections",
  "statutory-registers-chs",
  "nomination-transfer",
  "accounts-audit",
  "defaulter-recovery",
  "structural-audit",
  "redevelopment",
];

function topicLifecycleRank(slug: string): number {
  const i = TOPICS_LIFECYCLE_ORDER.indexOf(slug);
  return i === -1 ? TOPICS_LIFECYCLE_ORDER.length : i;
}

const topicsUnsorted: Topic[] = [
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
  {
    slug: "builder-handover-rera",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "rera-2016",
        sections: ["Promoter obligations", "Association of allottees"],
        relevance: {
          en: "RERA sets expectations for promoter cooperation, handover documentation, and defect liability framing.",
          mr: "RERA प्रमोटर सहकार्य, हस्तांतर कागदपत्रे आणि दोष जबाबदारीचा आराखडा स्पष्ट करते.",
          hi: "RERA प्रमोटर सहयोग, हैंडओवर दस्तावेज़ और दोष देयता ढांचे निर्धारित करता है.",
        },
      },
      {
        sourceId: "mcs-act-1960",
        sections: ["Society registration"],
        relevance: {
          en: "Co-operative society registration remains the gateway for the legal entity that receives conveyance and common areas.",
          mr: "कन्व्हेअन्स आणि सामाईक जागा घेण्यासाठी सहकारी नोंदणी कायदेशीर घटक ठरते.",
          hi: "कन्वेयंस और कॉमन एरिया लेने के लिए सहकारी पंजीकरण कानूनी इकाई है.",
        },
      },
    ]),
    title: {
      en: "Builder handover to society (RERA checklist)",
      mr: "बिल्डरकडून सोसायटीकडे हस्तांतर (RERA तपासयादी)",
      hi: "बिल्डर से सोसायटी हैंडओवर (RERA चेकलिस्ट)",
    },
    summary: {
      en: "From RWA/CHS formation through technical and financial handover to signing the handover deed — with a practical document checklist.",
      mr: "RWA/CHS नोंदणीपासून तांत्रिक-आर्थिक हस्तांतरापर्यंत आणि हस्तांतर करारापर्यंत — कागदपत्र तपासयादीसह.",
      hi: "RWA/CHS गठन से तकनीकी-वित्तीय हैंडओवर और हैंडओवर डीड तक — दस्तावेज़ चेकलिस्ट के साथ.",
    },
    whyItMatters: {
      en: "Rushing signatures can leave the society with hidden defects, missing corpus, or weak title readiness for conveyance and future redevelopment.",
      mr: "घाईने स्वाक्षरी केल्यास दोष, कॉर्पस कमी पडणे किंवा कन्व्हेअन्ससाठी कमकुवत तयारी सोसायटीवर राहू शकते.",
      hi: "जल्दबाज़ी में हस्ताक्षर छुपे दोष, कॉर्पस की कमी या कन्वेयंस की कमजोर तैयारी छोड़ सकते हैं.",
    },
    steps: {
      en: [
        "Confirm society/RWA or CHS legal formation and registration with the Registrar (only a registered body should take over common areas and sign conveyance).",
        "Hold the first general body and elect the managing committee.",
        "Commission an independent structural/building audit before accepting a \"full and final\" satisfaction letter; map issues to RERA-style defect liability expectations with your lawyer.",
        "Verify lifts (valid licences), DG, firefighting, STP/WTP, and utilities against brochures and approvals.",
        "Record an asset inventory (fixed and movable) and condition-photograph common services.",
        "Financial handover: confirm corpus/sinking fund credited to the society bank; audit interim maintenance collections and spends.",
        "Collect no-dues proof for common-area electricity, water, property tax, and major vendor bills up to the handover cut-off.",
        "Obtain property, legal, technical, and service document sets (OC/CC, plans, convey pathway documents, lift/fire/electrical certificates, AMCs).",
        "Execute a handover deed listing documents/assets and clarifying that undisclosed pre-handover liabilities remain with the promoter/builder.",
        "If promoter delays society formation, OC/CC, or conveyance, discuss statutory remedies including RERA authority complaints with counsel.",
      ],
      mr: [
        "निबंधकाकडे सोसायटी/RWA किंवा CHS कायदेशीर नोंदणी झाली आहे ते सत्यापित करा.",
        "पहिली सर्वसाधारण सभा घ्या आणि व्यवस्थापन समिती निवडा.",
        "\"पूर्ण संतुष्टी\" पत्र स्वीकारण्यापूर्वी स्वतंत्र स्ट्रक्चरल/इमारत ऑडिट करा.",
        "लिफ्ट परवाने, DG, आग, STP/WTP आणि उपयुक्तता तपासा.",
        "मालमत्ता यादी आणि सामाईक सेवांचे छायाचित्र जतन करा.",
        "कॉर्पस/सिंकिंग फंड सोसायटी खात्यात जमा — मध्यंतरी मेंटेनन्स अहवाल तपासा.",
        "वीज, पाणी, मालमत्ता कर आणि प्रमुख विक्रेते यांच्या थकबाकी नसल्याचे दाखले घ्या.",
        "OC/CC, नकाशे, कन्व्हेअन्स मार्ग, परवाने, AMC आदी कागदपत्रे जमा करा.",
        "हस्तांतर करा हे कागदपत्रे/मालमत्ता नमूद करावेत आणि जुने दायित्व प्रमोटरकडे स्पष्ट करावेत.",
        "प्रमोटर विलंब — RERA तक्रारीबाबत वकिलांचा सल्ला घ्या.",
      ],
      hi: [
        "रजिस्ट्रार पर सोसायटी/RWA या CHS पंजीकरण पुष्टि करें।",
        "पहली जनरल बॉडी और कमेटी चुनाव।",
        "\"पूर्ण संतुष्टि\" पत्र से पहले स्वतंत्र स्ट्रक्चरल ऑडिट।",
        "लिफ्ट लाइसेंस, DG, फायर, STP/WTP जांच।",
        "संपत्ति सूचना और फोटो।",
        "कॉर्पस/सिंकिंग फंड जमा — अंतरिम मेंटेनेंस लेखा जांच।",
        "बिजली, पानी, कर, वेंडर नो-ड्यूज।",
        "OC/CC, प्लान, कन्वेयंस दस्तावेज, प्रमाणपत्र, AMC।",
        "हैंडओवर डीड में सूची और पूर्व-हैंडओवर देयता प्रमोटर पर।",
        "विलंब पर RERA शिकायत — वकील से।",
      ],
    },
    documents: {
      en: [
        "Occupancy and completion certificates, sanctioned plans, NA permission",
        "Conveyance deed (or deemed conveyance readiness papers), parent lease, sale deeds",
        "Lift licences, fire NOC, electrical inspector certificates, equipment warranties",
        "AMC copies; vendor contact list",
        "Handover deed and MC resolutions",
      ],
      mr: [
        "ओसी/सीसी, मंजूर नकाशे, NA परवानगी",
        "कन्व्हेअन्स करार किंवा डीम्ड तयारी, वाडपट्टा, करार",
        "लिफ्ट, आग NOC, वीज प्रमाणपत्र, वॉरंटी",
        "AMC, विक्रेता संपर्क",
        "हस्तांतर करा व समिती ठराव",
      ],
      hi: [
        "OC/CC, स्वीकृत नक्शे, NA",
        "कन्वेयंस या डीम्ड तैयारी, लीज, सेल डीड",
        "लिफ्ट, फायर NOC, इलेक्ट्रिकल, वारंटी",
        "AMC, वेंडर सूची",
        "हैंडओवर डीड, कमेटी प्रस्ताव",
      ],
    },
    expertTypes: {
      en: ["Society lawyer", "Structural engineer", "Chartered accountant", "Fire/lift compliance consultant"],
      mr: ["सोसायटी वकील", "स्ट्रक्चरल इंजिनिअर", "चार्टर्ड अकाउंटंट", "आग/लिफ्ट तज्ञ"],
      hi: ["सोसायटी वकील", "स्ट्रक्चरल इंजीनियर", "CA", "फायर/लिफ्ट सलाहकार"],
    },
    lastReviewedAt: "2026-05-07",
    reviewNote: {
      en: "Practitioner checklist from housing consultants (May 2026). Verify RERA and state-rule thresholds, timelines, fees, and forms with current law and your sale agreement.",
      mr: "गृह सल्लागारांची तपासयादी (मे २०२६). RERA व राज्य नियमांमधील मुदती, फी आणि नमुने सध्याच्या कायद्यानुसार व करारानुसार पडताळा.",
      hi: "आवास सलाहकार चेकलिस्ट (मई 2026)। RERA और राज्य नियमों की सीमाएं, समय, फीस और फॉर्म वर्तमान कानून व बिक्री अनुबंध से जांचें।",
    },
  },
  {
    slug: "chs-formation-maharashtra",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "mcs-act-1960",
        sections: ["Registration", "Promoter committee"],
        relevance: {
          en: "Maharashtra Co-operative Societies Act frames registration and society administration once formed.",
          mr: "महाराष्ट्र सहकारी संस्था कायदा नोंदणी व प्रशासनाचा आधार देतो.",
          hi: "महाराष्ट्र सहकारी अधिनियम पंजीकरण और प्रशासन का आधार।",
        },
      },
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Standard promoter-stage processes"],
        relevance: {
          en: "Model bye-laws illustrate common governance structures after registration.",
          mr: "नोंदणीनंतर गव्हर्नन्ससाठी मॉडेल बायलॉज दाखवतात.",
          hi: "पंजीकरण के बाद शासन के लिए मॉडल बायलॉज।",
        },
      },
    ]),
    title: {
      en: "Forming a co-operative housing society (Maharashtra-style)",
      mr: "सहकारी गृहनिर्माण संस्था नोंदणी (महाराष्ट्र धोरण)",
      hi: "सहकारी हाउसिंग सोसायटी गठन (महाराष्ट्र शैली)",
    },
    summary: {
      en: "Chief promoter, name reservation, promoter bank account, Form A file, Registrar scrutiny, and first GBM within months of registration.",
      mr: "मुख्य प्रमोटर, नाव आरक्षण, बँक खाते, फॉर्म A दाखल, निबंधक तपासणी व नोंदणीनंतर पहिली सर्वसाधारण सभा.",
      hi: "मुख्य प्रमोटर, नाम आरक्षण, बैंक खाता, फॉर्म ए, रजिस्ट्रार जांच, पंजीकरण के बाद पहली सभा.",
    },
    whyItMatters: {
      en: "Without registration, residents cannot sign conveyance, collect corpus legally, or run a compliant managing committee.",
      mr: "नोंदणीशिवाय कन्व्हेअन्स, कॉर्पस जमा किंवा पात्र समिती चालवणे कठीण.",
      hi: "बिना पंजीकरण कन्वेयंस, कॉर्पस या वैध कमेटी संभव नहीं।",
    },
    steps: {
      en: [
        "Call the first promoter owners' meeting, pass a resolution to form a CHS, and elect a chief promoter.",
        "Apply for three alternative society names at the District/Assistant Registrar and obtain a reservation letter.",
        "Open the proposed society bank account; collect share capital/admission fee per Registrar directions and obtain the bank balance certificate.",
        "Compile Form A (multiple copies), model bye-laws, member promoter table, 7/12/property card, OC/CC, approved plans, affidavits (chief promoter + builder), and fee challan.",
        "Submit the registration file for scrutiny; respond to site visits or hearing notices.",
        "On receiving the registration certificate, convene the first general meeting within the prescribed window, elect committee office-bearers, and start statutory registers.",
        "If the builder will not cooperate on documents, discuss non-cooperation proceedings with your lawyer.",
      ],
      mr: [
        "पहिली प्रमोटर सभा, ठराव, मुख्य प्रमोटर निवड.",
        "तीन पर्यायी नावांसाठी निबंधकाकडे अर्ज; आरक्षण पत्र.",
        "‘Proposed society’ बँक खाते; वाटप मूल्य व शुल्क जमा; शिल्लक प्रमाणपत्र.",
        "फॉर्म A, बायलॉज, सभासद तक्ता, 7/12, OC/CC, नकाशे, शपथपत्र, फी चलन.",
        "नोंदणी फाइल सादर; ठिकाण भेट/सुनावणीचे उत्तर.",
        "नोंदणी प्रमाणपत्रानंतर पहिली सभा, समिती निवड, नोंदवही सुरू.",
        "बिल्डर न सहकार्य — ‘नॉन-कोऑपरेशन’ पर्याय वकिलांशी.",
      ],
      hi: [
        "पहली बैठक, प्रस्ताव, मुख्य प्रमोटर।",
        "तीन नाम विकल्प, आरक्षण पत्र।",
        "प्रस्तावित खाता, शेयर/फीस, बैलेंस सर्टिफिकेट।",
        "फॉर्म A, बायलॉज, सदस्य तालिका, 7/12, OC/CC, नक्शे, शपथ पत्र, फीस।",
        "फाइल जमा, जवाब।",
        "सर्टिफिकेट के बाद पहली सभा, कमेटी, रजिस्टर।",
        "बिल्डर असहयोग — वकील से।",
      ],
    },
    documents: {
      en: ["Name reservation letter", "Form A set", "Model bye-laws", "Promoter members list", "Bank balance certificate", "7/12 or property card", "OC/CC", "Approved plans", "Affidavits", "Registration fee challan"],
      mr: ["नाव आरक्षण पत्र", "फॉर्म A", "मॉडेल बायलॉज", "प्रमोटर यादी", "बँक शिल्लक प्रमाणपत्र", "7/12 किंवा प्रॉपर्टी कार्ड", "OC/CC", "मंजूर नकाशे", "शपथपत्र", "फी चलन"],
      hi: ["नाम आरक्षण", "फॉर्म A", "मॉडल बायलॉज", "प्रमोटर सूची", "बैंक बैलेंस", "7/12", "OC/CC", "नक्शे", "शपथ पत्र", "फीस चलान"],
    },
    expertTypes: {
      en: ["Society formation consultant", "Co-operative department liaison", "Society lawyer", "Chartered accountant"],
      mr: ["नोंदणी सल्लागार", "सहकार विभाग संपर्क", "वकील", "चार्टर्ड अकाउंटंट"],
      hi: ["फॉर्मेशन कंसल्टेंट", "सहकार विभाग", "वकील", "CA"],
    },
    lastReviewedAt: "2026-05-07",
    reviewNote: {
      en: "Practitioner checklist from housing consultants (May 2026). Verify minimum promoters, name reservation, Form A set, and fee amounts with the current registrar circulars for your district.",
      mr: "गृह सल्लागारांची तपासयादी (मे २०२६). किमान प्रमोटर, नाव आरक्षण, फॉर्म A संच व फी रक्कम जिल्हा निबंधक परिपत्रकानुसार पडताळा.",
      hi: "आवास सलाहकार चेकलिस्ट (मई 2026)। न्यूनतम प्रमोटर, नाम आरक्षण, फॉर्म A सेट और शुल्क जिला रजिस्ट्रार सर्कुलर से जांचें।",
    },
  },
  {
    slug: "statutory-registers-chs",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Registers", "Membership records"],
        relevance: {
          en: "Model bye-laws provide patterns for member registers, nominations, and records societies must maintain.",
          mr: "सभासद नोंदी, नामनिर्देशन आणि राखावयाच्या नोंदींसाठी मॉडेल बायलॉज पॅटर्न देतात.",
          hi: "सदस्य रिकॉर्ड और नॉमिनेशन के लिए मॉडल बायलॉज पैटर्न।",
        },
      },
      {
        sourceId: "mcs-act-1960",
        sections: ["Inspection", "Records"],
        relevance: {
          en: "Co-operative law underpins statutory inspections and audit traceability.",
          mr: "कायदेशीर तपासणी व ऑडिट मागोवा सहकार कायद्यावर आधारित.",
          hi: "सहकारी कानून निरीक्षण और ऑडिट के लिए।",
        },
      },
    ]),
    title: {
      en: "Statutory registers and how to update them",
      mr: "कायदेशीर नोंदवही व अद्यतन प्रक्रिया",
      hi: "वैधानिक रजिस्टर और अद्यतन",
    },
    summary: {
      en: "Form I/Form J, share register, sinking fund, nominations, investments, minutes, and the MC resolution trail before you amend any book.",
      mr: "फॉर्म I/J, शेअर नोंदी, सिंकिंग फंड, नामनिर्देशन, गुंतवणूक, मिनिट्स — पुस्तकात बदल करण्यापूर्वी समिती ठराव.",
      hi: "फॉर्म I/J, शेयर, सिंकिंग फंड, नॉमिनेशन, निवेश, मिनट — बदल से पहले कमेटी प्रस्ताव।",
    },
    whyItMatters: {
      en: "Registers are prima facie evidence in disputes and are open to Registrar or auditor inspection; informal edits create personal liability for office-bearers.",
      mr: "वादात नोंदी पुरावा; निबंधक/ऑडिटर तपासू शकतात; अनौपचारिक बदल जबाबदारी वाढवतात.",
      hi: "विवादों में सबूत; रजिस्ट्रार/ऑडिटर जांच; गैर-औपचारिक बदल जोखिम।",
    },
    steps: {
      en: [
        "Maintain Form I (register of members), Form J (member list), share register, sinking fund register, nomination register, investment register, minute books, property register, audit notes, and loan register as applicable.",
        "Whenever a record must change, collect the primary proof (registered sale deed/Index II, nomination form, death certificate/legal heir set).",
        "Place the proposal before the managing committee; pass a resolution with number and date.",
        "Update Form I serials or transfer blocks; endorse the reverse of the share certificate with transferee, transfer date, resolution reference; sign with chairperson, secretary, committee member, and society seal.",
        "Update Form J in chronological order; adjust billing software and issue admission letters; retain photocopies.",
        "Never use white-out: strike a single line through errors, write the correction, and initial.",
      ],
      mr: [
        "फॉर्म I, J, शेअर, सिंकिंग, नामनिर्देशन, गुंतवणूक, मिनिट्स, मालमत्ता, ऑडिट, कर्ज नोंदी ठेवा.",
        "बदलासाठी विक्री नोंदी/नामनिर्देशन/वारसा पुरावा गोळा करा.",
        "समोर सादर करून समिती ठराव क्रमांक व तारीख.",
        "फॉर्म I अद्यतन; शेअर प्रमाणपत्र पाठ टिपण; स्वाक्षरी व शिक्का.",
        "फॉर्म J क्रमाने; बिलिंग सॉफ्टवेअर, प्रवेश पत्र, प्रती ठेवा.",
        "व्हाइट-आउट नका; रेष काढून दुरुस्ती व सही.",
      ],
      hi: [
        "फॉर्म I, J, शेयर, सिंकिंग, नॉमिनेशन, निवेश, मिनट, संपत्ति, ऑडिट, लोन।",
        "बिक्री/नॉमिनेशन/वारस प्रमाण।",
        "कमेटी प्रस्ताव संख्या-तारीख।",
        "फॉर्म I; शेयर प्रमाणपत्र पीठ टिप्पणी; हस्ताक्षर मुहर।",
        "फॉर्म J; बिलिंग, प्रवेश पत्र, कॉपी।",
        "व्हाइट-आउट नहीं; कट करके सुधार, हस्ताक्षर।",
      ],
    },
    documents: {
      en: ["Form I and J binders", "Share certificates", "Nomination forms", "MC minutes with resolutions", "Sale deed / Index II copies"],
      mr: ["फॉर्म I व J फाइल", "शेअर प्रमाणपत्रे", "नामनिर्देशन अर्ज", "ठराव असलेली मिनिट्स", "विक्री नोंदी प्रती"],
      hi: ["फॉर्म I व J", "शेयर सर्टिफिकेट", "नॉमिनेशन", "प्रस्ताव वाले मिनट", "बिक्री नोंद कॉपी"],
    },
    expertTypes: {
      en: ["Society secretary trainer", "Co-operative auditor", "Society lawyer"],
      mr: ["सचिव प्रशिक्षक", "सहकारी ऑडिटर", "वकील"],
      hi: ["सचिव ट्रेनर", "सहकारी ऑडिटर", "वकील"],
    },
    lastReviewedAt: "2026-05-07",
    reviewNote: {
      en: "Practitioner checklist from housing consultants (May 2026). Use your state’s prescribed register formats (Form I/J, etc.) and follow Registrar guidance for corrections and endorsements.",
      mr: "गृह सल्लागारांची तपासयादी (मे २०२६). राज्याने निर्धारित नोंदीचे नमुने व दुरुस्ती/टिपणांसाठी निबंधक मार्गदर्शक वापरा.",
      hi: "आवास सलाहकार चेकलिस्ट (मई 2026)। अपने राज्य के निर्धारित रजिस्टर (फॉर्म I/J आदि) और सुधार/स्वीकृति के लिए रजिस्ट्रार दिशानिर्देश अपनाएं।",
    },
  },
  {
    slug: "society-elections",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "mcs-act-1960",
        sections: ["Section 73", "Section 73A", "Section 73B", "Section 74", "Section 75"],
        relevance: {
          en: "MCS Act frames committee elections, disqualifications, terms, and the statutory backbone that SCEA / returning-officer processes must follow.",
          mr: "MCS कायदा समिती निवडणूक, अपात्रता व मुदतीचा कायदेशीर पाया ठरवतो — SCEA / परत अधिकारी प्रक्रिया याच अनुषंगाने.",
          hi: "MCS अधिनियम कमेटी चुनाव, अयोग्यता और कार्यकाल तय करता है — SCEA / रिटर्निंग अधिकारी प्रक्रिया इसी के अनुरूप।",
        },
      },
      {
        sourceId: "mcs-election-rules-2014",
        sections: [
          "Election programme",
          "Voter list publication",
          "Nomination and scrutiny",
          "Polling and counting",
          "Result and returns",
        ],
        relevance: {
          en: "Maharashtra (Election to Committee) Rules, 2014 set the baseline timetable for notices, voter lists, nominations, polling, and returns — confirm amendments and 2026 circulars with your election counsel.",
          mr: "२०१४ चे निवडणूक नियम नोटिस, मतदार यादी, नामनिर्देशन, मतदान व रिटर्नसाठी पाया देतात — २०२६ परिपत्रके वकिलांशी पडताळा.",
          hi: "2014 चुनाव नियम नोटिस, मतदाता सूची, नामांकन, मतदान और रिटर्न का आधार तय करते हैं — 2026 संशोधन/परिपत्रक वकील से जांचें।",
        },
      },
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Bye-law 115", "Bye-law 116", "Bye-law 117", "Bye-law 118"],
        relevance: {
          en: "Registered bye-law clauses on committee strength, reservation categories, and internal office-bearer selection still bind the society alongside election rules.",
          mr: "नोंदणीकृत बायलॉजमधील समिती संख्या, आरक्षण व आतील पदाधिकारी निवड नियमांबरोबर लागू राहतात.",
          hi: "पंजीकृत बायलॉज में समिति आकार, आरक्षण और आंतरिक पदाधिकारी चयन नियम चुनाव नियमों के साथ लागू रहते हैं।",
        },
      },
    ]),
    lastReviewedAt: "2026-05-06",
    reviewNote: {
      en: "Housing-election consultant notes (May 2026): timelines, form names (e.g. Form 10A / Form 15), and eligibility reframes must be verified against the current Gazette amendments, SCEA directions, and district co-operative circulars before filing.",
      mr: "गृह निवडणूक सल्लागार नोंदी (मे २०२६): कालमर्यादा, फॉर्म नावे व पात्रता — अध्ययापत्र, SCEA आदेश व जिल्हा परिपत्रकांनुसार वकिलांशी पडताळा.",
      hi: "आवास चुनाव सलाह (मई 2026): समय, फॉर्म नाम और पात्रता — वर्तमान Gazette/SCEA/जिला परिपत्रक वकील से पुष्टि करें।",
    },
    title: {
      en: "CHS managing committee election (Maharashtra, SCEA process)",
      mr: "गृहनिर्माण संस्था व्यवस्थापन समिती निवडणूक (महाराष्ट्र, SCEA प्रक्रिया)",
      hi: "CHS प्रबंध समिति चुनाव (महाराष्ट्र, SCEA प्रक्रिया)",
    },
    summary: {
      en: "Phased roadmap from SCEA notification and voter-list objections through RO nominations, polling (paper or certified digital), results, first meeting, and handover — with 2026 practice notes your lawyer should validate.",
      mr: "SCEA सूचना, मतदार यादी आक्षेप, RO नामनिर्देशन, मतदान (कागद/डिजिटल), निकाल, पहिली सभा व हस्तांतर — २०२६ नोंदी वकिलांशी पडताळा.",
      hi: "SCEA सूचना से मतदाता सूची आपत्ति, RO नामांकन, मतदान (कागज/डिजिटल), परिणाम, पहली बैठक और हैंडओवर तक — 2026 बिंदु वकील से सत्यापित करें।",
    },
    whyItMatters: {
      en: "Elections now run under co-operative election authority oversight in addition to Registrar filing. Sloppy voter lists, missed SCEA intimation, or informal polling can void results and freeze banking and contracts.",
      mr: "निवडणूका आता निबंधक फाइलिंगबरोबरच निवडणूक प्राधिकरण देखरेखीखाली; अपूर्ण यादी किंवा अनौपचारिक मतदान निकाल रद्द किंवा बँकिंग अडचणी आणू शकते.",
      hi: "चुनाव अब रजिस्ट्रार के साथ चुनाव प्राधिकरण की देखरेख में चलते हैं; लापरवाह मतदाता सूची या अनौपचारिक मतदान परिणाम रद्द या बैंकिंग जमा कर सकते हैं.",
    },
    steps: {
      en: [
        "Phase 1 — Outgoing committee intimates the State Co-operative Election Authority (SCEA) that the managing committee term is ending (consultants cite roughly six months ahead; lock the exact rule and form pack with your RO or election lawyer).",
        "Phase 1 — Prepare provisional voter list covering primary and associate members; consultant note: voting eligibility is framed around registered members not in default (legacy “active member” voting tests — confirm against current Gazette text).",
        "Phase 1 — Display the provisional list about 15 days for objections; members may clear maintenance dues to move off the defaulter bracket; publish final voter list and forward to the SCEA / appointed Returning Officer (RO).",
        "Phase 2 — RO issues formal election notice with schedule, reserved seat categories (General / Women / SC-ST / OBC etc.), and venue.",
        "Phase 2 — Accept nominations; associate members must attach Form 10A (primary member NOC) with their papers.",
        "Phase 2 — Scrutiny: typical disqualifiers include dues in default beyond about three months, statutory disqualifications (for example family-size or moral-turpitude offences — verify cut-off dates and sections with counsel), then publish valid nominations.",
        "Phase 2 — Keep a withdrawal window (often about 15 days) before freezing the candidate field.",
        "Phase 3 — If aspirants equal vacant seats, declare them elected uncontested; otherwise hold poll (paper ballot or STQC-certified digital platform only if your authority permits it).",
        "Phase 3 — On poll day, voters establish identity via share certificate and / or prescribed photo ID; count immediately and have the RO issue the statutory result instrument (consultants reference Form 15 — confirm numbering with the official checklist).",
        "Phase 4 — Within about 15 days of declaring results, RO convenes the first meeting of elected committee members who then choose Chairman, Secretary, and Treasurer from among themselves.",
        "Phase 4 — Prior committee must hand over records, funds, and keys within about 15 days from that first meeting.",
        "2026 practice checklist — One member, one seat: if someone is declared in overlapping categories, they resign one seat in writing to the Registrar within about 15 days.",
        "2026 practice checklist — Mid-term vacancy: fill within about one month through nomination in a meeting presided by the state-authorised officer template (confirm your district circular).",
        "2026 practice checklist — Where mandated, upload election meeting minutes to the state co-operative portal so the new committee’s authority is digitally traceable.",
      ],
      mr: [
        "टप्पा १ — जाणारी समिती राज्य सहकारी निवडणूक प्राधिकरणास (SCEA) समितीचा कार्यकाल संपत आहे हे सांगते (सल्लागार सुमारे सहा महिने अगोदर; अचूक नमुना व नियम RO किंवा वकिलांकडे निश्चित करा).",
        "टप्पा १ — प्राथमिक व सहयोगी सभासदांची तात्पुरती मतदार यादी; सल्लागार नोंद: मतदानासाठी नोंदणीकृत व थकबाकीशिवाय (जुने “सक्रिय सभासद” मापदंड — सध्याच्या राजपत्राशी पडताळा).",
        "टप्पा १ — तात्पुरती यादी सुमारे 15 दिवस दाखवा; आक्षेप; देखभाल फी भरून थकबाकी दूर केल्यास बाहेर पडता येते; अंतिम यादी SCEA/नियुक्त परत अधिकारी (RO) यांना पाठवा.",
        "टप्पा २ — RO अधिकृत निवडणूक नोटिस जारी करतो: वेळापत्रक, आरक्षित जागा, ठिकाण.",
        "टप्पा २ — नामनिर्देशन; सहयोगी सभासदांनी फॉर्म 10A (प्राथमिकाचे NOC) जोडावे.",
        "टप्पा २ — तपासणी: अपात्रतेची उदाहरणे — सुमारे तीन महिन्यांपेक्षा जास्त थकबाकी, कायदेशीर अपात्रता (उदा. मुलांची संख्या / नैतिक अपराध — कटऑफ तारखा वकिलांशी), मग वैध यादी.",
        "टप्पा २ — माघारीचा कालावधी (साधारण सुमारे 15 दिवस).",
        "टप्पा ३ — उमेदवार = जागा असल्यास निर्विरोध; नाहीतर मतदान (कागद किंवा STQC प्रमाणित डिजिटल प्लॅटफॉर्म).",
        "टप्पा ३ — मतदानादिवशी ओळख — शेअर प्रमाणपत्र व/किंवा फोटो ID; तात्काळ मोजणी; RO कडून निकालाचे अधिकृत स्वरूप (फॉर्म 15 — अधिकृत सूचीने खात्री करा).",
        "टप्पा ४ — निकाल जाहीर झाल्यानंतर सुमारे 15 दिवसांत पहिली सभा; समिती सदस्यांमधून चेअरमन, सचिव, खजिनदार निवड.",
        "टप्पा ४ — जुनी समिती पहिल्या सभेपासून सुमारे 15 दिवसांत नोंदी, निधी, चाव्या हस्तांतरित करते.",
        "२०२६ तपासयादी — एक सदस्य, एक जागा; दोन प्रवर्गात निवड झाल्यास सुमारे 15 दिवसात एक जागा निबंधकास लेखी सोडते.",
        "२०२६ तपासयादी — मधली रिक्तता — राज्य अधिकृत अधिकाऱ्याच्या अध्यक्षतेखाली सुमारे एका महिन्यात नामनिर्दान (जिल्हा परिपत्रक पडताळा).",
        "२०२६ तपासयादी — आवश्यक असल्यास निवडणुकीच्या सभेच्या मिनिटे राज्य सहकार पोर्टलवर अपलोड.",
      ],
      hi: [
        "चरण 1 — पिछली समिति राज्य सहकारी चुनाव प्राधिकरण (SCEA) को कार्यकाल समाप्ति की सूचना देती है (लगभग छह महीने पहले सलाह; सटीक फॉर्म RO/वकील से तय करें).",
        "चरण 1 — प्राथमिक व सहयोगी सदस्यों की अस्थायी मतदाता सूची; सलाह: मतदान पंजीकृत गैर-डिफॉल्ट सदस्यों पर (पुराना “सक्रिय सदस्य” — वर्तमान Gazette से जोड़ें).",
        "चरण 1 — अस्थायी सूची लगभग 15 दिन प्रदर्शित; आपत्ति; रखरखाव शुल्क चुकाकर डिफॉल्ट से बाहर; अन्तिम सूची SCEA/नियुक्त RO को।",
        "चरण 2 — RO औपचारिक चुनाव सूचना: कार्यक्रम, आरक्षित सीटें, स्थान।",
        "चरण 2 — नामांकन; सहयोगी सदस्य फॉर्म 10A (प्राथमिक का NOC) संलग्न करें।",
        "चरण 2 — जाँच: लगभग तीन माह से अधिक बकाया, वैधानिक अयोग्यता (संतान संख्या / नैतिक अपराध — कटऑफ वकील से), फिर वैध सूची।",
        "चरण 2 — नाम वापसी खिड़की (अक्सर लगभग 15 दिन)।",
        "चरण 3 — प्रत्याशी = सीटें तो निर्विरोध; वरना मतदान (कागज या STQC प्रमाणित डिजिटल)।",
        "चरण 3 — मतदान दिवस: शेयर प्रमाणपत्र व/या फोटो ID; तुरंत गिनती; RO से परिणाम दस्तावेज़ (फॉर्म 15 — आधिकारिक सूची से)।",
        "चरण 4 — परिणाम के लगभग 15 दिन के भीतर पहली बैठक; सदस्यों में से अध्यक्ष, सचिव, कोषाध्यक्ष।",
        "चरण 4 — पुरानी समिति पहली बैठक के लगभग 15 दिन के भीतर अभिलेख, धनराशि, चाबियाँ सौंपे।",
        "2026 — एक सदस्य एक सीट; दो वर्गों में विजय पर लगभग 15 दिन में एक सीट रजिस्ट्रार को लिखित।",
        "2026 — मध्य कार्यकाल रिक्ति — राज्य प्राधिकृत अधिकारी की अध्यक्षता वाली बैठक में लगभग एक माह में नामांकन (जिला परिपत्र)।",
        "2026 — आवश्यक हो तो चुनाव बैठक की मिनटें राज्य सहकार पोर्टल पर अपलोड।",
      ],
    },
    documents: {
      en: [
        "SCEA / Registrar intimation pack for committee term expiry",
        "Provisional and final voter lists with objection register",
        "RO election programme & category-wise seat matrix",
        "Nomination papers, Form 10A (associate NOC), withdrawal letters",
        "Scrutiny notes & grounds of rejection",
        "Ballot papers or STQC-certified e-poll vendor audit trail",
        "Counting sheets and Form 15 (or equivalent final return)",
        "First meeting notice, minutes, office-bearer election resolution",
        "Handover memo (records, keys, bank mandates)",
        "Portal upload receipts for minutes / election filings (where required)",
      ],
      mr: [
        "समिती मुदत संपण्याची SCEA/निबंधक सूचना संच",
        "तात्पुरती व अंतिम मतदार यादी व आक्षेप नोंदी",
        "RO निवडणूक कार्यक्रम व प्रवर्गानुसार जागा तक्ता",
        "नामनिर्देशन कागदी, फॉर्म 10A, माघारी पत्रे",
        "तपासणी नोंदी व नाकारण्याची कारणे",
        "मतपत्रिका किंवा STQC ई-मतदान ऑडिट ट्रेल",
        "मोजणी पत्रके व फॉर्म 15 (किंवा समतुल्य अंतिम रिटर्न)",
        "पहिल्या सभेची नोटिस, मिनिटे, पदाधिकारी ठराव",
        "हस्तांतर नोंद (नोंदी, चाव्या, बँक मंडेट)",
        "पोर्टल अपलोड पावती (जिथे आवश्यक)",
      ],
      hi: [
        "समिति कार्यकाल समाप्ति हेतु SCEA/रजिस्ट्रार सूचना पैकेज",
        "अस्थायी व अंतिम मतदाता सूची व आपत्ति रजिस्टर",
        "RO चुनाव कार्यक्रम व वर्गवार सीट मैट्रिक्स",
        "नामांकन पत्र, फॉर्म 10A, वापसी पत्र",
        "जाँच नोट व अस्वीकृति आधार",
        "मतपत्र या STQC ई-मतदान ऑडिट ट्रेल",
        "गणना पत्रक व फॉर्म 15 (या समकक्ष अंतिम रिटर्न)",
        "पहली बैठक सूचना, मिनट, पदाधिकारी प्रस्ताव",
        "हैंडओवर मेमो (अभिलेख, चाबियाँ, बैंक मैंडेट)",
        "पोर्टल अपलोड रसीद (जहाँ आवश्यक)",
      ],
    },
    expertTypes: {
      en: [
        "State-appointed Returning Officer panel",
        "Co-operative election lawyer",
        "Company secretary / compliance consultant for filings",
        "Statutory auditor for handover certificates",
      ],
      mr: [
        "राज्य नियुक्त परत अधिकारी पॅनेल",
        "सहकारी निवडणूक वकील",
        "फाइलिंगसाठी कंपनी सेक्रेटरी / अनुपालन सल्लागार",
        "हस्तांतर प्रमाणपत्रांसाठी विधिमान लेखापाल",
      ],
      hi: [
        "राज्य द्वारा नियुक्त रिटर्निंग अधिकारी पैनल",
        "सहकारी चुनाव वकील",
        "दाखिले हेतु कंपनी सचिव / अनुपालन सलाहकार",
        "हैंडओवर प्रमाणपत्र हेतु विधिक लेखाकार",
      ],
    },
  },
];

export const topics: Topic[] = [...topicsUnsorted].sort(
  (a, b) => topicLifecycleRank(a.slug) - topicLifecycleRank(b.slug)
);

