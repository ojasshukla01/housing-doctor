/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module content/platform
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Locale } from "@/lib/i18n";
import type {
  SourceBackedContent,
  SourceReference,
  VerificationStatus,
} from "@/content/legalSources";

type LocalizedText = Record<Locale, string>;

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
        en: "Service guidance is based on the listed sources for general planning. Final action should be checked against the society's own bye-laws, documents, current circulars, and professional advice.",
        mr: "सेवा मार्गदर्शन सामान्य नियोजनासाठी दिलेल्या स्रोतांवर आधारित आहे. अंतिम कृतीपूर्वी सोसायटीचे बायलॉज, कागदपत्रे, चालू परिपत्रके आणि तज्ञ सल्ला तपासा.",
        hi: "सेवा गाइडेंस सामान्य योजना के लिए सूचीबद्ध स्रोतों पर आधारित है. अंतिम कार्रवाई से पहले सोसायटी के बायलॉज, दस्तावेज, वर्तमान सर्कुलर और विशेषज्ञ सलाह जांचें.",
      },
    sourceRefs,
  };
}

export type PlatformModule = {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  features: Record<Locale, string[]>;
};

export type CapabilityCoverage = {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  inclusions: Record<Locale, string[]>;
};

export type ServiceOffering = SourceBackedContent & {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  outcomes: Record<Locale, string[]>;
  documents: Record<Locale, string[]>;
  experts: Record<Locale, string[]>;
  process: Record<Locale, string[]>;
};

export type DashboardRecord = {
  id: string;
  title: string;
  meta: string;
  status: string;
};

export type DashboardModule = {
  slug: string;
  title: string;
  summary: string;
  actionLabel: string;
  fields: {
    name: string;
    label: string;
    type: "text" | "number" | "date" | "select" | "textarea";
    options?: string[];
  }[];
  records: DashboardRecord[];
};

export const platformPageCopy = {
  en: {
    eyebrow: "All-in-one housing society platform",
    title:
      "One platform for guidance, services, compliance, and daily society management.",
    subtitle:
      "Housing Doctor combines practical knowledge, process preparation, expert services, compliance workflows, and society operations into one multilingual PWA for Maharashtra housing societies.",
    servicesCta: "Explore services",
    dashboardCta: "Open society workspace",
    capabilityEyebrow: "Everything in one place",
    capabilityTitle:
      "Built around the real work every housing society needs to manage.",
    modulesEyebrow: "Working modules",
    modulesTitle: "Guidance becomes action inside the society dashboard.",
    modulesSubtitle:
      "Each service area can connect to operational records: notices, complaints, members, billing, audit files, meetings, and documents.",
    serviceMetric: "service packages ready for expert routing.",
    moduleMetric: "society operations modules in the workspace.",
    languageMetric: "launch languages: English, Marathi, and Hindi.",
    roleEyebrow: "Role-ready architecture",
  },
  mr: {
    eyebrow: "संपूर्ण गृहनिर्माण सोसायटी प्लॅटफॉर्म",
    title: "मार्गदर्शन, सेवा, अनुपालन आणि दैनंदिन सोसायटी व्यवस्थापनासाठी एकच प्लॅटफॉर्म.",
    subtitle:
      "हाऊसिंग डॉक्टर महाराष्ट्रातील गृहनिर्माण सोसायटींसाठी माहिती, प्रक्रिया तयारी, तज्ञ सेवा, अनुपालन व ऑपरेशन्स एकाच बहुभाषिक PWA मध्ये आणतो.",
    servicesCta: "सेवा पाहा",
    dashboardCta: "सोसायटी वर्कस्पेस उघडा",
    capabilityEyebrow: "सर्व काही एकाच ठिकाणी",
    capabilityTitle: "प्रत्येक गृहनिर्माण सोसायटीच्या प्रत्यक्ष कामाभोवती तयार केलेला प्लॅटफॉर्म.",
    modulesEyebrow: "कार्यरत मॉड्यूल्स",
    modulesTitle: "मार्गदर्शन थेट सोसायटी डॅशबोर्डमधील कृतीत बदलते.",
    modulesSubtitle:
      "प्रत्येक सेवा नोटिस, तक्रारी, सभासद, बिलिंग, ऑडिट फाइल्स, सभा आणि कागदपत्रांशी जोडता येते.",
    serviceMetric: "तज्ञांकडे नेण्यासाठी सेवा पॅकेजेस.",
    moduleMetric: "वर्कस्पेसमधील सोसायटी ऑपरेशन्स मॉड्यूल्स.",
    languageMetric: "लाँच भाषा: इंग्रजी, मराठी आणि हिंदी.",
    roleEyebrow: "भूमिकांसाठी तयार रचना",
  },
  hi: {
    eyebrow: "ऑल-इन-वन हाउसिंग सोसायटी प्लेटफॉर्म",
    title: "गाइडेंस, सेवाओं, कंप्लायंस और रोजमर्रा के सोसायटी मैनेजमेंट के लिए एक प्लेटफॉर्म.",
    subtitle:
      "हाउसिंग डॉक्टर महाराष्ट्र की हाउसिंग सोसायटियों के लिए जानकारी, प्रक्रिया तैयारी, विशेषज्ञ सेवाएं, कंप्लायंस और ऑपरेशन्स को एक बहुभाषी PWA में लाता है.",
    servicesCta: "सेवाएं देखें",
    dashboardCta: "सोसाइटी वर्कस्पेस खोलें",
    capabilityEyebrow: "सब कुछ एक जगह",
    capabilityTitle: "हर हाउसिंग सोसायटी के वास्तविक काम के लिए बनाया गया प्लेटफॉर्म.",
    modulesEyebrow: "वर्किंग मॉड्यूल्स",
    modulesTitle: "गाइडेंस सोसायटी डैशबोर्ड में सीधे एक्शन में बदलता है.",
    modulesSubtitle:
      "हर सेवा नोटिस, शिकायत, सदस्य, बिलिंग, ऑडिट फाइल, मीटिंग और दस्तावेज से जुड़ सकती है.",
    serviceMetric: "विशेषज्ञ रूटिंग के लिए सेवा पैकेज.",
    moduleMetric: "वर्कस्पेस में सोसाइटी ऑपरेशन्स मॉड्यूल.",
    languageMetric: "लॉन्च भाषाएं: अंग्रेजी, मराठी और हिंदी.",
    roleEyebrow: "रोल-रेडी आर्किटेक्चर",
  },
} satisfies Record<Locale, Record<string, string>>;

export const servicesPageCopy = {
  en: {
    eyebrow: "Services marketplace",
    title: "Find the right path and expert for each society problem.",
    subtitle:
      "Housing Doctor packages common Maharashtra society work into clear outcomes, document checklists, steps, and expert categories.",
    cardEyebrow: "Service package",
    viewPackage: "View package",
  },
  mr: {
    eyebrow: "सेवा मार्केटप्लेस",
    title: "प्रत्येक सोसायटी समस्येसाठी योग्य मार्ग आणि तज्ञ शोधा.",
    subtitle:
      "हाऊसिंग डॉक्टर महाराष्ट्रातील सोसायटी काम स्पष्ट परिणाम, कागदपत्र चेकलिस्ट, पायऱ्या आणि तज्ञ प्रकारांमध्ये मांडतो.",
    cardEyebrow: "सेवा पॅकेज",
    viewPackage: "पॅकेज पाहा",
  },
  hi: {
    eyebrow: "सेवा मार्केटप्लेस",
    title: "हर सोसायटी समस्या के लिए सही रास्ता और विशेषज्ञ खोजें.",
    subtitle:
      "हाउसिंग डॉक्टर महाराष्ट्र की सामान्य सोसायटी सेवाओं को स्पष्ट परिणाम, दस्तावेज चेकलिस्ट, कदम और विशेषज्ञ श्रेणियों में रखता है.",
    cardEyebrow: "सेवा पैकेज",
    viewPackage: "पैकेज देखें",
  },
} satisfies Record<Locale, Record<string, string>>;

export const serviceDetailCopy = {
  en: {
    back: "Back to services",
    eyebrow: "Service package",
    outcomes: "Expected outcomes",
    documents: "Documents",
    experts: "Experts",
    process: "How this service works",
  },
  mr: {
    back: "सेवांकडे परत",
    eyebrow: "सेवा पॅकेज",
    outcomes: "अपेक्षित परिणाम",
    documents: "कागदपत्रे",
    experts: "तज्ञ",
    process: "ही सेवा कशी काम करते",
  },
  hi: {
    back: "सेवाओं पर वापस",
    eyebrow: "सेवा पैकेज",
    outcomes: "अपेक्षित परिणाम",
    documents: "दस्तावेज",
    experts: "विशेषज्ञ",
    process: "यह सेवा कैसे काम करती है",
  },
} satisfies Record<Locale, Record<string, string>>;

export const dashboardPageCopy = {
  en: {
    eyebrow: "Society workspace",
    title:
      "Operations for Maharashtra CHS — notices, complaints, register, dues, audit, documents, and meetings.",
    subtitle:
      "Secure email sign-in, committee permissions, audited changes, and CSV exports so your MC can run day-to-day society work in one place.",
    stackEyebrow: "Built for real MC workloads",
    loginPageTitle: "Sign in",
    loginHeroTitle: "Sign in to your society workspace",
    loginHeroSubtitle:
      "Use the exact email your secretary saved for your flat or committee role. Your workspace permissions come from that registration automatically — there is no separate role picker at sign-in. A signed HTTP-only session cookie is used (secure in production).",
    loginEmailLabel: "Email on file with your society",
    loginCta: "Sign in",
    loginCtaPending: "Signing in…",
    loginHelpHint:
      "Too many failed attempts from one network temporarily lock sign-in. Ask your MC to confirm the email they entered for you if problems continue.",
    stackItems: [
      "Signed session cookie with rotating secret in production.",
      "SQLite (file or Turso) with Drizzle migrations and seed-friendly defaults.",
      "Resend-powered dues notices; exports rate-limited and audit-logged.",
      "Role-based access: flat owners see their dues; committee manages directory and billing.",
    ],
  },
  mr: {
    eyebrow: "सोसायटी वर्कस्पेस",
    title: "महाराष्ट्रातील गृहनिर्माण सोसायटींसाठी — नोटिस, तक्रारी, नोंदी, देयके, ऑडिट, कागदपत्रे आणि सभा.",
    subtitle:
      "सुरक्षित ईमेल साइन-इन, कमिटी परवानग्या, ऑडिट केलेले बदल आणि CSV निर्यात — सर्व काम एका ठिकाणी.",
    stackEyebrow: "वास्तविक MC कामासाठी",
    loginPageTitle: "साइन इन",
    loginHeroTitle: "तुमच्या सोसायटी वर्कस्पेसमध्ये साइन इन करा",
    loginHeroSubtitle:
      "सचिवाने तुमच्या फ्लॅट किंवा कमिटी भूमिकेसाठी जतन केलेला अचूक ईमेल वापरा. परवानग्या त्या नोंदणीवरून आपोआप ठरतात — साइन-इन वेळी वेगळा “role picker” नाही. साइन केलेली HTTP-only सेशन कुकी वापरली जाते (प्रॉडक्शनमध्ये सुरक्षित).",
    loginEmailLabel: "सोसायटीकडे नोंद असलेला ईमेल",
    loginCta: "साइन इन",
    loginCtaPending: "साइन इन होत आहे…",
    loginHelpHint:
      "एका नेटवर्कवरून अयशस्वी प्रयत्न जास्त झाल्यास साइन-इन थोड्या वेळासाठी बंद होऊ शकतो. समस्या सुरू असल्यास तुमच्या MC ने टाकलेला ईमेल पुष्टी करा.",
    stackItems: [
      "प्रॉडक्शनमध्ये रोटेटिंग सिक्रेटसह साइन केलेली सेशन कुकी.",
      "Drizzle सह SQLite (फाइल किंवा Turso).",
      "Resend देय सूचना; निर्यात रेट-मर्यादित आणि ऑडिट-लॉग केलेल्या.",
      "भूमिका-आधारित प्रवेश: सभासद त्यांचे देय पाहतात; कमिटी नोंदी व बिलिंग सांभाळते.",
    ],
  },
  hi: {
    eyebrow: "सोसाइटी वर्कस्पेस",
    title: "महाराष्ट्र CHS संचालन — नोटिस, शिकायत, रजिस्टर, देय, ऑडिट, दस्तावेज़ और मीटिंग।",
    subtitle:
      "सुरक्षित ईमेल साइन-इन, कमिटी अनुमतियाँ, ऑडिटेड बदलाव और CSV एक्सपोर्ट — एक ही जगह।",
    stackEyebrow: "वास्तविक MC कार्य के लिए",
    loginPageTitle: "साइन इन",
    loginHeroTitle: "अपने सोसाइटी वर्कस्पेस में साइन इन करें",
    loginHeroSubtitle:
      "वही ईमेल इस्तेमाल करें जिसे सचिव ने आपके फ्लैट या कमिटी भूमिका के लिए दर्ज किया है। अनुमतियाँ उसी पंजीकरण से अपने आप बनती हैं — साइन-इन पर अलग “role picker” नहीं। HTTP-only साइंड सेशन कुकी उपयोग होती है (प्रोडक्शन में सुरक्षित)।",
    loginEmailLabel: "सोसाइटी के पास दर्ज ईमेल",
    loginCta: "साइन इन",
    loginCtaPending: "साइन इन हो रहा है…",
    loginHelpHint:
      "एक नेटवर्क से बहुत असफल प्रयासों पर साइन-इन अस्थायी रूप से लॉक हो सकता है। समस्या जारी रहने पर अपनी MC से दर्ज ईमेल की पुष्टि कराएँ।",
    stackItems: [
      "प्रोडक्शन में रोटेटिंग सीक्रेट के साइन्ड सेशन कुकी।",
      "Drizzle के साथ SQLite (फ़ाइल या Turso)।",
      "Resend देय सूचनाएँ; एक्सपोर्ट रेट-लिमिटेड और ऑडिट-लॉग्ड।",
      "रोल आधारित पहुँच: सदस्य अपने देय देखते हैं; कमिटी डायरेक्टरी और बिलिंग संभालती है।",
    ],
  },
} satisfies Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    stackEyebrow: string;
    loginPageTitle: string;
    loginHeroTitle: string;
    loginHeroSubtitle: string;
    loginEmailLabel: string;
    loginCta: string;
    loginCtaPending: string;
    loginHelpHint: string;
    stackItems: string[];
  }
