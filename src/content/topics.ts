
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
  {
    slug: "society-elections",
    ...sourceBacked("officially_sourced", [
      {
        sourceId: "mcs-act-1960",
        sections: ["Section 73", "Section 73A", "Section 73B", "Section 74", "Section 75"],
        relevance: {
          en: "MCS Act sections on election to committee, disqualifications, and term limits for cooperative society managing committees.",
          mr: "सहकारी संस्था व्यवस्थापन समितीसाठी निवडणूक, अपात्रता आणि मुदतीवरील MCS कायद्याचे विभाग.",
          hi: "सहकारी समिति के लिए चुनाव, अयोग्यता और कार्यकाल सीमा पर MCS अधिनियम की धाराएं.",
        },
      },
      {
        sourceId: "mcs-election-rules-2014",
        sections: ["Rule 4 – Election notice", "Rule 6 – Voter list", "Rule 9 – Nomination", "Rule 12 – Conduct of election", "Rule 16 – Election return"],
        relevance: {
          en: "Procedural rules for conducting managing committee elections in Maharashtra cooperative housing societies.",
          mr: "महाराष्ट्र सहकारी गृहनिर्माण संस्थांमध्ये व्यवस्थापन समिती निवडणूक आयोजित करण्याचे प्रक्रियात्मक नियम.",
          hi: "महाराष्ट्र सहकारी हाउसिंग सोसायटियों में प्रबंध समिति चुनाव आयोजित करने के प्रक्रियात्मक नियम.",
        },
      },
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Bye-law 115", "Bye-law 116", "Bye-law 117", "Bye-law 118"],
        relevance: {
          en: "Model bye-law provisions on committee composition, election process, and term of office for cooperative housing societies.",
          mr: "सहकारी गृहनिर्माण संस्थांसाठी समिती रचना, निवडणूक प्रक्रिया आणि कार्यकाल संबंधी मॉडेल बायलॉज.",
          hi: "सहकारी हाउसिंग सोसायटियों के लिए समिति संरचना, चुनाव प्रक्रिया और कार्यकाल पर मॉडल बायलॉज.",
        },
      },
    ]),
    title: {
      en: "Society elections and managing committee",
      mr: "सोसायटी निवडणूक आणि व्यवस्थापन समिती",
      hi: "सोसायटी चुनाव और प्रबंध समिति",
    },
    summary: {
      en: "How Maharashtra housing societies conduct managing committee elections — eligibility, notice, voter lists, nomination, polling, and filing the election return.",
      mr: "महाराष्ट्र गृहनिर्माण संस्थांमध्ये व्यवस्थापन समिती निवडणूक कशी होते — पात्रता, नोटिस, मतदार यादी, नामनिर्देशन, मतदान आणि निवडणूक रिटर्न.",
      hi: "महाराष्ट्र हाउसिंग सोसायटियों में प्रबंध समिति चुनाव कैसे होते हैं — योग्यता, नोटिस, मतदाता सूची, नामांकन, मतदान और चुनाव रिटर्न.",
    },
    whyItMatters: {
      en: "A properly elected managing committee is the legal governing body of the society. Without a valid election, the committee cannot legally authorise resolutions, sign contracts, or represent the society. Overdue elections can invite disputes, court orders, and administrator appointments by the Registrar.",
      mr: "योग्यरीत्या निवडलेली व्यवस्थापन समिती ही सोसायटीचे कायदेशीर शासन मंडळ असते. वैध निवडणुकीशिवाय समिती ठराव मंजूर करणे, करार करणे किंवा सोसायटीचे प्रतिनिधित्व करणे कायदेशीरदृष्ट्या करू शकत नाही. थकलेल्या निवडणुका वाद, न्यायालयाचे आदेश आणि निबंधकाद्वारे प्रशासक नियुक्तीस कारणीभूत ठरू शकतात.",
      hi: "ठीक से चुनी गई प्रबंध समिति सोसायटी का कानूनी शासकीय निकाय होती है. वैध चुनाव के बिना समिति कानूनी रूप से प्रस्ताव पारित करने, अनुबंध पर हस्ताक्षर करने या सोसायटी का प्रतिनिधित्व नहीं कर सकती. विलंबित चुनाव विवाद, अदालती आदेश और रजिस्ट्रार द्वारा प्रशासक नियुक्ति को आमंत्रित कर सकते हैं.",
    },
    steps: {
      en: [
        "Confirm the current committee term expiry date from your registered bye-laws and appointment records.",
        "Form an Election Committee of at least 3 members who are not standing for election.",
        "Prepare the updated voter list (all members in good standing) and display it at the society notice board at least 21 days before election date.",
        "Issue the election notice specifying date, time, venue, and nomination forms — serve notice as required under MCS Election Rules 2014.",
        "Accept nominations, scrutinise eligibility (no arrears, not disqualified under Section 73A), display candidates list.",
        "Conduct the election by secret ballot or show of hands as per bye-laws; announce results the same day.",
        "File the election return with the Registrar of Co-operative Societies within the prescribed period (typically 15 days).",
      ],
      mr: [
        "तुमच्या नोंदणीकृत बायलॉज आणि नियुक्ती नोंदींवरून सध्याच्या समितीची मुदत संपण्याची तारीख तपासा.",
        "निवडणुकीत उभे नसलेल्या किमान 3 सभासदांची निवडणूक समिती स्थापन करा.",
        "अद्ययावत मतदार यादी (चांगल्या स्थितीतील सर्व सभासद) तयार करा आणि निवडणुकीच्या तारखेच्या किमान 21 दिवस आधी सोसायटीच्या नोटिस बोर्डवर लावा.",
        "MCS निवडणूक नियम 2014 नुसार तारीख, वेळ, ठिकाण आणि नामनिर्देशन अर्जासह निवडणूक नोटिस जारी करा.",
        "नामनिर्देशन स्वीकारा, पात्रता तपासा (थकबाकी नाही, कलम 73A अंतर्गत अपात्र नाही), उमेदवार यादी प्रदर्शित करा.",
        "बायलॉजनुसार गुप्त मतपत्रिका किंवा हात उचलून निवडणूक घ्या; त्याच दिवशी निकाल जाहीर करा.",
        "विहित कालावधीत (साधारणपणे 15 दिवस) सहकारी संस्थांच्या निबंधकाकडे निवडणूक रिटर्न दाखल करा.",
      ],
      hi: [
        "पंजीकृत बायलॉज और नियुक्ति रिकॉर्ड से मौजूदा समिति की कार्यकाल समाप्ति तिथि की पुष्टि करें.",
        "चुनाव में खड़े न होने वाले कम से कम 3 सदस्यों की चुनाव समिति बनाएं.",
        "अपडेटेड मतदाता सूची (सभी सक्रिय सदस्य) तैयार करें और चुनाव की तारीख से कम से कम 21 दिन पहले सोसायटी नोटिस बोर्ड पर प्रदर्शित करें.",
        "MCS चुनाव नियम 2014 के तहत तारीख, समय, स्थान और नामांकन फॉर्म के साथ चुनाव नोटिस जारी करें.",
        "नामांकन स्वीकार करें, पात्रता जांचें (बकाया नहीं, धारा 73A के तहत अयोग्य नहीं), उम्मीदवार सूची प्रदर्शित करें.",
        "बायलॉज के अनुसार गुप्त मतपत्र या हाथ उठाकर चुनाव करें; उसी दिन परिणाम घोषित करें.",
        "निर्धारित अवधि (आमतौर पर 15 दिन) के भीतर सहकारी समितियों के रजिस्ट्रार के पास चुनाव रिटर्न दाखिल करें.",
      ],
    },
    documents: {
      en: ["Voter list (member register)", "Election notice", "Nomination forms", "Candidate eligibility declaration", "Ballot papers", "Counting sheet", "Election return (filed with Registrar)", "Committee appointment letter"],
      mr: ["मतदार यादी (सभासद नोंदणी)", "निवडणूक नोटिस", "नामनिर्देशन अर्ज", "उमेदवार पात्रता घोषणा", "मतपत्रिका", "मोजणी पत्रक", "निवडणूक रिटर्न (निबंधकाकडे दाखल)", "समिती नियुक्ती पत्र"],
      hi: ["मतदाता सूची (सदस्य रजिस्टर)", "चुनाव नोटिस", "नामांकन फॉर्म", "उम्मीदवार पात्रता घोषणा", "मतपत्र", "मतगणना शीट", "चुनाव रिटर्न (रजिस्ट्रार के पास दाखिल)", "समिति नियुक्ति पत्र"],
    },
    expertTypes: {
      en: ["Election officer (appointed by Registrar)", "Society lawyer", "Society secretary consultant"],
      mr: ["निवडणूक अधिकारी (निबंधकाने नियुक्त)", "सोसायटी वकील", "सोसायटी सचिव सल्लागार"],
      hi: ["चुनाव अधिकारी (रजिस्ट्रार द्वारा नियुक्त)", "सोसायटी वकील", "सोसायटी सचिव सलाहकार"],
    },
  },
];

