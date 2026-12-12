/**
 * Operator hub data (SEO cleanup, Phase 4).
 * Helplines/emails verified against operator/PTA pages (Dec 2026):
 * Jazz jazz.com.pk/contact-us · Zong zong.com.pk/contact-us ·
 * Ufone ufone.com/customer-care · PTA modules for Telenor/SCOM.
 * Update this file when an operator changes a contact channel.
 */

export interface OperatorInfo {
  slug: string;
  name: string;
  shortName: string;
  regionNote: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  helplineOwn: string;
  helplineOther: string;
  email?: string;
  appName: string;
  appNote: string;
  prefixes: string;
  blockNote: string;
  biometricNote: string;
  transferNote: string;
  complaintNote: string;
  faqs: { question: string; answer: string }[];
  tags: string[];
}

export const OPERATORS: OperatorInfo[] = [
  {
    slug: 'jazz',
    name: 'Jazz',
    shortName: 'Jazz',
    regionNote: 'Pakistan\u2019s largest mobile network by subscribers, formed from Mobilink and Warid.',
    metaTitle: 'Jazz SIM Guide — Helpline 111, Block Lost SIM & BVS Help',
    metaDescription:
      'Jazz helpline 111 (777 postpaid), 051-111-300-300 from other networks. How to block a lost Jazz SIM, biometric verification, SIMOSA app and PTA complaints.',
    intro: [
      'Jazz (formerly Mobilink, including the Warid network) serves prepaid and postpaid customers across Pakistan. Most Jazz self-service now runs through the SIMOSA app (the successor to the My Jazz app) and the 111 helpline. Because Jazz numbers span the 030x and 032x prefix series, a Jazz-issued number may show either prefix — and after porting, a 030x number can belong to a different network today (see our prefix guide).',
      'This hub collects the official Jazz contact channels and the procedures you are most likely to need: blocking a lost SIM, biometric verification for new or replacement SIMs, ownership transfer at a Jazz franchise/customer service centre, and escalating unresolved issues to PTA.',
    ],
    helplineOwn: '111 (prepaid) · 777 (postpay)',
    helplineOther: '051-111-300-300',
    email: 'customercare@jazz.com.pk',
    appName: 'Jazz SIMOSA',
    appNote: 'Account profile (including your own number), bundles, balance and complaint/service requests. Sign in with the Jazz SIM itself.',
    prefixes: '0300–0309 and 0320–0329 series (originally issued Jazz/Warid numbers).',
    blockNote:
      'Call 111 from a Jazz SIM or 051-111-300-300 from any other phone, state the SIM is lost/stolen, and ask for an immediate block plus a complaint reference. Then visit a Jazz franchise/CSC with your original CNIC for biometric verification and a replacement SIM with the same number.',
    biometricNote:
      'New Jazz connections and replacement SIMs are issued only at authorised outlets after NADRA biometric verification with your original CNIC. Activation follows shortly after a successful match; keep the packet and receipt.',
    transferNote:
      'Ownership transfer needs both holders at a Jazz franchise/CSC with original CNICs for biometric verification. Confirm balance, bundles and any postpaid dues at the counter, keep the receipt, and verify the change via the 668 CNIC check.',
    complaintNote:
      'Start in the SIMOSA app or on 111 and note the reference. Unresolved cases escalate to PTA CMS at complaint.pta.gov.pk or 0800-55055 with that reference attached.',
    faqs: [
      {
        question: 'What is the Jazz helpline number?',
        answer:
          'Dial 111 from a prepaid Jazz SIM or 777 from a postpaid Jazz SIM. From any other network or landline, call 051-111-300-300. Jazz also lists customercare@jazz.com.pk for written contact.',
      },
      {
        question: 'How do I block a lost Jazz SIM?',
        answer:
          'Call 111 or 051-111-300-300 immediately and ask for the SIM to be blocked; note the reference. Then visit a Jazz franchise/CSC with your original CNIC for biometric verification and a replacement with the same number.',
      },
      {
        question: 'How do I check my own Jazz number?',
        answer: 'Dial *99# from your Jazz SIM, or open the Jazz SIMOSA app profile.',
      },
      {
        question: 'Which prefixes are Jazz?',
        answer:
          'Numbers originally issued by Jazz/Warid start with 0300–0309 or 0320–0329. After number porting, the prefix shows the issuing network, not necessarily the current one — see our prefix guide.',
      },
    ],
    tags: ['jazz', 'helpline', 'block', 'biometric'],
  },
  {
    slug: 'zong',
    name: 'Zong',
    shortName: 'Zong',
    regionNote: 'China Mobile Pakistan (CMPak) network, strong in data services, with newer 037x series alongside 031x.',
    metaTitle: 'Zong SIM Guide — Helpline 310, Block Lost SIM & Support',
    metaDescription:
      'Zong helpline 310, UAN 051-111-222-111. Block a lost Zong SIM, biometric verification at franchises, My Zong App help and PTA complaint escalation steps.',
    intro: [
      'Zong (CMPak) customers manage accounts mainly through the My Zong App and the 310 helpline. Zong numbers were originally issued in the 031x series, with newer allocations in the 037x range — again, porting means the prefix indicates the issuing network rather than guaranteeing the current one.',
      'Below are Zong\u2019s official contact channels and the core procedures: blocking a lost SIM, biometric verification for issuance/replacement, ownership transfer, and escalating to PTA when the operator cannot resolve an issue.',
    ],
    helplineOwn: '310',
    helplineOther: '051-111-222-111 (UAN)',
    email: 'customercare@zong.com.pk',
    appName: 'My Zong App',
    appNote: 'Dashboard shows your own number, balance, bundles and offers; service requests and complaints can be raised in-app.',
    prefixes: '0310–0319 series, plus newer 0370–0371 allocations (originally issued Zong numbers).',
    blockNote:
      'Call 310 from a Zong SIM or the UAN 051-111-222-111 from any other phone and request an immediate block with a reference number. Visit a Zong franchise/customer service centre with your original CNIC for biometric verification and a duplicate SIM on the same number.',
    biometricNote:
      'Zong issues new connections and replacements only after NADRA biometric verification at authorised outlets using your original CNIC. Keep the receipt and packet; activation follows the successful match.',
    transferNote:
      'Transfer the registered owner at a Zong franchise/CSC with both holders\u2019 original CNICs and biometric verification. Ask about balance/bundle treatment and get the receipt, then confirm via the 668 check.',
    complaintNote:
      'Log the issue via 310/My Zong App and keep the reference. If unresolved, escalate at PTA CMS (complaint.pta.gov.pk) or 0800-55055.',
    faqs: [
      {
        question: 'What is the Zong helpline number?',
        answer:
          'Dial 310 from a Zong SIM (24/7 IVR, agent calls charged per Zong tariff) or the UAN 051-111-222-111 from other networks. Zong also lists customercare@zong.com.pk.',
      },
      {
        question: 'How do I block a lost Zong SIM?',
        answer:
          'Call 310 or 051-111-222-111 right away, request a block and note the reference, then complete biometric verification at a Zong centre with your original CNIC for a replacement SIM.',
      },
      {
        question: 'How do I check my own Zong number?',
        answer: 'Dial *8# from your Zong SIM or open the My Zong App dashboard.',
      },
      {
        question: 'Which prefixes are Zong?',
        answer:
          'Zong numbers were originally issued in the 0310–0319 series, with newer 0370–0371 allocations. Porting means a prefix shows the issuing network, not necessarily today\u2019s network.',
      },
    ],
    tags: ['zong', 'helpline', 'block', 'biometric'],
  },
  {
    slug: 'ufone',
    name: 'Ufone',
    shortName: 'Ufone',
    regionNote: 'PTCL group mobile operator; since the 2026 Telenor Pakistan merger into PTML, Ufone and Telenor share a parent while keeping separate brands and helplines.',
    metaTitle: 'Ufone SIM Guide — Helpline 333, Block Lost SIM & Help',
    metaDescription:
      'Ufone helpline 333, or 033-11-333-100 from any network. Block a lost Ufone SIM, biometric verification, UPTCL app help and PTA complaint steps in one place.',
    intro: [
      'Ufone is PTCL\u2019s mobile brand. Its helpline is 333 from a Ufone SIM, and most account tasks are handled in the UPTCL (Ufone) app or at Ufone customer service centres and retail outlets. Note on current ownership: Telenor Pakistan merged into PTML (Ufone\u2019s parent company) in 2026, but Ufone and Telenor continue to operate with separate brands, apps and helplines — Ufone customers keep using 333.',
      'This hub lists Ufone\u2019s official channels plus the standard procedures: blocking a lost SIM, biometric verification for new/replacement SIMs, ownership transfer, and PTA escalation.',
    ],
    helplineOwn: '333',
    helplineOther: '033-11-333-100',
    email: 'customercare@ufone.com',
    appName: 'UPTCL App (Ufone)',
    appNote: 'Shows your own number, balance, bundles and requests; sign in with your Ufone SIM.',
    prefixes: '0330–0339 series (originally issued Ufone numbers).',
    blockNote:
      'Call 333 from a Ufone SIM or 033-11-333-100 from any other phone to block the SIM immediately and get a reference. Then visit a Ufone customer service centre with your original CNIC for biometric verification and a same-number replacement.',
    biometricNote:
      'New Ufone connections and duplicate SIMs require NADRA biometric verification at authorised outlets with your original CNIC. Keep the packet/receipt until activation completes.',
    transferNote:
      'Ownership transfer is completed at a Ufone centre with both holders\u2019 original CNICs and biometric verification. Confirm balance/bundle/dues treatment at the counter and verify afterwards with the 668 check.',
    complaintNote:
      'Raise the issue on 333/in-app first and keep the reference. Unresolved complaints go to PTA CMS at complaint.pta.gov.pk or 0800-55055.',
    faqs: [
      {
        question: 'What is the Ufone helpline number?',
        answer:
          'Dial 333 from a Ufone SIM or 033-11-333-100 from any other network/landline, 24/7. Ufone also lists customercare@ufone.com for written contact.',
      },
      {
        question: 'How do I block a lost Ufone SIM?',
        answer:
          'Call 333 or 033-11-333-100 immediately for a block and reference number, then visit a Ufone centre with your original CNIC for biometric verification and a same-number replacement.',
      },
      {
        question: 'How do I check my own Ufone number?',
        answer: 'Dial *780*3# from your Ufone SIM or open the UPTCL app profile.',
      },
      {
        question: 'Did the Telenor merger change Ufone\u2019s helpline?',
        answer:
          'No. Telenor Pakistan merged into PTML in 2026, but Ufone keeps its own brand, app and 333 helpline while integration proceeds.',
      },
    ],
    tags: ['ufone', 'helpline', 'block', 'biometric'],
  },
  {
    slug: 'telenor',
    name: 'Telenor',
    shortName: 'Telenor',
    regionNote: 'Long-standing Pakistani network (034x series). In 2026 Telenor Pakistan merged into PTML (Ufone\u2019s parent); the Telenor brand, SIMs, codes and 345 helpline continue during integration.',
    metaTitle: 'Telenor SIM Guide — Helpline 345, Block Lost SIM & Support',
    metaDescription:
      'Telenor helpline 345, UAN 042-111-345-100 from other networks. Block a lost Telenor SIM, biometric verification, My Telenor App help and 2026 merger notes.',
    intro: [
      'Telenor Pakistan customers know the 345 helpline and the My Telenor App. Telenor numbers were originally issued in the 034x series. An important 2026 update: Telenor Pakistan merged into PTML, the company behind Ufone. Brands are being integrated gradually, and Telenor SIMs, packages, codes and the 345 helpline continue to work — Telenor users should keep using Telenor channels rather than Ufone\u2019s 333.',
      'This hub gathers Telenor\u2019s official contacts and core procedures: blocking a lost SIM, biometric verification, ownership transfer/duplicate SIMs, and PTA escalation.',
    ],
    helplineOwn: '345',
    helplineOther: '042-111-345-100 (UAN)',
    email: 'telenor345@telenor.com.pk',
    appName: 'My Telenor App',
    appNote: 'Account screen shows your own number, balance and bundles; support/complaint flows are in-app.',
    prefixes: '0340–0349 series (originally issued Telenor numbers).',
    blockNote:
      'Call 345 from a Telenor SIM or 042-111-345-100 from any other network/landline to block a lost SIM immediately and note the reference. Complete biometric verification at a Telenor centre/franchise with your original CNIC for a same-number replacement.',
    biometricNote:
      'New connections, replacements and transfers require NADRA biometric verification at authorised Telenor outlets with the holder\u2019s original CNIC. Keep packet and receipt until activation completes.',
    transferNote:
      'Both parties attend a Telenor service centre/franchise with original CNICs for biometric verification. Confirm balance/bundle treatment before signing and verify the change via the 668 CNIC check.',
    complaintNote:
      'Start via 345 or the My Telenor App and keep the reference. Escalate unresolved cases to PTA CMS at complaint.pta.gov.pk or 0800-55055.',
    faqs: [
      {
        question: 'What is the Telenor helpline number?',
        answer:
          'Dial 345 from a Telenor SIM, or 042-111-345-100 from any other network, landline or abroad (+92 42 111 345 100).',
      },
      {
        question: 'How do I block a lost Telenor SIM?',
        answer:
          'Call 345 (or the UAN above) right away for a block and reference, then visit a Telenor centre with your original CNIC for biometric verification and a same-number replacement.',
      },
      {
        question: 'How do I check my own Telenor number?',
        answer:
          'Send a blank SMS to 7421 from your Telenor SIM, or open the My Telenor App account screen.',
      },
      {
        question: 'Does the 2026 Telenor–Ufone merger change my helpline?',
        answer:
          'No. Telenor Pakistan merged into PTML (Ufone\u2019s parent) in 2026; the Telenor brand, SIMs and 345 helpline continue during integration. Keep using Telenor channels.',
      },
    ],
    tags: ['telenor', 'helpline', 'block', 'biometric'],
  },
  {
    slug: 'scom',
    name: 'SCOM',
    shortName: 'SCOM',
    regionNote: 'Mobile service of the Special Communications Organization (SCO), serving Azad Jammu & Kashmir and Gilgit-Baltistan since 2004, with roaming elsewhere in Pakistan.',
    metaTitle: 'SCOM SIM Guide — Helpline 355, GB/AJK Coverage & Support',
    metaDescription:
      'SCOM helpline 355, UAN 111-726-726. Coverage in Gilgit-Baltistan & Azad Kashmir, blocking a lost SIM, biometric verification at SCO centres and roaming notes.',
    intro: [
      'SCOM is the GSM mobile service of the Special Communications Organization (SCO), a federal organisation that has provided telecom services in Azad Jammu & Kashmir and Gilgit-Baltistan since 1976; SCOM itself launched in 2004. In those regions SCOM\u2019s own network often has the strongest presence, while outside its home areas SCOM numbers roam on partner networks — call rates and bundle rules can differ, so check with the helpline before travelling.',
      'SCOM numbers are in the 0355 series. This hub lists SCO\u2019s official contact channels, where to get biometric verification and replacement SIMs (SCO customer service centres and authorised franchises in GB/AJK towns), and how to escalate complaints.',
    ],
    helplineOwn: '355',
    helplineOther: '111-726-726 (UAN)',
    email: 'support@sco.gov.pk',
    appName: 'SCO website & customer service centres',
    appNote: 'SCOM publishes service-centre/franchise lists for GB and AJK towns on sco.gov.pk; WhatsApp support is linked from SCO\u2019s site (0355-4275726).',
    prefixes: '0355 series (SCOM numbers, issued for GB/AJK).',
    blockNote:
      'Call 355 from a SCOM SIM or 111-726-726 from any network to block a lost SIM and note the reference. Then visit an SCO customer service centre/franchise with your original CNIC for biometric verification and a same-number replacement.',
    biometricNote:
      'New SCOM connections and replacements require biometric verification at SCO customer service centres or authorised franchises with your original CNIC. Centres are located in towns across Gilgit-Baltistan and Azad Kashmir; call 111-726-726 for the nearest outlet.',
    transferNote:
      'Ownership changes are handled at SCO centres with both holders\u2019 original CNICs and biometric verification. Confirm balance/bundle treatment at the counter and verify afterwards with the 668 CNIC check.',
    complaintNote:
      'Start with 355/111-726-726 and keep the complaint number. Unresolved cases can be escalated to PTA (complaint.pta.gov.pk / 0800-55055); criminal misuse goes to NCCIA on 1799.',
    faqs: [
      {
        question: 'What is the SCOM helpline number?',
        answer:
          'Dial 355 from a SCOM SIM (24/7), or the UAN 111-726-726 from any other network or landline. SCO also links WhatsApp support (0355-4275726) from its website.',
      },
      {
        question: 'Where can I buy or verify a SCOM SIM?',
        answer:
          'At SCO customer service centres and authorised SCOM franchises in Gilgit-Baltistan and Azad Kashmir towns (e.g. Gilgit, Skardu, Muzaffarabad, Mirpur). Bring your original CNIC for biometric verification.',
      },
      {
        question: 'Does SCOM work outside GB and AJK?',
        answer:
          'Yes, via roaming on partner networks, though rates and bundle rules may differ from home-area use. Travellers should confirm roaming/bundle behaviour with the 355 helpline before leaving the region.',
      },
      {
        question: 'How do I block a lost SCOM SIM?',
        answer:
          'Call 355 or 111-726-726 immediately for a block and reference, then visit an SCO centre with your original CNIC for biometric verification and a same-number replacement.',
      },
    ],
    tags: ['scom', 'sco', 'gb', 'ajk', 'helpline'],
  },
];

export function getOperatorBySlug(slug: string): OperatorInfo | undefined {
  return OPERATORS.find((op) => op.slug === slug);
}

export function getAllOperatorSlugs(): string[] {
  return OPERATORS.map((op) => op.slug);
}