>;

export const dashboardWorkspaceCopy = {
  en: {
    registerRecords: "register rows",
    actionItems: "open items",
    records: "records",
    eyebrow: "Society operations",
    liveRegister: "Live society register",
    select: "Select",
    emptyModuleHint:
      "Nothing logged yet in this module. Add the first row above — it saves to the database for your society.",
    tabOverview: "Overview",
    tabOperations: "Operations",
    tabActivity: "Activity",
    tabSettings: "Settings",
    tabExports: "Exports",
    overviewEyebrow: "At a glance",
    overviewMembers: "Members on roll",
    overviewOpenDues: "Open dues notices",
    overviewRegister: "Register rows",
    overviewCurrency: "Reporting currency",
    activityEyebrow: "Audit trail",
    activityEmpty: "Changes from your team will show here with who acted and when.",
    activityRestricted:
      "Detailed activity and exports are limited to committee roles for accountability and data safety.",
    settingsEyebrow: "Society preferences",
    settingsHelp:
      "Fiscal month, default due day, and currency labels for reports. Every save is audited.",
    exportsEyebrow: "Exports",
    exportsHelp:
      "UTF-8 CSV downloads for backups and auditor hand-offs. Each download is logged.",
    exportMembersLabel: "Member directory",
    exportInvoicesLabel: "Dues & invoices",
    exportPaymentsLabel: "Payment allocations & reconciliation",
    exportAuditLabel: "Activity log (up to 5000 rows)",
    download: "Download CSV",
    deleteConfirm: "Delete this register row permanently?",
    editRow: "Edit",
    deleteRow: "Delete",
    saveRow: "Save",
    cancelEdit: "Cancel",
    settingsFiscalMonth: "Fiscal year starts in month (1–12)",
    settingsDueDay: "Default dues due day of month (1–28)",
    settingsCurrency: "Reporting currency (ISO, e.g. INR)",
    settingsNotes: "Internal notes (optional)",
    settingsSave: "Save preferences",
    settingsCommitteeTitle: "Committee & society defaults",
    settingsDuesReminderDays: "Email reminder lead time before due date (1–21 days)",
    settingsOperationalEmailsTitle: "Operational emails (society-wide)",
    settingsOperationalEmailsHint:
      "Defaults for when automated email delivery is enabled. Members can still turn off their own notices under personal preferences.",
    settingsEmailNewNotice: "Email all members when a new notice is added to the register",
    settingsEmailInvoice: "Default to emailing members about new invoices / demands",
    settingsEmailComplaint: "Email managing-committee recipients when a new complaint is logged",
    settingsPersonalNotificationsTitle: "Your notification preferences",
    settingsPersonalNotificationsHelp:
      "Choose what you want in your inbox for this society. Delivery depends on society configuration and email being on file.",
    notifPrefMaintenance: "Maintenance and dues reminders",
    notifPrefNotices: "Society notices and circular-style updates",
    notifPrefInvoices: "Invoices, receipts, and payment acknowledgements",
    notifPrefComplaints: "Updates on complaints you raised or that affect your flat",
    notifPrefVault: "When new documents are published to the vault (rare; off by default)",
    settingsNotifPrefsSave: "Save my notification preferences",
    notifPrefsSaved: "Notification preferences saved",
    settingsRoleMatrixTitle: "Why roles differ here",
    settingsRoleMatrixBody:
      "Residents expect timely notices, transparent dues status, and optional reminders without noise. Office bearers need clear splits: directory and logins with the secretary, invoices and payments with the treasurer, and governance visibility for the chairperson—always with an audit trail. We follow patterns from leading society apps users like granular notifications and document self-service, while avoiding dark patterns such as burying opt-outs or mixing unrelated marketing.",
    recordSaved: "Saved to the society register",
    tabVault: "Vault",
    vaultTitle: "Document vault",
    vaultSubtitle: "By-laws, minutes, NOCs, and AGM packs — committee uploads; all residents can download.",
    vaultDocTitle: "Document title",
    vaultDocCategory: "Category (e.g. minutes, legal, finance)",
    vaultChooseFile: "File",
    vaultUploadBtn: "Upload to vault",
    vaultEmpty: "No documents uploaded yet.",
    vaultDelete: "Delete",
    vaultDownload: "Download",
    vaultPreview: "Preview",
    vaultPreviewClose: "Close preview",
    vaultPreviewUnsupported:
      "Preview is available for PDF and image files. Use download for other types.",
    accessLevelLabel: "Your access",
    accessDescPlatformOperator: "Platform operator (read-only in this society)",
    accessDescAuditor: "Auditor (read-only)",
    accessDescTreasurerReadonly: "Treasurer (read-only)",
    accessDescManagingCommittee: "Managing committee",
    accessDescSecretary:
      "Honorary secretary — membership register & logins, society settings, billing, payments, correspondence, vault, and full operational modules.",
    accessDescChairperson:
      "Chairperson — governance & oversight: notices, meetings, audit tracking, documents, vendors, complaints; society settings; read all dues; no billing mutations, payment recording, or directory changes.",
    accessDescTreasurerFinance:
      "Treasurer — maintenance demands, invoices, payment recording, finance & audit exports, audit checklist rows; no directory changes or society-wide settings.",
    accessDescCommitteeMember:
      "Committee member — operational liaison: notices, complaints, vendors, meetings, document tracker; read dues & vault; no billing mutations, payments, CSV exports, or activity log.",
    accessDescMember: "Member / owner",
    accessDescTenant: "Tenant / renter",
    accessDescDefault: "Workspace access",
    membersDirectoryReadOnlyNote:
      "Only the honorary secretary can add, remove, or change login accounts in this membership directory. Other managing committee roles can review the list below.",
    settingsTabLocked:
      "Only the secretary or chairperson can change these preferences. Contact them if something needs updating.",
    exportsTabLocked:
      "CSV exports are reserved for managing committee, finance, and audit roles. Your login can still use Operations and the document vault as permitted.",
    navAriaLabel: "Society workspace navigation",
    navMobileOpen: "Open menu",
    navMobileClose: "Close menu",
    workspaceHeaderEyebrow: "Workspace",
    shortcutQuickLinks: "Quick links",
    shortcutBillingTitle: "Dues & billing",
    shortcutBillingDesc: "Invoices, collected amounts, demo gateway checkout, and treasurer tools.",
    shortcutRegistersTitle: "Operational registers",
    shortcutRegistersDesc: "Notices, complaints, vendors, meetings, and the live modules your role can edit.",
    shortcutNoticesTitle: "Recent notices",
    shortcutNoNotices: "No notices in the register yet.",
    shortcutVaultTitle: "Document vault",
    shortcutVaultDesc: "Committee uploads with scan status; PDF/image preview for residents.",
    shortcutDirectoryTitle: "Member directory",
    shortcutDirectoryDesc: "Flat labels, roles, and directory actions permitted for your login.",
    shortcutActivityTitle: "Activity log",
    shortcutExportsTitle: "Exports & CSV",
    shortcutExportsDesc: "Auditor-friendly downloads when your role allows.",
    paymentHistoryHeading: "Payment allocations",
    paymentHistoryEmpty: "No payment rows recorded for this notice yet.",
    paymentHistoryPaid: "Paid",
    paymentHistoryRecordedBy: "Recorded by",
    registerFilterStatus: "Filter by status",
    registerFilterAll: "All statuses",
    registerSearchLabel: "Search register",
    registerSearchPlaceholder: "Title or details…",
  },
  mr: {
    registerRecords: "नोंदी",
    actionItems: "प्रलंबित",
    records: "नोंदी",
    eyebrow: "सोसायटी ऑपरेशन्स",
    liveRegister: "लाइव्ह नोंदवही",
    select: "निवडा",
    emptyModuleHint:
      "या मॉड्यूलमध्ये अद्याप काही नाही. वरील फॉर्मने पहिली नोंद जोडा — ती डेटाबेसमध्ये जतन होते.",
    tabOverview: "विहंगावलोकन",
    tabOperations: "ऑपरेशन्स",
    tabActivity: "क्रियाकलाप",
    tabSettings: "सेटिंग्स",
    tabExports: "निर्यात",
    overviewEyebrow: "एक दृष्टिक्षेपात",
    overviewMembers: "नोंदी असलेले सभासद",
    overviewOpenDues: "प्रलंबित देय नोटिस",
    overviewRegister: "नोंदी वही",
    overviewCurrency: "अहवाल चलन",
    activityEyebrow: "ऑडिट मार्ग",
    activityEmpty: "कमिटीकडून केलेले बदल इथे दिसतील.",
    activityRestricted: "तपशीलवार क्रियाकलाप केवळ कमिटीसाठी.",
    settingsEyebrow: "सोसायटी प्राधान्ये",
    settingsHelp: "प्रत्येक जतन ऑडिट केले जातೆ.",
    exportsEyebrow: "निर्यात",
    exportsHelp: "प्रत्येक डाउनलोड नोंदला जातो.",
    exportMembersLabel: "सभासद नोंदी",
    exportInvoicesLabel: "देयके व बिले",
    exportPaymentsLabel: "देय वाटप व समन्वय",
    exportAuditLabel: "क्रियाकलाप लॉग",
    download: "CSV डाउनलोड",
    deleteConfirm: "ही नोंद कायमस्वरूपी हटवायची?",
    editRow: "संपादन",
    deleteRow: "हटवा",
    saveRow: "जतन",
    cancelEdit: "रद्द",
    settingsFiscalMonth: "आर्थिक वर्ष सुरू होण्याचा महिना (1–12)",
    settingsDueDay: "पूर्वनिर्धारित देय दिवस (1–28)",
    settingsCurrency: "चलन कोड (उदा. INR)",
    settingsNotes: "अंतर्गत नोंदी (ऐच्छिक)",
    settingsSave: "जतन करा",
    settingsCommitteeTitle: "समिती व सोसायटी पूर्वनिर्धारित",
    settingsDuesReminderDays: "देय तारखेपूर्वी ईमेल आठवण (1–21 दिवस)",
    settingsOperationalEmailsTitle: "ऑपरेशनल ईमेल (सोसायटी पातळी)",
    settingsOperationalEmailsHint:
      "स्वयंचलित ईमेल सुरू असताना पूर्वनिर्धारित. सभासद त्यांच्या वैयक्तिक प्राधान्यांत नोटिस बंद करू शकतात.",
    settingsEmailNewNotice: "नोंदवहीत नवीन नोटिस जोडल्यावर सर्व सभासदांना ईमेल",
    settingsEmailInvoice: "नवीन इनव्हॉइस / मागणीवर सभासदांना ईमेल करणे पूर्वनिर्धारित",
    settingsEmailComplaint: "नवीन तक्रार नोंदल्यावर व्यवस्थापिका समितीला ईमेल",
    settingsPersonalNotificationsTitle: "तुमची सूचना प्राधान्ये",
    settingsPersonalNotificationsHelp:
      "या सोसायटीसाठी तुम्हाला काय ईमेल हवे ते निवडा. पाठवणी सोसायटी सेटअप व ईमेल उपलब्धतेवर अवलंबून.",
    notifPrefMaintenance: "मेंटेनन्स व देय आठवणी",
    notifPrefNotices: "सोसायटी नोटिस व परिपत्रके",
    notifPrefInvoices: "चालाने, पावत्या व देय पावती",
    notifPrefComplaints: "तुमच्या किंवा फ्लॅटसंबंधी तक्रारींचे अपडेट",
    notifPrefVault: "वॉल्टमध्ये नवीन कागदपत्रे प्रकाशित झाल्यावर (डीफॉल्ट बंद)",
    settingsNotifPrefsSave: "माझी सूचना प्राधान्ये जतन करा",
    notifPrefsSaved: "सूचना प्राधान्ये जतन केली",
    settingsRoleMatrixTitle: "भूमिका वेगवेगळ्या का आहेत",
    settingsRoleMatrixBody:
      "सभासदांना वेळेवर नोटिस, स्पष्ट देय स्थिती आणि गरजेशिवाय आठवणी हव्या असतात. पदाधिकार्‍यांना स्पष्ट विभागणी हवी: नोंदवही व लॉगिन सचिवाकडे, चालाने व देय खजिनदाराकडे, व अध्यक्षांना शासन दृश्यता—नेहमी ऑडिट मार्गासह. आम्ही अग्रगण्य अ‍ॅप्समधील धर्ती (तपशीलवार सूचना व स्वयंसेवी कागदपत्रे) अनुसरतो; ऑप्ट-आउट लपवणे किंवा विपणन मिसळणे टाळतो.",
    recordSaved: "सोसायटी नोंदवहीत जतन केले",
    tabVault: "वॉल्ट",
    vaultTitle: "कागदपत्र वॉल्ट",
    vaultSubtitle: "बायलॉज, मिनिट्स, NOC, AGM पॅक — कमिटी अपलोड; सर्वांना डाउनलोड.",
    vaultDocTitle: "कागदपत्र शीर्षक",
    vaultDocCategory: "वर्ग (उदा. मिनिट्स, कायदेशीर, वित्त)",
    vaultChooseFile: "फाइल",
    vaultUploadBtn: "वॉल्टमध्ये अपलोड",
    vaultEmpty: "अद्याप कागदपत्र नाहीत.",
    vaultDelete: "हटवा",
    vaultDownload: "डाउनलोड",
    vaultPreview: "पूर्वावलोकन",
    vaultPreviewClose: "पूर्वावलोकन बंद करा",
    vaultPreviewUnsupported:
      "फक्त PDF आणि प्रतिमांसाठी पूर्वावलोकन. इतर प्रकारांसाठी डाउनलोड वापरा.",
    accessLevelLabel: "तुमचा प्रवेश",
    accessDescPlatformOperator: "प्लॅटफॉर्म ऑपरेटर (या सोसायटीत केवळ वाचन)",
    accessDescAuditor: "ऑडिटर (फक्त वाचन)",
    accessDescTreasurerReadonly: "खजिनदार (फक्त वाचन)",
    accessDescManagingCommittee: "व्यवस्थापिका समिती",
    accessDescSecretary:
      "मानद सचिव — सभासद नोंदवही व लॉगिन, सोसायटी सेटिंग्स, बिलिंग, देय नोंद, पत्रव्यवहार, वॉल्ट आणि संपूर्ण ऑपरेशनल मॉड्यूल्स.",
    accessDescChairperson:
      "अध्यक्ष — शासन व देखरेख: नोटिस, सभा, ऑडिट ट्रॅकिंग, कागदपत्रे, विक्रेते, तक्रारी; सोसायटी सेटिंग्स; सर्व देय वाचन; बिलिंग नोंदी, देय नोंद किंवा नोंदवही बदल नाहीत.",
    accessDescTreasurerFinance:
      "खजिनदार — मेंटेनन्स मागण्या, इनव्हॉइस, देय नोंद, वित्त व ऑडिट निर्यात, ऑडिट चेकलिस्ट; नोंदवही बदल किंवा सोसायटी सेटिंग्स नाहीत.",
    accessDescCommitteeMember:
      "समिती सदस्य — ऑपरेशनल: नोटिस, तक्रारी, विक्रेते, सभा, दस्तऐवज ट्रॅकर; देय व वॉल्ट वाचन; बिलिंग बदल, देय नोंद, CSV निर्यात किंवा क्रियाकलाप लॉग नाही.",
    accessDescMember: "सभासद / मालक",
    accessDescTenant: "भाडेकरू (किरायेदार)",
    accessDescDefault: "वर्कस्पेस प्रवेश",
    membersDirectoryReadOnlyNote:
      "या सदस्य नोंदवहीत लॉगिन जोडणे, काढणे किंवा बदलणे फक्त मानद सचिव करू शकतात. इतर समिती सदस्य खालील यादी पाहू शकतात.",
    settingsTabLocked:
      "ही प्राधान्ये फक्त सचिव किंवा अध्यक्ष बदलू शकतात. अपडेटसाठी त्यांच्याशी संपर्क साधा.",
    exportsTabLocked:
      "CSV निर्यात फक्त कमिटी, वित्त व ऑडिट भूमिकांसाठी आहे. तुमच्या लॉगिननुसार ऑपरेशन्स व वॉल्ट उपलब्ध आहेत.",
    navAriaLabel: "सोसायटी वर्कस्पेस नेव्हिगेशन",
    navMobileOpen: "मेनू उघडा",
    navMobileClose: "मेनू बंद करा",
    workspaceHeaderEyebrow: "वर्कस्पेस",
    shortcutQuickLinks: "द्रुत दुवे",
    shortcutBillingTitle: "देयके व बिलिंग",
    shortcutBillingDesc: "चालाने, गोळा केलेली रक्कम, डेमो चेकआउट व खजिनदार साधने.",
    shortcutRegistersTitle: "ऑपरेशनल नोंदव्या",
    shortcutRegistersDesc: "नोटिस, तक्रारी, विक्रेते, सभा आणि तुमच्या भूमिकेनुसार संपादन.",
    shortcutNoticesTitle: "अलीकडील नोटिस",
    shortcutNoNotices: "अद्याप नोंदवहीत नोटिस नाहीत.",
    shortcutVaultTitle: "कागदपत्र वॉल्ट",
    shortcutVaultDesc: "कमिटी अपलोड व स्कॅन स्थिती; PDF/प्रतिमा पूर्वावलोकन.",
    shortcutDirectoryTitle: "सभासद नोंदी",
    shortcutDirectoryDesc: "फ्लॅट, भूमिका आणि तुमच्या लॉगिननुसार संपर्क.",
    shortcutActivityTitle: "क्रियाकलाप लॉग",
    shortcutExportsTitle: "निर्यात व CSV",
    shortcutExportsDesc: "भूमिका अनुमती असेल तेव्हा ऑडिटसाठी डाउनलोड.",
    paymentHistoryHeading: "देय वाटप",
    paymentHistoryEmpty: "अद्याप या नोटिससाठी देय नोंद नाही.",
    paymentHistoryPaid: "देय",
    paymentHistoryRecordedBy: "नोंद करणारे",
    registerFilterStatus: "स्थितीनुसार गाळा",
    registerFilterAll: "सर्व स्थिती",
    registerSearchLabel: "नोंदी शोधा",
    registerSearchPlaceholder: "शीर्षक किंवा तपशील…",
  },
  hi: {
    registerRecords: "रजिस्टर पंक्तियाँ",
    actionItems: "खुले आइटम",
    records: "रिकॉर्ड",
    eyebrow: "सोसाइटी संचालन",
    liveRegister: "लाइव रजिस्टर",
    select: "चुनें",
    emptyModuleHint:
      "इस मॉड्यूल में अभी कुछ नहीं है। ऊपर फॉर्म से पहली एंट्री जोड़ें — यह आपकी सोसाइटी के डेटाबेस में सेव होगी।",
    tabOverview: "ओवरव्यू",
    tabOperations: "ऑपरेशन्स",
    tabActivity: "गतिविधि",
    tabSettings: "सेटिंग्स",
    tabExports: "एक्सपोर्ट",
    overviewEyebrow: "एक नज़र में",
    overviewMembers: "सदस्य सूची",
    overviewOpenDues: "खुले बकाया नोटिस",
    overviewRegister: "रजिस्टर पंक्तियाँ",
    overviewCurrency: "रिपोर्टिंग मुद्रा",
    activityEyebrow: "ऑडिट ट्रेल",
    activityEmpty: "कमिटी द्वारा किए गए बदलाव यहाँ दिखेंगे।",
    activityRestricted: "विस्तार गतिविधि केवल कमिटी के लिए।",
    settingsEyebrow: "सोसाइटी प्राथमिकताएँ",
    settingsHelp: "हर सेव ऑडिट होता है।",
    exportsEyebrow: "एक्सपोर्ट",
    exportsHelp: "हर डाउनलोड लॉग होता है।",
    exportMembersLabel: "सदस्य निर्देशिका",
    exportInvoicesLabel: "देय व चालान",
    exportPaymentsLabel: "भुगतान आवंटन व समन्वय",
    exportAuditLabel: "गतिविधि लॉग",
    download: "CSV डाउनलोड",
    deleteConfirm: "यह पंक्ति स्थायी रूप से हटाएँ?",
    editRow: "संपादन",
    deleteRow: "हटाएँ",
    saveRow: "सेव",
    cancelEdit: "रद्द",
    settingsFiscalMonth: "वित्तीय वर्ष प्रारंभ माह (1–12)",
    settingsDueDay: "डिफ़ॉल्ट देय दिन (1–28)",
    settingsCurrency: "मुद्रा कोड (जैसे INR)",
    settingsNotes: "आंतरिक नोट्स (वैकल्पिक)",
    settingsSave: "सेव करें",
    settingsCommitteeTitle: "कमिटी और सोसाइटी डिफ़ॉल्ट",
    settingsDuesReminderDays: "देय तिथि से पहले ईमेल रिमाइंडर (1–21 दिन)",
    settingsOperationalEmailsTitle: "ऑपरेशनल ईमेल (सोसाइटी स्तर)",
    settingsOperationalEmailsHint:
      "जब ऑटोमेटेड ईमेल चालू हो तब डिफ़ॉल्ट। सदस्य व्यक्तिगत प्राथमिकताओं में नोटिस बंद कर सकते हैं।",
    settingsEmailNewNotice: "रजिस्टर में नया नोटिस जोड़ने पर सभी सदस्यों को ईमेल",
    settingsEmailInvoice: "नए चालान/मांग पर सदस्यों को ईमेल डिफ़ॉल्ट",
    settingsEmailComplaint: "नई शिकायत दर्ज होने पर प्रबंध समिति को ईमेल",
    settingsPersonalNotificationsTitle: "आपकी सूचना प्राथमिकताएँ",
    settingsPersonalNotificationsHelp:
      "इस सोसाइटी के लिए इनबॉक्स में क्या चाहिए चुनें। डिलीवरी सेटअप और दर्ज ईमेल पर निर्भर है।",
    notifPrefMaintenance: "मेंटेनेंस और बकाया रिमाइंडर",
    notifPrefNotices: "सोसाइटी नोटिस और सर्कुलर",
    notifPrefInvoices: "चालान, रसीदें और भुगतान पावती",
    notifPrefComplaints: "आपकी या फ्लैट से जुड़ी शिकायतों के अपडेट",
    notifPrefVault: "वॉल्ट में नए दस्तावेज़ प्रकाशित होने पर (डिफ़ॉल्ट बंद)",
    settingsNotifPrefsSave: "मेरी सूचना प्राथमिकताएँ सेव करें",
    notifPrefsSaved: "सूचना प्राथमिकताएँ सेव हुईं",
    settingsRoleMatrixTitle: "भूमिकाएँ अलग क्यों हैं",
    settingsRoleMatrixBody:
      "सदस्यों को समय पर नोटिस, स्पष्ट बकाया स्थिति और बिना शोर याद दिलाना पसंद है। पदाधिकारियों को स्पष्ट बंटवारा चाहिए: रजिस्टर व लॉगिन सचिव के पास, चालान व भुगतान कोषाध्यक्ष के पास, और अध्यक्ष के लिए शासन दृश्यता—हमेशा ऑडिट ट्रेल के साथ। हम अग्रणी ऐप्स के पैटर्न (ग्रैनुलर नोटिफिकेशन, दस्तावेज़ सेल्फ-सर्व) अपनाते हैं और ऑप्ट-आउट छिपाना या विपणन मिलाना जैसे अंधेरे पैटर्न से बचते हैं।",
    recordSaved: "सोसाइटी रजिस्टर में सेव हो गया",
    tabVault: "वॉल्ट",
    vaultTitle: "दस्तावेज़ वॉल्ट",
    vaultSubtitle: "बायलॉज, मिनट, NOC, AGM पैक — कमिटी अपलोड; सभी डाउनलोड कर सकते हैं।",
    vaultDocTitle: "दस्तावेज़ शीर्षक",
    vaultDocCategory: "श्रेणी (जैसे मिनट, कानूनी, वित्त)",
    vaultChooseFile: "फ़ाइल",
    vaultUploadBtn: "वॉल्ट में अपलोड",
    vaultEmpty: "अभी कोई दस्तावेज़ नहीं।",
    vaultDelete: "हटाएँ",
    vaultDownload: "डाउनलोड",
    vaultPreview: "पूर्वावलोकन",
    vaultPreviewClose: "पूर्वावलोकन बंद करें",
    vaultPreviewUnsupported:
      "पूर्वावलोकन केवल PDF और छवि फ़ाइलों के लिए। अन्य प्रकारों के लिए डाउनलोड करें।",
    accessLevelLabel: "आपकी पहुँच",
    accessDescPlatformOperator: "प्लेटफ़ॉर्म ऑपरेटर (इस सोसाइटी में केवल पढ़ने)",
    accessDescAuditor: "ऑडिटर (केवल पढ़ने)",
    accessDescTreasurerReadonly: "कोषाध्यक्ष (केवल पढ़ने)",
    accessDescManagingCommittee: "प्रबंध समिति",
    accessDescSecretary:
      "मानद सचिव — सदस्य रजिस्टर व लॉगिन, सोसाइटी सेटिंग्स, बिलिंग, भुगतान दर्ज, पत्राचार, वॉल्ट और पूर्ण परिचालन मॉड्यूल।",
    accessDescChairperson:
      "अध्यक्ष — शासन व निगरानी: नोटिस, बैठकें, ऑडिट ट्रैकिंग, दस्तावेज़, वेंडर, शिकायतें; सोसाइटी सेटिंग्स; सभी देय पढ़ना; बिल प्रविष्टि, भुगतान या रजिस्टर बदलाव नहीं।",
    accessDescTreasurerFinance:
      "कोषाध्यक्ष — मेंटेनेंस मांग, चालान, भुगतान दर्ज, वित्त व ऑडिट एक्सपोर्ट, ऑडिट चेकलिस्ट; रजिस्टर बदलाव या सोसाइटी सेटिंग्स नहीं।",
    accessDescCommitteeMember:
      "समिति सदस्य — परिचालन: नोटिस, शिकायतें, वेंडर, बैठकें, दस्तावेज़ ट्रैकर; देय व वॉल्ट पढ़ना; बिल बदलाव, भुगतान, CSV एक्सपोर्ट या गतिविधि लॉग नहीं।",
    accessDescMember: "सदस्य / मालिक",
    accessDescTenant: "किरायेदार / टेनेंट",
    accessDescDefault: "वर्कस्पेस पहुँच",
    membersDirectoryReadOnlyNote:
      "इस सदस्य निर्देशिका में लॉगिन जोड़ना, हटाना या बदलना केवल मानद सचिव कर सकता है। अन्य समिति सदस्य नीचे सूची देख सकते हैं।",
    settingsTabLocked:
      "ये preferences केवल सचिव या अध्यक्ष बदल सकते हैं। अपडेट के लिए उनसे संपर्क करें।",
    exportsTabLocked:
      "CSV एक्सपोर्ट कमेटी, वित्त और ऑडिट भूमिकाओं के लिए हैं। आपका लॉगिन ऑपरेशन्स और डॉक्युमेंट वॉल्ट जैसा अनुमत हो वैसा उपयोग कर सकता है।",
    navAriaLabel: "सोसाइटी वर्कस्पेस नेविगेशन",
    navMobileOpen: "मेनू खोलें",
    navMobileClose: "मेनू बंद करें",
    workspaceHeaderEyebrow: "वर्कस्पेस",
    shortcutQuickLinks: "त्वरित लिंक",
    shortcutBillingTitle: "देय व बिलिंग",
    shortcutBillingDesc: "चालान, संग्रह, डेमो चेकआउट व कोषाध्यक्ष उपकरण।",
    shortcutRegistersTitle: "परिचालन रजिस्टर",
    shortcutRegistersDesc: "नोटिस, शिकायतें, वेंडर, बैठकें — आपकी भूमिका अनुसार।",
    shortcutNoticesTitle: "हाल की नोटिस",
    shortcutNoNotices: "अभी कोई नोटिस नहीं।",
    shortcutVaultTitle: "दस्तावेज़ वॉल्ट",
    shortcutVaultDesc: "कमिटी अपलोड व स्कैन स्थिति; PDF/छवि पूर्वावलोकन।",
    shortcutDirectoryTitle: "सदस्य निर्देशिका",
    shortcutDirectoryDesc: "फ्लैट, भूमिकाएँ व आपकी अनुमति अनुसार संपर्क।",
    shortcutActivityTitle: "गतिविधि लॉग",
    shortcutExportsTitle: "एक्सपोर्ट व CSV",
    shortcutExportsDesc: "भूमिका अनुमत हो तो ऑडिट डाउनलोड।",
    paymentHistoryHeading: "भुगतान आवंटन",
    paymentHistoryEmpty: "इस नोटिस के लिए अभी कोई भुगतान पंक्ति नहीं।",
    paymentHistoryPaid: "भुगतान",
    paymentHistoryRecordedBy: "दर्ज करने वाले",
    registerFilterStatus: "स्थिति से फ़िल्टर",
    registerFilterAll: "सभी स्थितियाँ",
    registerSearchLabel: "रजिस्टर खोजें",
    registerSearchPlaceholder: "शीर्षक या विवरण…",
  },
} satisfies Record<
  Locale,
  {
    registerRecords: string;
    actionItems: string;
    records: string;
    eyebrow: string;
    liveRegister: string;
    select: string;
    emptyModuleHint: string;
    tabOverview: string;
    tabOperations: string;
    tabActivity: string;
    tabSettings: string;
    tabExports: string;
    tabVault: string;
    vaultTitle: string;
    vaultSubtitle: string;
    vaultDocTitle: string;
    vaultDocCategory: string;
    vaultChooseFile: string;
    vaultUploadBtn: string;
    vaultEmpty: string;
    vaultDelete: string;
    vaultDownload: string;
    vaultPreview: string;
    vaultPreviewClose: string;
    vaultPreviewUnsupported: string;
    accessLevelLabel: string;
    accessDescPlatformOperator: string;
    accessDescAuditor: string;
    accessDescTreasurerReadonly: string;
    accessDescManagingCommittee: string;
    accessDescSecretary: string;
    accessDescChairperson: string;
    accessDescTreasurerFinance: string;
    accessDescCommitteeMember: string;
    accessDescMember: string;
    accessDescTenant: string;
    accessDescDefault: string;
    membersDirectoryReadOnlyNote: string;
    settingsTabLocked: string;
    exportsTabLocked: string;
    overviewEyebrow: string;
    overviewMembers: string;
    overviewOpenDues: string;
    overviewRegister: string;
    overviewCurrency: string;
    activityEyebrow: string;
    activityEmpty: string;
    activityRestricted: string;
    settingsEyebrow: string;
    settingsHelp: string;
    exportsEyebrow: string;
    exportsHelp: string;
    exportMembersLabel: string;
    exportInvoicesLabel: string;
    exportPaymentsLabel: string;
    exportAuditLabel: string;
    download: string;
    deleteConfirm: string;
    editRow: string;
    deleteRow: string;
    saveRow: string;
    cancelEdit: string;
    settingsFiscalMonth: string;
    settingsDueDay: string;
    settingsCurrency: string;
    settingsNotes: string;
    settingsSave: string;
    settingsCommitteeTitle: string;
    settingsDuesReminderDays: string;
    settingsOperationalEmailsTitle: string;
    settingsOperationalEmailsHint: string;
    settingsEmailNewNotice: string;
    settingsEmailInvoice: string;
    settingsEmailComplaint: string;
    settingsPersonalNotificationsTitle: string;
    settingsPersonalNotificationsHelp: string;
    notifPrefMaintenance: string;
    notifPrefNotices: string;
    notifPrefInvoices: string;
    notifPrefComplaints: string;
    notifPrefVault: string;
    settingsNotifPrefsSave: string;
    notifPrefsSaved: string;
    settingsRoleMatrixTitle: string;
    settingsRoleMatrixBody: string;
    recordSaved: string;
    navAriaLabel: string;
    navMobileOpen: string;
    navMobileClose: string;
    workspaceHeaderEyebrow: string;
    shortcutQuickLinks: string;
    shortcutBillingTitle: string;
    shortcutBillingDesc: string;
    shortcutRegistersTitle: string;
    shortcutRegistersDesc: string;
    shortcutNoticesTitle: string;
    shortcutNoNotices: string;
    shortcutVaultTitle: string;
    shortcutVaultDesc: string;
    shortcutDirectoryTitle: string;
    shortcutDirectoryDesc: string;
    shortcutActivityTitle: string;
    shortcutExportsTitle: string;
    shortcutExportsDesc: string;
    paymentHistoryHeading: string;
    paymentHistoryEmpty: string;
    paymentHistoryPaid: string;
    paymentHistoryRecordedBy: string;
    registerFilterStatus: string;
    registerFilterAll: string;
    registerSearchLabel: string;
    registerSearchPlaceholder: string;
  }
>;

const MANAGING_COMMITTEE_ROLE_IDS = new Set([
  "secretary",
  "committee",
  "chairperson",
  "treasurer",
]);

/** Localized line shown on the dashboard header card for the signed-in `members.role`. */
export function dashboardAccessDescription(locale: Locale, role: string): string {
  const c = dashboardWorkspaceCopy[locale];
  if (role === "platform_admin") return c.accessDescPlatformOperator;
  if (role === "auditor") return c.accessDescAuditor;
  if (role === "treasurer_readonly") return c.accessDescTreasurerReadonly;
  if (role === "tenant") return c.accessDescTenant;
  if (role === "member") return c.accessDescMember;
  if (role === "secretary") return c.accessDescSecretary;
  if (role === "chairperson") return c.accessDescChairperson;
  if (role === "treasurer") return c.accessDescTreasurerFinance;
  if (role === "committee") return c.accessDescCommitteeMember;
  if (MANAGING_COMMITTEE_ROLE_IDS.has(role)) return c.accessDescManagingCommittee;
  return c.accessDescDefault;
}

export const dashboardModuleCopy: Record<
  Locale,
  Record<
    string,
    {
      title: string;
      summary: string;
      actionLabel: string;
      fields: string[];
      options: string[];
    }
  >
> = {
  en: {
    notices: {
      title: "Notices",
      summary: "Publish AGM, SGM, repair, payment, and compliance notices.",
      actionLabel: "Create notice",
      fields: ["Notice title", "Audience or date", "Status"],
      options: ["Draft", "Published", "Archived"],
    },
    complaints: {
      title: "Complaints",
      summary: "Track leakage, lift, parking, security, housekeeping, and repair complaints.",
      actionLabel: "Log complaint",
      fields: ["Complaint", "Flat or area", "Status"],
      options: ["Open", "In progress", "Resolved"],
    },
    members: {
      title: "Members",
      summary: "Maintain flat, member, nominee, tenant, vehicle, and contact records.",
      actionLabel: "Add member",
      fields: ["Member name", "Flat and wing", "Record status"],
      options: ["Owner", "Tenant", "Nominee pending"],
    },
    vendors: {
      title: "Vendors",
      summary: "Manage AMC vendors, housekeeping, security, plumbers, electricians, and emergency contacts.",
      actionLabel: "Add vendor",
      fields: ["Vendor name", "Service type", "Status"],
      options: ["Active", "Review due", "Inactive"],
    },
    billing: {
      title: "Billing and dues",
      summary: "Create maintenance bills, track dues, and prepare defaulter recovery files.",
      actionLabel: "Create bill",
      fields: ["Bill or dues title", "Amount and period", "Status"],
      options: ["Unpaid", "Part paid", "Paid", "Recovery"],
    },
    audit: {
      title: "Audit checklist",
      summary: "Prepare ledgers, vouchers, bank statements, registers, and AGM audit packs.",
      actionLabel: "Add audit item",
      fields: ["Audit item", "Owner or period", "Status"],
      options: ["Pending", "Ready", "Reviewed"],
    },
    documents: {
      title: "Document vault",
      summary: "Track conveyance, registration, bye-laws, structural audit, insurance, and meeting records.",
      actionLabel: "Add document",
      fields: ["Document name", "Category", "Status"],
      options: ["Available", "Missing", "Review needed"],
    },
    meetings: {
      title: "Meetings and elections",
      summary: "Plan AGM, SGM, committee meetings, election timelines, notices, and minutes.",
      actionLabel: "Schedule item",
      fields: ["Meeting or election item", "Date or owner", "Status"],
      options: ["Planned", "Notice sent", "Completed"],
    },
  },
  mr: {
    notices: {
      title: "नोटिस",
      summary: "AGM, SGM, दुरुस्ती, पेमेंट आणि अनुपालन नोटिस प्रकाशित करा.",
      actionLabel: "नोटिस तयार करा",
      fields: ["नोटिस शीर्षक", "प्रेक्षक किंवा तारीख", "स्थिती"],
      options: ["मसुदा", "प्रकाशित", "संग्रहित"],
    },
    complaints: {
      title: "तक्रारी",
      summary: "गळती, लिफ्ट, पार्किंग, सुरक्षा, हाऊसकीपिंग आणि दुरुस्ती तक्रारी ट्रॅक करा.",
      actionLabel: "तक्रार नोंदवा",
      fields: ["तक्रार", "फ्लॅट किंवा क्षेत्र", "स्थिती"],
      options: ["उघडी", "प्रगतीत", "सोडवली"],
    },
    members: {
      title: "सभासद",
      summary: "फ्लॅट, सभासद, नामनिर्देशित, भाडेकरू, वाहन आणि संपर्क नोंदी ठेवा.",
      actionLabel: "सभासद जोडा",
      fields: ["सभासद नाव", "फ्लॅट आणि विंग", "रेकॉर्ड स्थिती"],
      options: ["मालक", "भाडेकरू", "नामनिर्देशन प्रलंबित"],
    },
    vendors: {
      title: "विक्रेते",
      summary: "AMC विक्रेते, हाऊसकीपिंग, सुरक्षा, प्लंबर, इलेक्ट्रिशियन आणि आपत्कालीन संपर्क सांभाळा.",
      actionLabel: "विक्रेता जोडा",
      fields: ["विक्रेता नाव", "सेवा प्रकार", "स्थिती"],
      options: ["सक्रिय", "पुनरावलोकन बाकी", "निष्क्रिय"],
    },
    billing: {
      title: "बिलिंग आणि थकबाकी",
      summary: "मेंटेनन्स बिले तयार करा, थकबाकी ट्रॅक करा आणि वसुली फाइल तयार करा.",
      actionLabel: "बिल तयार करा",
      fields: ["बिल किंवा थकबाकी शीर्षक", "रक्कम आणि कालावधी", "स्थिती"],
      options: ["न भरलेले", "अंशतः भरलेले", "भरलेले", "वसुली"],
    },
    audit: {
      title: "ऑडिट चेकलिस्ट",
      summary: "लेजर, व्हाउचर, बँक स्टेटमेंट, रजिस्टर आणि AGM ऑडिट पॅक तयार करा.",
      actionLabel: "ऑडिट आयटम जोडा",
      fields: ["ऑडिट आयटम", "मालक किंवा कालावधी", "स्थिती"],
      options: ["प्रलंबित", "तयार", "तपासलेले"],
    },
    documents: {
      title: "कागदपत्र वॉल्ट",
      summary: "कन्व्हेअन्स, नोंदणी, बायलॉज, स्ट्रक्चरल ऑडिट, विमा आणि सभा नोंदी ट्रॅक करा.",
      actionLabel: "कागदपत्र जोडा",
      fields: ["कागदपत्र नाव", "वर्ग", "स्थिती"],
      options: ["उपलब्ध", "गहाळ", "तपासणी आवश्यक"],
    },
    meetings: {
      title: "सभा आणि निवडणुका",
      summary: "AGM, SGM, समिती सभा, निवडणूक टाइमलाइन, नोटिस आणि मिनिट्स योजना करा.",
      actionLabel: "आयटम शेड्यूल करा",
      fields: ["सभा किंवा निवडणूक आयटम", "तारीख किंवा जबाबदार", "स्थिती"],
      options: ["नियोजित", "नोटिस पाठवली", "पूर्ण"],
    },
  },
  hi: {
    notices: {
      title: "नोटिस",
      summary: "AGM, SGM, मरम्मत, भुगतान और कंप्लायंस नोटिस प्रकाशित करें.",
      actionLabel: "नोटिस बनाएं",
      fields: ["नोटिस शीर्षक", "दर्शक या तारीख", "स्थिति"],
      options: ["ड्राफ्ट", "प्रकाशित", "आर्काइव"],
    },
    complaints: {
      title: "शिकायतें",
      summary: "लीकेज, लिफ्ट, पार्किंग, सुरक्षा, हाउसकीपिंग और मरम्मत शिकायतें ट्रैक करें.",
      actionLabel: "शिकायत दर्ज करें",
      fields: ["शिकायत", "फ्लैट या क्षेत्र", "स्थिति"],
      options: ["ओपन", "प्रगति में", "सुलझी"],
    },
    members: {
      title: "सदस्य",
      summary: "फ्लैट, सदस्य, नॉमिनी, किरायेदार, वाहन और संपर्क रिकॉर्ड बनाए रखें.",
      actionLabel: "सदस्य जोड़ें",
      fields: ["सदस्य नाम", "फ्लैट और विंग", "रिकॉर्ड स्थिति"],
      options: ["मालिक", "किरायेदार", "नॉमिनेशन लंबित"],
    },
    vendors: {
      title: "वेंडर",
      summary: "AMC वेंडर, हाउसकीपिंग, सुरक्षा, प्लंबर, इलेक्ट्रिशियन और इमरजेंसी संपर्क संभालें.",
      actionLabel: "वेंडर जोड़ें",
      fields: ["वेंडर नाम", "सेवा प्रकार", "स्थिति"],
      options: ["सक्रिय", "समीक्षा बाकी", "निष्क्रिय"],
    },
    billing: {
      title: "बिलिंग और बकाया",
      summary: "मेंटेनेंस बिल बनाएं, बकाया ट्रैक करें और रिकवरी फाइल तैयार करें.",
      actionLabel: "बिल बनाएं",
      fields: ["बिल या बकाया शीर्षक", "राशि और अवधि", "स्थिति"],
      options: ["अदत्त", "आंशिक भुगतान", "भुगतान", "रिकवरी"],
    },
    audit: {
      title: "ऑडिट चेकलिस्ट",
      summary: "लेजर, वाउचर, बैंक स्टेटमेंट, रजिस्टर और AGM ऑडिट पैक तैयार करें.",
      actionLabel: "ऑडिट आइटम जोड़ें",
      fields: ["ऑडिट आइटम", "मालिक या अवधि", "स्थिति"],
      options: ["लंबित", "तैयार", "समीक्षित"],
    },
    documents: {
      title: "दस्तावेज वॉल्ट",
      summary: "कन्वेयंस, रजिस्ट्रेशन, बायलॉज, स्ट्रक्चरल ऑडिट, बीमा और मीटिंग रिकॉर्ड ट्रैक करें.",
      actionLabel: "दस्तावेज जोड़ें",
      fields: ["दस्तावेज नाम", "श्रेणी", "स्थिति"],
      options: ["उपलब्ध", "मिसिंग", "समीक्षा जरूरी"],
    },
    meetings: {
      title: "मीटिंग और चुनाव",
      summary: "AGM, SGM, कमेटी मीटिंग, चुनाव टाइमलाइन, नोटिस और मिनट्स प्लान करें.",
      actionLabel: "आइटम शेड्यूल करें",
      fields: ["मीटिंग या चुनाव आइटम", "तारीख या मालिक", "स्थिति"],
      options: ["प्लान्ड", "नोटिस भेजी", "पूर्ण"],
    },
  },
};

export const authRoles = [
  {
    role: { en: "Super admin", mr: "सुपर अ‍ॅडमिन", hi: "सुपर एडमिन" },
    access: {
      en: "Platform settings, content review workflow, expert onboarding, and cross-society support.",
      mr: "प्लॅटफॉर्म सेटिंग्स, कंटेंट पुनरावलोकन, तज्ञ ऑनबोर्डिंग आणि क्रॉस-सोसायटी मदत.",
      hi: "प्लेटफॉर्म सेटिंग्स, कंटेंट समीक्षा, विशेषज्ञ ऑनबोर्डिंग और क्रॉस-सोसायटी सहायता.",
    },
  },
  {
    role: { en: "Society admin", mr: "सोसायटी अ‍ॅडमिन", hi: "सोसायटी एडमिन" },
    access: {
      en: "Society setup, members, billing, notices, vendors, documents, and committee settings.",
      mr: "सोसायटी सेटअप, सभासद, बिलिंग, नोटिस, विक्रेते, कागदपत्रे आणि समिती सेटिंग्स.",
      hi: "सोसायटी सेटअप, सदस्य, बिलिंग, नोटिस, वेंडर, दस्तावेज और कमेटी सेटिंग्स.",
    },
  },
  {
    role: { en: "Committee member", mr: "समिती सदस्य", hi: "कमेटी सदस्य" },
    access: {
      en: "Operational modules, complaints, meetings, audit preparation, and member communication.",
      mr: "ऑपरेशनल मॉड्यूल्स, तक्रारी, सभा, ऑडिट तयारी आणि सभासद संवाद.",
      hi: "ऑपरेशनल मॉड्यूल, शिकायतें, मीटिंग, ऑडिट तैयारी और सदस्य संचार.",
    },
  },
  {
    role: { en: "Flat owner or member", mr: "फ्लॅट मालक किंवा सभासद", hi: "फ्लैट मालिक या सदस्य" },
    access: {
      en: "Own bills, complaints, notices, documents shared by the society, and expert requests.",
      mr: "स्वतःची बिले, तक्रारी, नोटिस, सोसायटीने शेअर केलेली कागदपत्रे आणि तज्ञ विनंत्या.",
      hi: "अपने बिल, शिकायतें, नोटिस, सोसायटी द्वारा साझा दस्तावेज और विशेषज्ञ अनुरोध.",
    },
  },
  {
    role: { en: "Tenant", mr: "भाडेकरू", hi: "किरायेदार" },
    access: {
      en: "Limited complaints, notices, service updates, and contact information as permitted by the society.",
      mr: "सोसायटी परवानगीनुसार मर्यादित तक्रारी, नोटिस, सेवा अपडेट आणि संपर्क माहिती.",
      hi: "सोसायटी की अनुमति अनुसार सीमित शिकायतें, नोटिस, सेवा अपडेट और संपर्क जानकारी.",
    },
  },
  {
    role: { en: "Expert or vendor", mr: "तज्ञ किंवा विक्रेता", hi: "विशेषज्ञ या वेंडर" },
    access: {
      en: "Assigned service requests, document requirements, appointments, and status updates.",
      mr: "नेमलेल्या सेवा विनंत्या, कागदपत्र आवश्यकता, अपॉइंटमेंट्स आणि स्थिती अपडेट्स.",
      hi: "असाइन सेवा अनुरोध, दस्तावेज जरूरतें, अपॉइंटमेंट और स्थिति अपडेट.",
    },
  },
];

export const platformModules: PlatformModule[] = [
  {
    slug: "government-processes",
    title: {
      en: "Government process guidance",
      mr: "सरकारी प्रक्रिया मार्गदर्शन",
      hi: "सरकारी प्रक्रिया गाइडेंस",
    },
    summary: {
      en: "Explain deemed conveyance, audit compliance, elections, recovery, and registrations with checklists and portal links.",
      mr: "डीम्ड कन्व्हेअन्स, ऑडिट, निवडणूक, वसुली आणि नोंदणी चेकलिस्ट व पोर्टल लिंकसह समजावणे.",
      hi: "डीम्ड कन्वेयंस, ऑडिट, चुनाव, रिकवरी और रजिस्ट्रेशन को चेकलिस्ट और पोर्टल लिंक के साथ समझाना.",
    },
    features: {
      en: ["Process checklists", "Document readiness", "Status tracking plan", "Official portal preparation"],
      mr: ["प्रक्रिया चेकलिस्ट", "कागदपत्र तयारी", "स्टेटस ट्रॅकिंग योजना", "अधिकृत पोर्टल तयारी"],
      hi: ["प्रक्रिया चेकलिस्ट", "दस्तावेज तैयारी", "स्टेटस ट्रैकिंग योजना", "आधिकारिक पोर्टल तैयारी"],
    },
  },
  {
    slug: "expert-services",
    title: {
      en: "Expert and federation-style services",
      mr: "तज्ञ आणि फेडरेशन-शैली सेवा",
      hi: "विशेषज्ञ और फेडरेशन जैसी सेवाएं",
    },
    summary: {
      en: "Route society problems to lawyers, auditors, PMCs, structural engineers, accountants, and recovery specialists.",
      mr: "सोसायटीचे प्रश्न वकील, ऑडिटर, PMC, स्ट्रक्चरल इंजिनिअर, अकाउंटंट आणि वसुली तज्ञांकडे नेणे.",
      hi: "सोसायटी समस्याओं को वकील, ऑडिटर, PMC, स्ट्रक्चरल इंजीनियर, अकाउंटेंट और रिकवरी विशेषज्ञ तक पहुंचाना.",
    },
    features: {
      en: ["Expert intake", "Service packages", "Seminar and webinar plan", "Case triage"],
      mr: ["तज्ञ इनटेक", "सेवा पॅकेजेस", "सेमिनार आणि वेबिनार योजना", "केस ट्रायज"],
      hi: ["विशेषज्ञ इनटेक", "सेवा पैकेज", "सेमिनार और वेबिनार योजना", "केस ट्रायज"],
    },
  },
  {
    slug: "society-operations",
    title: {
      en: "Society management operations",
      mr: "सोसायटी व्यवस्थापन ऑपरेशन्स",
      hi: "सोसायटी मैनेजमेंट ऑपरेशन्स",
    },
    summary: {
      en: "Bring billing, complaints, notices, vendors, members, documents, meetings, and audit readiness into one dashboard.",
      mr: "बिलिंग, तक्रारी, नोटिस, विक्रेते, सभासद, कागदपत्रे, सभा आणि ऑडिट तयारी एकाच डॅशबोर्डमध्ये.",
      hi: "बिलिंग, शिकायतें, नोटिस, वेंडर, सदस्य, दस्तावेज, मीटिंग और ऑडिट तैयारी एक ही डैशबोर्ड में.",
    },
    features: {
      en: ["Member records", "Maintenance billing", "Complaint desk", "Document vault"],
      mr: ["सभासद रेकॉर्ड", "मेंटेनन्स बिलिंग", "तक्रार डेस्क", "कागदपत्र वॉल्ट"],
      hi: ["सदस्य रिकॉर्ड", "मेंटेनेंस बिलिंग", "शिकायत डेस्क", "दस्तावेज वॉल्ट"],
    },
  },
];

export const capabilityCoverage: CapabilityCoverage[] = [
  {
    slug: "process-guidance",
    title: {
      en: "Government process readiness",
      mr: "सरकारी प्रक्रिया तयारी",
      hi: "सरकारी प्रक्रिया तैयारी",
    },
    summary: {
      en: "Prepare societies for deemed conveyance, audit, elections, recovery, and registrations with practical steps and document readiness.",
      mr: "डीम्ड कन्व्हेअन्स, ऑडिट, निवडणूक, वसुली आणि नोंदणीसाठी सोसायटीला पायऱ्या व कागदपत्र तयारीसह तयार करा.",
      hi: "डीम्ड कन्वेयंस, ऑडिट, चुनाव, रिकवरी और रजिस्ट्रेशन के लिए सोसायटी को कदम और दस्तावेज तैयारी के साथ तैयार करें.",
    },
    inclusions: {
      en: ["Plain-language process guides", "Document checklists", "Readiness tracking", "Official filing preparation"],
      mr: ["सोप्या भाषेतील प्रक्रिया मार्गदर्शक", "कागदपत्र चेकलिस्ट", "तयारी ट्रॅकिंग", "अधिकृत फाइलिंग तयारी"],
      hi: ["सरल भाषा में प्रक्रिया गाइड", "दस्तावेज चेकलिस्ट", "तैयारी ट्रैकिंग", "आधिकारिक फाइलिंग तैयारी"],
    },
  },
  {
    slug: "society-support",
    title: {
      en: "Society support and learning",
      mr: "सोसायटी मदत आणि शिक्षण",
      hi: "सोसायटी सहायता और सीखना",
    },
    summary: {
      en: "Give office bearers and members structured guidance, templates, FAQs, and future seminar or webinar workflows.",
      mr: "पदाधिकारी आणि सभासदांसाठी मार्गदर्शन, टेम्पलेट्स, प्रश्नोत्तरे आणि भविष्यातील सेमिनार किंवा वेबिनार वर्कफ्लो.",
      hi: "पदाधिकारियों और सदस्यों के लिए गाइडेंस, टेम्पलेट, FAQs और भविष्य के सेमिनार या वेबिनार वर्कफ्लो.",
    },
    inclusions: {
      en: ["Guidance library", "Template-ready workflows", "FAQs", "Learning events roadmap"],
      mr: ["मार्गदर्शन लायब्ररी", "टेम्पलेट-तयार वर्कफ्लो", "प्रश्नोत्तरे", "लर्निंग इव्हेंट्स रोडमॅप"],
      hi: ["गाइडेंस लाइब्रेरी", "टेम्पलेट-रेडी वर्कफ्लो", "FAQs", "लर्निंग इवेंट्स रोडमैप"],
    },
  },
  {
    slug: "expert-marketplace",
    title: {
      en: "Expert service marketplace",
      mr: "तज्ञ सेवा मार्केटप्लेस",
      hi: "विशेषज्ञ सेवा मार्केटप्लेस",
    },
    summary: {
      en: "Connect society issues to the right legal, audit, redevelopment, structural, recovery, accounting, or documentation expert.",
      mr: "सोसायटी प्रश्न योग्य कायदेशीर, ऑडिट, पुनर्विकास, स्ट्रक्चरल, वसुली, अकाउंटिंग किंवा कागदपत्र तज्ञाशी जोडा.",
      hi: "सोसायटी मुद्दों को सही कानूनी, ऑडिट, रिडेवलपमेंट, स्ट्रक्चरल, रिकवरी, अकाउंटिंग या दस्तावेज विशेषज्ञ से जोड़ें.",
    },
    inclusions: {
      en: ["Service packages", "Expert triage", "Document requirements", "Status-ready workflows"],
      mr: ["सेवा पॅकेजेस", "तज्ञ ट्रायज", "कागदपत्र आवश्यकता", "स्टेटस-रेडी वर्कफ्लो"],
      hi: ["सेवा पैकेज", "विशेषज्ञ ट्रायज", "दस्तावेज जरूरतें", "स्टेटस-रेडी वर्कफ्लो"],
    },
  },
  {
    slug: "daily-operations",
    title: {
      en: "Daily society operations",
      mr: "दैनंदिन सोसायटी ऑपरेशन्स",
      hi: "रोजमर्रा के सोसायटी ऑपरेशन्स",
    },
    summary: {
      en: "Manage notices, complaints, members, vendors, maintenance billing, dues, audit readiness, documents, and meetings.",
      mr: "नोटिस, तक्रारी, सभासद, विक्रेते, मेंटेनन्स बिलिंग, थकबाकी, ऑडिट तयारी, कागदपत्रे आणि सभा व्यवस्थापित करा.",
      hi: "नोटिस, शिकायत, सदस्य, वेंडर, मेंटेनेंस बिलिंग, बकाया, ऑडिट तैयारी, दस्तावेज और मीटिंग मैनेज करें.",
    },
    inclusions: {
      en: ["Notices", "Complaints", "Billing and dues", "Documents and meetings"],
      mr: ["नोटिस", "तक्रारी", "बिलिंग आणि थकबाकी", "कागदपत्रे आणि सभा"],
      hi: ["नोटिस", "शिकायतें", "बिलिंग और बकाया", "दस्तावेज और मीटिंग"],
    },
  },
];

export const services: ServiceOffering[] = [
  {
    slug: "deemed-conveyance-package",
    ...sourceBacked("officially_sourced", [
      {
        sourceId: "maha-deemed-conveyance-system",
        sections: ["Online application registration", "Competent authority scrutiny", "Hearing management"],
        relevance: {
          en: "Official process reference for deemed conveyance preparation and filing steps.",
          mr: "डीम्ड कन्व्हेअन्स तयारी आणि फाइलिंग पायऱ्यांसाठी अधिकृत प्रक्रिया संदर्भ.",
          hi: "डीम्ड कन्वेयंस तैयारी और फाइलिंग कदमों के लिए आधिकारिक प्रक्रिया संदर्भ.",
        },
      },
      {
        sourceId: "mofa-section-11-deemed-conveyance",
        sections: ["MOFA Section 11"],
        relevance: {
          en: "Statutory basis for deemed conveyance where conveyance has not been completed by the promoter.",
          mr: "प्रमोटरकडून कन्व्हेअन्स न झाल्यास डीम्ड कन्व्हेअन्सचा कायदेशीर आधार.",
          hi: "प्रमोटर द्वारा कन्वेयंस न करने पर डीम्ड कन्वेयंस का वैधानिक आधार.",
        },
      },
    ]),
    title: {
      en: "Deemed conveyance package",
      mr: "डीम्ड कन्व्हेअन्स पॅकेज",
      hi: "डीम्ड कन्वेयंस पैकेज",
    },
    summary: {
      en: "Document readiness, resolution drafting, application guidance, and hearing preparation for societies without conveyance.",
      mr: "कन्व्हेअन्स नसलेल्या सोसायटींसाठी कागदपत्र तयारी, ठराव मसुदा, अर्ज मार्गदर्शन आणि सुनावणी तयारी.",
      hi: "कन्वेयंस न होने पर दस्तावेज तैयारी, प्रस्ताव ड्राफ्ट, आवेदन गाइडेंस और सुनवाई तैयारी.",
    },
    outcomes: {
      en: ["Document gap list", "Application checklist", "Resolution draft", "Expert consultation"],
      mr: ["कागदपत्र त्रुटी यादी", "अर्ज चेकलिस्ट", "ठराव मसुदा", "तज्ञ सल्ला"],
      hi: ["दस्तावेज गैप सूची", "आवेदन चेकलिस्ट", "प्रस्ताव ड्राफ्ट", "विशेषज्ञ सलाह"],
    },
    documents: {
      en: ["Registration certificate", "Property card", "Agreements", "Approved plans", "Member list"],
      mr: ["नोंदणी प्रमाणपत्र", "प्रॉपर्टी कार्ड", "करार", "मंजूर नकाशे", "सभासद यादी"],
      hi: ["रजिस्ट्रेशन सर्टिफिकेट", "प्रॉपर्टी कार्ड", "एग्रीमेंट", "स्वीकृत प्लान", "सदस्य सूची"],
    },
    experts: {
      en: ["Society lawyer", "Conveyance consultant", "Architect"],
      mr: ["सोसायटी वकील", "कन्व्हेअन्स सल्लागार", "आर्किटेक्ट"],
      hi: ["सोसायटी वकील", "कन्वेयंस कंसल्टेंट", "आर्किटेक्ट"],
    },
    process: {
      en: ["Upload or list available documents", "Review gaps", "Prepare society resolution", "Guide filing and hearing steps"],
      mr: ["उपलब्ध कागदपत्रे अपलोड किंवा यादी करा", "त्रुटी तपासा", "सोसायटी ठराव तयार करा", "फाइलिंग आणि सुनावणी पायऱ्यांचे मार्गदर्शन"],
      hi: ["उपलब्ध दस्तावेज अपलोड या सूचीबद्ध करें", "गैप समीक्षा करें", "सोसायटी प्रस्ताव तैयार करें", "फाइलिंग और सुनवाई कदमों का मार्गदर्शन"],
    },
  },
  {
    slug: "redevelopment-advisory",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Bye-law 157(d)", "Repairs and redevelopment context"],
        relevance: {
          en: "Baseline bye-law reference for redevelopment-related preparation and repair context.",
          mr: "पुनर्विकास तयारी आणि दुरुस्ती संदर्भासाठी मूलभूत बायलॉज संदर्भ.",
          hi: "रिडेवलपमेंट तैयारी और मरम्मत संदर्भ के लिए आधारभूत बायलॉज संदर्भ.",
        },
      },
      {
        sourceId: "society-specific-bylaws",
        sections: ["General body resolutions", "Development agreement", "Current government directions"],
        relevance: {
          en: "Redevelopment package must be reviewed against society approvals and current directions.",
          mr: "पुनर्विकास पॅकेज सोसायटी मंजुरी आणि चालू निर्देशांनुसार तपासले पाहिजे.",
          hi: "रिडेवलपमेंट पैकेज सोसायटी मंजूरी और वर्तमान निर्देशों के अनुसार जांचना चाहिए.",
        },
      },
    ]),
    title: {
      en: "Redevelopment advisory",
      mr: "पुनर्विकास सल्ला",
      hi: "रिडेवलपमेंट सलाह",
    },
    summary: {
      en: "PMC selection, feasibility review, tender support, developer comparison, and member communication plan.",
      mr: "PMC निवड, व्यवहार्यता तपासणी, टेंडर मदत, विकासक तुलना आणि सभासद संवाद योजना.",
      hi: "PMC चयन, फिजिबिलिटी समीक्षा, टेंडर सहायता, डेवलपर तुलना और सदस्य संचार योजना.",
    },
    outcomes: {
      en: ["Feasibility checklist", "Tender readiness", "Developer comparison", "Member FAQ"],
      mr: ["व्यवहार्यता चेकलिस्ट", "टेंडर तयारी", "विकासक तुलना", "सभासद FAQ"],
      hi: ["फिजिबिलिटी चेकलिस्ट", "टेंडर तैयारी", "डेवलपर तुलना", "सदस्य FAQ"],
    },
    documents: {
      en: ["Structural audit", "Title documents", "Existing carpet area", "Member consent", "Tender draft"],
      mr: ["स्ट्रक्चरल ऑडिट", "मालकी कागदपत्रे", "सध्याचे कार्पेट क्षेत्र", "सभासद संमती", "टेंडर मसुदा"],
      hi: ["स्ट्रक्चरल ऑडिट", "टाइटल दस्तावेज", "मौजूदा कार्पेट एरिया", "सदस्य सहमति", "टेंडर ड्राफ्ट"],
    },
    experts: {
      en: ["PMC", "Redevelopment lawyer", "Architect", "Chartered accountant"],
      mr: ["PMC", "पुनर्विकास वकील", "आर्किटेक्ट", "चार्टर्ड अकाउंटंट"],
      hi: ["PMC", "रिडेवलपमेंट वकील", "आर्किटेक्ट", "चार्टर्ड अकाउंटेंट"],
    },
    process: {
      en: ["Assess building status", "Collect member expectations", "Prepare tender approach", "Review offers and agreements"],
      mr: ["इमारतीची स्थिती तपासा", "सभासद अपेक्षा गोळा करा", "टेंडर पद्धत तयार करा", "ऑफर आणि करार तपासा"],
      hi: ["बिल्डिंग स्थिति जांचें", "सदस्य अपेक्षाएं जुटाएं", "टेंडर तरीका तैयार करें", "ऑफर और एग्रीमेंट समीक्षा करें"],
    },
  },
  {
    slug: "accounts-audit-compliance",
    ...sourceBacked("officially_sourced", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Section XVI - Audit of Accounts"],
        relevance: {
          en: "Model bye-law audit section for audit readiness, ledgers, and annual reporting.",
          mr: "ऑडिट तयारी, लेजर आणि वार्षिक रिपोर्टिंगसाठी मॉडेल बायलॉज ऑडिट विभाग.",
          hi: "ऑडिट तैयारी, लेजर और वार्षिक रिपोर्टिंग के लिए मॉडल बायलॉज ऑडिट सेक्शन.",
        },
      },
      {
        sourceId: "mcs-act-1960",
        sections: ["Audit and accounts provisions"],
        relevance: {
          en: "Statutory framework for co-operative society audit compliance.",
          mr: "सहकारी सोसायटी ऑडिट अनुपालनाचा कायदेशीर आराखडा.",
          hi: "सहकारी सोसायटी ऑडिट कंप्लायंस का वैधानिक ढांचा.",
        },
      },
    ]),
    title: {
      en: "Accounts and audit compliance",
      mr: "हिशेब आणि ऑडिट अनुपालन",
      hi: "अकाउंट्स और ऑडिट कंप्लायंस",
    },
    summary: {
      en: "Maintenance billing review, vouchers, ledgers, bank reconciliation, audit checklist, and AGM presentation readiness.",
      mr: "मेंटेनन्स बिलिंग, व्हाउचर, लेजर, बँक जुळवणी, ऑडिट चेकलिस्ट आणि AGM तयारी.",
      hi: "मेंटेनेंस बिलिंग, वाउचर, लेजर, बैंक मिलान, ऑडिट चेकलिस्ट और AGM तैयारी.",
    },
    outcomes: {
      en: ["Audit readiness score", "Ledger review", "Voucher gap list", "AGM statement pack"],
      mr: ["ऑडिट तयारी स्कोअर", "लेजर तपासणी", "व्हाउचर त्रुटी यादी", "AGM स्टेटमेंट पॅक"],
      hi: ["ऑडिट तैयारी स्कोर", "लेजर समीक्षा", "वाउचर गैप सूची", "AGM स्टेटमेंट पैक"],
    },
    documents: {
      en: ["Bank statements", "Cash book", "Member ledgers", "Bills", "Vouchers"],
      mr: ["बँक स्टेटमेंट", "कॅश बुक", "सभासद लेजर", "बिले", "व्हाउचर"],
      hi: ["बैंक स्टेटमेंट", "कैश बुक", "सदस्य लेजर", "बिल", "वाउचर"],
    },
    experts: {
      en: ["Society auditor", "Accountant", "Chartered accountant"],
      mr: ["सोसायटी ऑडिटर", "अकाउंटंट", "चार्टर्ड अकाउंटंट"],
      hi: ["सोसायटी ऑडिटर", "अकाउंटेंट", "चार्टर्ड अकाउंटेंट"],
    },
    process: {
      en: ["Review accounts", "Flag missing vouchers", "Prepare audit file", "Support AGM reporting"],
      mr: ["हिशेब तपासा", "हरवलेले व्हाउचर नोंदवा", "ऑडिट फाइल तयार करा", "AGM रिपोर्टिंग मदत"],
      hi: ["अकाउंट्स समीक्षा करें", "मिसिंग वाउचर फ्लैग करें", "ऑडिट फाइल तैयार करें", "AGM रिपोर्टिंग सहायता"],
    },
  },
  {
    slug: "defaulter-recovery",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "mcs-act-1960",
        sections: ["Recovery of dues framework"],
        relevance: {
          en: "Statutory recovery context for dues escalation and recovery officer handoff.",
          mr: "थकबाकी एस्कलेशन आणि वसुली अधिकारी हँडऑफसाठी कायदेशीर वसुली संदर्भ.",
          hi: "बकाया एस्कलेशन और रिकवरी अधिकारी हैंडऑफ के लिए वैधानिक रिकवरी संदर्भ.",
        },
      },
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Member charges and society dues context"],
        relevance: {
          en: "Model bye-law context for charges, ledgers, and payment obligations.",
          mr: "शुल्क, लेजर आणि पेमेंट जबाबदाऱ्यांसाठी मॉडेल बायलॉज संदर्भ.",
          hi: "शुल्क, लेजर और भुगतान जिम्मेदारियों के लिए मॉडल बायलॉज संदर्भ.",
        },
      },
    ]),
    title: {
      en: "Defaulter recovery support",
      mr: "थकबाकी वसुली मदत",
      hi: "डिफॉल्टर रिकवरी सहायता",
    },
    summary: {
      en: "Ledger verification, notices, committee approvals, settlement tracking, and statutory recovery route guidance.",
      mr: "लेजर तपासणी, नोटिस, समिती मंजुरी, सेटलमेंट ट्रॅकिंग आणि कायदेशीर वसुली मार्गदर्शन.",
      hi: "लेजर जांच, नोटिस, कमेटी मंजूरी, सेटलमेंट ट्रैकिंग और वैधानिक रिकवरी गाइडेंस.",
    },
    outcomes: {
      en: ["Verified dues statement", "Notice timeline", "Settlement tracker", "Recovery officer handoff"],
      mr: ["तपासलेले थकबाकी स्टेटमेंट", "नोटिस टाइमलाइन", "सेटलमेंट ट्रॅकर", "वसुली अधिकारी हँडऑफ"],
      hi: ["वेरिफाइड बकाया स्टेटमेंट", "नोटिस टाइमलाइन", "सेटलमेंट ट्रैकर", "रिकवरी अधिकारी हैंडऑफ"],
    },
    documents: {
      en: ["Member ledger", "Bill copies", "Notice copies", "Minutes", "Payment history"],
      mr: ["सभासद लेजर", "बिल प्रती", "नोटिस प्रती", "मिनिट्स", "पेमेंट इतिहास"],
      hi: ["सदस्य लेजर", "बिल कॉपी", "नोटिस कॉपी", "मिनट्स", "पेमेंट हिस्ट्री"],
    },
    experts: {
      en: ["Recovery officer", "Society lawyer", "Accountant"],
      mr: ["वसुली अधिकारी", "सोसायटी वकील", "अकाउंटंट"],
      hi: ["रिकवरी अधिकारी", "सोसायटी वकील", "अकाउंटेंट"],
    },
    process: {
      en: ["Verify dues", "Send reminders", "Record approvals", "Prepare escalation pack"],
      mr: ["थकबाकी तपासा", "स्मरणपत्रे पाठवा", "मंजुरी नोंदवा", "एस्कलेशन पॅक तयार करा"],
      hi: ["बकाया सत्यापित करें", "रिमाइंडर भेजें", "मंजूरी रिकॉर्ड करें", "एस्कलेशन पैक तैयार करें"],
    },
  },
  {
    slug: "structural-audit",
    ...sourceBacked("expert_review_required", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Bye-law 156", "Bye-law 157"],
        relevance: {
          en: "Model bye-law repair and inspection context for structural audit planning.",
          mr: "स्ट्रक्चरल ऑडिट नियोजनासाठी दुरुस्ती आणि तपासणीचा मॉडेल बायलॉज संदर्भ.",
          hi: "स्ट्रक्चरल ऑडिट योजना के लिए मरम्मत और निरीक्षण का मॉडल बायलॉज संदर्भ.",
        },
      },
      {
        sourceId: "society-specific-bylaws",
        sections: ["Engineer report", "Municipal requirements", "Repair resolutions"],
        relevance: {
          en: "Final safety and repair advice needs a qualified structural engineer and local requirements.",
          mr: "अंतिम सुरक्षा आणि दुरुस्ती सल्ल्यासाठी पात्र स्ट्रक्चरल इंजिनिअर आणि स्थानिक आवश्यकता आवश्यक आहेत.",
          hi: "अंतिम सुरक्षा और मरम्मत सलाह के लिए योग्य स्ट्रक्चरल इंजीनियर और स्थानीय आवश्यकताएं जरूरी हैं.",
        },
      },
    ]),
    title: {
      en: "Structural audit and repair planning",
      mr: "स्ट्रक्चरल ऑडिट आणि दुरुस्ती योजना",
      hi: "स्ट्रक्चरल ऑडिट और मरम्मत योजना",
    },
    summary: {
      en: "Engineer appointment, inspection checklist, repair priority planning, and redevelopment-readiness advice.",
      mr: "इंजिनिअर नियुक्ती, तपासणी चेकलिस्ट, दुरुस्ती प्राधान्य योजना आणि पुनर्विकास तयारी सल्ला.",
      hi: "इंजीनियर नियुक्ति, निरीक्षण चेकलिस्ट, मरम्मत प्राथमिकता और रिडेवलपमेंट तैयारी सलाह.",
    },
    outcomes: {
      en: ["Inspection scope", "Repair priority list", "Budget guidance", "Safety recommendations"],
      mr: ["तपासणी व्याप्ती", "दुरुस्ती प्राधान्य यादी", "बजेट मार्गदर्शन", "सुरक्षा शिफारसी"],
      hi: ["निरीक्षण दायरा", "मरम्मत प्राथमिकता सूची", "बजट गाइडेंस", "सुरक्षा सुझाव"],
    },
    documents: {
      en: ["Building plans", "Repair history", "Leakage complaints", "Photographs"],
      mr: ["इमारत नकाशे", "दुरुस्ती इतिहास", "गळती तक्रारी", "फोटो"],
      hi: ["बिल्डिंग प्लान", "मरम्मत इतिहास", "लीकेज शिकायतें", "फोटो"],
    },
    experts: {
      en: ["Structural engineer", "Architect", "PMC"],
      mr: ["स्ट्रक्चरल इंजिनिअर", "आर्किटेक्ट", "PMC"],
      hi: ["स्ट्रक्चरल इंजीनियर", "आर्किटेक्ट", "PMC"],
    },
    process: {
      en: ["Capture building details", "Schedule inspection", "Review findings", "Plan repairs or redevelopment"],
      mr: ["इमारत तपशील घ्या", "तपासणी शेड्यूल करा", "निष्कर्ष तपासा", "दुरुस्ती किंवा पुनर्विकास योजना करा"],
      hi: ["बिल्डिंग विवरण लें", "निरीक्षण शेड्यूल करें", "निष्कर्ष समीक्षा करें", "मरम्मत या रिडेवलपमेंट योजना बनाएं"],
    },
  },
  {
    slug: "society-formation-election",
    ...sourceBacked("officially_sourced", [
      {
        sourceId: "maha-model-bylaws-2014",
        sections: ["Membership and management committee provisions", "General meeting provisions"],
        relevance: {
          en: "Model bye-law context for formation, membership, meetings, and committee administration.",
          mr: "नोंदणी, सभासदत्व, सभा आणि समिती प्रशासनासाठी मॉडेल बायलॉज संदर्भ.",
          hi: "फॉर्मेशन, सदस्यता, मीटिंग और कमेटी प्रशासन के लिए मॉडल बायलॉज संदर्भ.",
        },
      },
      {
        sourceId: "mcs-election-rules-2014",
        sections: ["Election to Committee Rules", "Housing society election amendments"],
        relevance: {
          en: "Official election rules context for committee election timelines and process.",
          mr: "समिती निवडणूक वेळापत्रक आणि प्रक्रियेसाठी अधिकृत निवडणूक नियम संदर्भ.",
          hi: "कमेटी चुनाव समयसीमा और प्रक्रिया के लिए आधिकारिक चुनाव नियम संदर्भ.",
        },
      },
    ]),
    title: {
      en: "Society formation and election support",
      mr: "सोसायटी नोंदणी आणि निवडणूक मदत",
      hi: "सोसायटी फॉर्मेशन और चुनाव सहायता",
    },
    summary: {
      en: "Formation documents, bye-law guidance, committee election process, AGM notices, minutes, and compliance calendar.",
      mr: "नोंदणी कागदपत्रे, बायलॉ मार्गदर्शन, समिती निवडणूक, AGM नोटिस, मिनिट्स आणि अनुपालन कॅलेंडर.",
      hi: "फॉर्मेशन दस्तावेज, बायलॉ गाइडेंस, कमेटी चुनाव, AGM नोटिस, मिनट्स और कंप्लायंस कैलेंडर.",
    },
    outcomes: {
      en: ["Formation checklist", "Election timeline", "Notice templates", "Compliance calendar"],
      mr: ["नोंदणी चेकलिस्ट", "निवडणूक टाइमलाइन", "नोटिस टेम्पलेट्स", "अनुपालन कॅलेंडर"],
      hi: ["फॉर्मेशन चेकलिस्ट", "चुनाव टाइमलाइन", "नोटिस टेम्पलेट", "कंप्लायंस कैलेंडर"],
    },
    documents: {
      en: ["Member list", "Builder documents", "Bye-laws", "Notices", "Minutes"],
      mr: ["सभासद यादी", "बिल्डर कागदपत्रे", "बायलॉज", "नोटिस", "मिनिट्स"],
      hi: ["सदस्य सूची", "बिल्डर दस्तावेज", "बायलॉज", "नोटिस", "मिनट्स"],
    },
    experts: {
      en: ["Society consultant", "Election advisor", "Society lawyer"],
      mr: ["सोसायटी सल्लागार", "निवडणूक सल्लागार", "सोसायटी वकील"],
      hi: ["सोसायटी कंसल्टेंट", "चुनाव सलाहकार", "सोसायटी वकील"],
    },
    process: {
      en: ["Check formation stage", "Prepare documents", "Plan election or AGM", "Track post-meeting filings"],
      mr: ["नोंदणी टप्पा तपासा", "कागदपत्रे तयार करा", "निवडणूक किंवा AGM योजना करा", "सभेनंतर फाइलिंग ट्रॅक करा"],
      hi: ["फॉर्मेशन स्टेज जांचें", "दस्तावेज तैयार करें", "चुनाव या AGM प्लान करें", "मीटिंग के बाद फाइलिंग ट्रैक करें"],
    },
  },
];

export const dashboardModules: DashboardModule[] = [
  {
    slug: "notices",
    title: "Notices",
    summary: "Publish AGM, SGM, repair, payment, and compliance notices.",
    actionLabel: "Create notice",
    fields: [
      { name: "title", label: "Notice title", type: "text" },
      { name: "meta", label: "Audience or date", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["Draft", "Published", "Archived"] },
    ],
    records: [
      { id: "notice-1", title: "AGM notice for audit approval", meta: "All members · 30 May", status: "Published" },
      { id: "notice-2", title: "Waterproofing repair update", meta: "Wing A and B", status: "Draft" },
    ],
  },
  {
    slug: "complaints",
    title: "Complaints",
    summary: "Track leakage, lift, parking, security, housekeeping, and repair complaints.",
    actionLabel: "Log complaint",
    fields: [
      { name: "title", label: "Complaint", type: "text" },
      { name: "meta", label: "Flat or area", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["Open", "In progress", "Resolved"] },
    ],
    records: [
      { id: "complaint-1", title: "Leakage near 703 bathroom wall", meta: "Flat B-703", status: "In progress" },
      { id: "complaint-2", title: "Lift 2 noise during evening use", meta: "Tower 1", status: "Open" },
    ],
  },
  {
    slug: "members",
    title: "Members",
    summary: "Maintain flat, member, nominee, tenant, vehicle, and contact records.",
    actionLabel: "Add member",
    fields: [
      { name: "title", label: "Member name", type: "text" },
      { name: "meta", label: "Flat and wing", type: "text" },
      { name: "status", label: "Record status", type: "select", options: ["Owner", "Tenant", "Nominee pending"] },
    ],
    records: [
      { id: "member-1", title: "Asha Mehta", meta: "A-402", status: "Owner" },
      { id: "member-2", title: "Rahul Patil", meta: "C-1102", status: "Nominee pending" },
    ],
  },
  {
    slug: "vendors",
    title: "Vendors",
    summary: "Manage AMC vendors, housekeeping, security, plumbers, electricians, and emergency contacts.",
    actionLabel: "Add vendor",
    fields: [
      { name: "title", label: "Vendor name", type: "text" },
      { name: "meta", label: "Service type", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["Active", "Review due", "Inactive"] },
    ],
    records: [
      { id: "vendor-1", title: "SafeLift AMC", meta: "Lift maintenance", status: "Active" },
      { id: "vendor-2", title: "GreenLeaf Services", meta: "Housekeeping", status: "Review due" },
    ],
  },
  {
    slug: "billing",
    title: "Billing and dues",
    summary: "Create maintenance bills, track dues, and prepare defaulter recovery files.",
    actionLabel: "Create bill",
    fields: [
      { name: "title", label: "Bill or dues title", type: "text" },
      { name: "meta", label: "Amount and period", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["Unpaid", "Part paid", "Paid", "Recovery"] },
    ],
    records: [
      { id: "bill-1", title: "May maintenance bill", meta: "Rs. 4,500 · A-402", status: "Paid" },
      { id: "bill-2", title: "Outstanding maintenance", meta: "Rs. 27,000 · B-703", status: "Recovery" },
    ],
  },
  {
    slug: "audit",
    title: "Audit checklist",
    summary: "Prepare ledgers, vouchers, bank statements, registers, and AGM audit packs.",
    actionLabel: "Add audit item",
    fields: [
      { name: "title", label: "Audit item", type: "text" },
      { name: "meta", label: "Owner or period", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["Pending", "Ready", "Reviewed"] },
    ],
    records: [
      { id: "audit-1", title: "Bank reconciliation", meta: "FY 2025-26", status: "Ready" },
      { id: "audit-2", title: "Expense vouchers", meta: "April to June", status: "Pending" },
    ],
  },
  {
    slug: "documents",
    title: "Document vault",
    summary: "Track conveyance, registration, bye-laws, structural audit, insurance, and meeting records.",
    actionLabel: "Add document",
    fields: [
      { name: "title", label: "Document name", type: "text" },
      { name: "meta", label: "Category", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["Available", "Missing", "Review needed"] },
    ],
    records: [
      { id: "doc-1", title: "Society registration certificate", meta: "Legal", status: "Available" },
      { id: "doc-2", title: "Latest structural audit", meta: "Safety", status: "Review needed" },
    ],
  },
  {
    slug: "meetings",
    title: "Meetings and elections",
    summary: "Plan AGM, SGM, committee meetings, election timelines, notices, and minutes.",
    actionLabel: "Schedule item",
    fields: [
      { name: "title", label: "Meeting or election item", type: "text" },
      { name: "meta", label: "Date or owner", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["Planned", "Notice sent", "Completed"] },
    ],
    records: [
      { id: "meeting-1", title: "Managing committee meeting", meta: "15 May", status: "Planned" },
      { id: "meeting-2", title: "Election nomination window", meta: "Secretary", status: "Notice sent" },
    ],
  },
];
