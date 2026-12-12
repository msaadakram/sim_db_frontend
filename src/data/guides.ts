/**
 * Lawful, self-service SIM guides for Pakistan (SEO cleanup, Phase 4).
 *
 * Every guide is original, operator/PTA sourced, and written for people
 * managing their OWN SIMs. There is deliberately no code path here that
 * returns another person's name, CNIC, address or location — the former
 * lookup feature was removed in Phase 2 (410 Gone, see src/proxy.ts).
 */

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  author: string;
  category: string;
  tags: string[];
  image: string;
  imageAlt: string;
  datePublished: string;
  dateUpdated: string;
  intro: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  sources: { label: string; url: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'check-sims-registered-on-your-cnic',
    title: 'Check SIMs Registered on Your Own CNIC in Pakistan (PTA 668 Method)',
    metaTitle: 'Check SIMs on Your CNIC via PTA 668 — Official Guide',
    metaDescription:
      'Send your own CNIC to 668 or use PTA\u2019s cnic.sims.pk portal to list every SIM issued on your CNIC. Full steps, limits and what to do about unknown numbers.',
    excerpt:
      'PTA\u2019s free-at-source SIM Information System lists every number issued on your CNIC. SMS your CNIC to 668 or use cnic.sims.pk — this guide covers both methods, reading the reply, and blocking numbers you do not recognise.',
    author: 'Saad Akram',
    category: 'SIM Safety',
    tags: ['cnic', 'pta', '668', 'check', 'summary'],
    image: '/blog/check-cnic-details-online-pakistan-latest-method-2026.webp',
    imageAlt: 'Checking SIMs registered on your own CNIC through PTA\u2019s 668 SMS service and official portal',
    datePublished: '2026-11-15',
    dateUpdated: '2026-12-12',
    intro: [
      'Every mobile SIM connection in Pakistan is registered against a CNIC. If that CNIC is yours, you are responsible for what those numbers are used for — and criminals sometimes register SIMs on other people\u2019s CNICs without their knowledge. The safe, legal way to audit your own record is PTA\u2019s SIM Information System: text your own 13-digit CNIC number to short code 668, or enter it on the official portal at cnic.sims.pk. PTA then shows you the SIMs issued on that CNIC and nothing else — there is no lawful website that can show you a stranger\u2019s owner name, address or CNIC from a phone number, and any site promising that is either guessing, reselling leaked data, or harvesting your own details.',
      'This guide walks through both official methods step by step, explains how to read the reply, and shows you exactly what to do if a number appears that you do not recognise. It takes about two minutes in total, and it is worth repeating every few months as a basic identity check.',
    ],
    sections: [
      {
        heading: 'Before you start: what you need',
        paragraphs: [
          'You only need two things: your original CNIC number (the 13 digits, with or without dashes — you will type them without dashes) and any working mobile phone you can send an SMS from. It does not have to be the network the SIMs are on; 668 works from Jazz, Zong, Ufone, Telenor and SCOM numbers. For the web portal you need a browser and the same CNIC number. Never borrow someone else\u2019s CNIC for this check: entering another person\u2019s CNIC into a random website exposes their identity number, and the official service is designed for the CNIC holder checking their own record.',
        ],
        bullets: [
          'Your own 13-digit CNIC number, typed without dashes (for example 3520212345671).',
          'A phone that can send SMS (for the 668 method) or internet access (for cnic.sims.pk).',
          'A notebook or notes app to save PTA\u2019s reply and any complaint references you create later.',
        ],
      },
      {
        heading: 'Method 1: Check by SMS to 668 (official PTA method)',
        paragraphs: [
          'Open your messaging app, create a new SMS addressed to 668, and type your 13-digit CNIC number exactly as digits — no dashes, no spaces. Send it. PTA\u2019s SIM Information System receives the CNIC, matches it against the operators\u2019 registration records, and replies by SMS with the count of SIMs issued on that CNIC (and, depending on the operator record, the numbers themselves). Your operator may charge its standard SMS rate for the message to 668; there is no separate PTA fee beyond that.',
          'Keep the reply message. If you later visit a franchise to dispute a number, showing the PTA reply and its date helps the operator trace the record quickly. If no reply arrives within a few minutes, check that the number was typed without dashes and that you sent it to 668 — not, for example, to a look-alike short code promoted by an unofficial website.',
        ],
      },
      {
        heading: 'Method 2: Check on the official portal (cnic.sims.pk)',
        paragraphs: [
          'The same SIM Information System is available on the web at cnic.sims.pk, which is PTA\u2019s official portal. Open it, enter your 13-digit CNIC number, and submit. The result lists the SIMs issued against that CNIC. Foreign nationals use the Foreign ID option on the same portal with their foreign ID number instead of a CNIC.',
          'Use the portal when you want to read the result on a bigger screen or save a copy. Type the address yourself (cnic.sims.pk) rather than clicking ads that imitate it — copycat portals exist specifically to collect CNIC numbers. A genuine PTA service will never ask for your CNIC photograph, an OTP, or a payment to show you your own record.',
        ],
        table: {
          caption: 'Two official ways to list SIMs issued on your own CNIC',
          headers: ['Method', 'Where', 'What you send', 'What you get back'],
          rows: [
            ['SMS', 'Short code 668 from your phone', 'Your 13-digit CNIC, no dashes', 'SMS listing the SIMs issued on your CNIC'],
            ['Web portal', 'cnic.sims.pk (PTA)', 'Your 13-digit CNIC or Foreign ID', 'On-screen list of SIMs issued on that CNIC'],
          ],
        },
      },
      {
        heading: 'How to read the result',
        paragraphs: [
          'Compare the list against the SIMs you actually use: your everyday number, a second work number, a data-only SIM in a tablet or router, and any old numbers you still own. People are often surprised by dormant numbers — a SIM bought years ago for a promotion, a spare Jazz or Zong connection that still exists in the operator\u2019s records. A dormant number registered to you is still your legal responsibility, so if you no longer use it, ask the operator to deactivate/BVS-close it (see below) rather than letting it sit there.',
          'Also note the operator of each number. The first four digits (03xx) tell you which network originally issued the number — 030x and 032x are Jazz series, 031x is Zong, 033x is Ufone, 034x is Telenor and 0355 is SCOM — although after number porting a number can move networks while keeping its prefix. Our network prefix guide explains the series and the porting caveat in full.',
        ],
      },
      {
        heading: 'If a number appears that you do not recognise',
        paragraphs: [
          'Treat an unknown number seriously but calmly. First, write down the number and the date of your 668 check. Then contact the operator that issued it — the helplines are Jazz 111, Zong 310, Ufone 333, Telenor 345 and SCOM 355 (from the network itself) — tell them a SIM issued on your CNIC is not yours, and ask them to block it and register a complaint. Keep the complaint reference number they give you; without it, follow-ups are slow.',
          'If the operator cannot resolve it, visit their nearest franchise or customer service centre in person with your original CNIC. Biometric verification at the centre proves you are the CNIC holder, and staff can block and deregister the connection from your record. If the issue is still not resolved, escalate to PTA through the Consumer Complaint Management System at complaint.pta.gov.pk or the PTA CMS app, attaching your operator complaint reference. Our PTA complaint guide explains the escalation ladder in detail.',
        ],
        bullets: [
          'Call the issuing operator\u2019s helpline and ask for the SIM to be blocked; note the complaint reference.',
          'Visit a franchise/customer service centre with your original CNIC for biometric verification and deregistration.',
          'Escalate unresolved cases at complaint.pta.gov.pk (PTA CMS) or 0800-55055.',
          'If fraud or impersonation is involved, also report to NCCIA on 1799 and keep all evidence.',
        ],
      },
      {
        heading: 'Limits of the 668 service — and sites to avoid',
        paragraphs: [
          'The 668 reply tells you about SIMs issued on a CNIC. It does not give you other people\u2019s details, call records, locations or WhatsApp/Facebook profiles, and no legitimate service can. Websites claiming to reveal a SIM owner\u2019s name and home address from just a mobile number are making an impossible promise: that information is held by operators under PTA\u2019s registration framework and is only disclosed through lawful channels (for example to investigators with due process). Such sites typically show fabricated results after a fake "searching" animation, then push ads, subscriptions or OTP harvesting — exactly the pattern PTA and NCCIA warn the public about.',
          'Repeating the 668 check regularly is the practical defence. Do it after buying a new SIM, after replacing a lost one, and whenever you suspect your CNIC documents were photocopied or submitted somewhere untrusted. Two minutes, twice a year, closes most of the risk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is the PTA 668 SMS service free?',
        answer:
          'PTA does not charge a separate fee for the SIM Information System reply, but your operator may charge its normal SMS rate for sending the message to 668. The cnic.sims.pk portal check is free to use.',
      },
      {
        question: 'Can I check SIMs registered on someone else\u2019s CNIC?',
        answer:
          'No. The 668 service and cnic.sims.pk are for the CNIC holder checking their own record. Do not enter another person\u2019s CNIC into any website, and be wary of anyone offering to do it for you — that is how CNIC numbers get harvested for fraud.',
      },
      {
        question: 'My reply shows a SIM I bought years ago but no longer use. What should I do?',
        answer:
          'It is still registered to you, so ask the issuing operator to deactivate it. Call their helpline or visit a franchise with your original CNIC and request closure of that number from your record, then repeat the 668 check after a few days to confirm it is gone.',
      },
      {
        question: 'How do I get a SIM issued on my CNIC without my knowledge removed?',
        answer:
          'Save your 668 reply, call the issuing operator\u2019s helpline to block the number and log a complaint, then visit a franchise with your original CNIC for biometric verification. If unresolved, escalate at complaint.pta.gov.pk with your complaint reference.',
      },
      {
        question: 'Does 668 show whose name is on a phone number?',
        answer:
          'No. It lists the SIMs issued on the CNIC you submit, to you. It is not a directory of other people\u2019s names or addresses, and no official service offers that.',
      },
      {
        question: 'I am a foreign national. Can I check my SIMs?',
        answer:
          'Yes. On the official portal cnic.sims.pk choose the Foreign ID option and enter your foreign ID number instead of a CNIC to see the SIMs issued against it.',
      },
    ],
    sources: [
      { label: 'PTA SIM Information System portal (cnic.sims.pk)', url: 'https://cnic.sims.pk/' },
      { label: 'PTA — SMS your CNIC to 668 to find SIMs issued on it', url: 'https://www.pta.gov.pk/category/protect-your-rights-and-secure-yourself-sms-to-668-to-find-out-the-numbers-of-sims-issued-451174204-2023-06-01' },
      { label: 'PTA Consumer Complaint Management System', url: 'https://complaint.pta.gov.pk/' },
    ],
  },
  {
    slug: 'block-lost-sim-pakistan',
    title: 'Block a Lost or Stolen SIM in Pakistan: Follow These Steps First',
    metaTitle: 'Lost SIM in Pakistan? Block It Fast — Step-by-Step Guide',
    metaDescription:
      'Lost your phone or SIM? Call Jazz 111, Zong 310, Ufone 333, Telenor 345 or SCOM 355 to block it, secure your accounts, then get a replacement with the same number.',
    excerpt:
      'The first five minutes matter. Call your operator\u2019s helpline from any phone to block the SIM, protect the accounts linked to your number, then visit a franchise with your original CNIC for a replacement with the same number.',
    author: 'Saad Akram',
    category: 'SIM Safety',
    tags: ['lost-sim', 'block', 'stolen', 'replacement', 'helpline'],
    image: '/blog/5-reasons-why-you-need-sim-card-information-verification.webp',
    imageAlt: 'Protecting your accounts and blocking a lost or stolen SIM in Pakistan',
    datePublished: '2026-11-18',
    dateUpdated: '2026-12-12',
    intro: [
      'A lost or stolen phone is stressful enough without worrying about who might use your number. In Pakistan your mobile number is the key to banking apps, Easypaisa and JazzCash wallets, WhatsApp, email password resets and two-factor codes — so the priority order is simple: block the SIM first, secure the accounts second, and only then arrange a replacement with the same number. Operators can block a SIM within minutes when you call their helpline and verify your identity, and that single call stops most misuse.',
      'This guide gives you the exact helpline numbers for Jazz, Zong, Ufone, Telenor and SCOM, a short script for the call, the account-protection checklist to run through afterwards, and how the replacement (duplicate) SIM process works at a franchise so you can keep the same number.',
    ],
    sections: [
      {
        heading: 'Step 1: Block the SIM within the first five minutes',
        paragraphs: [
          'Call your operator\u2019s helpline from any working phone — a family member\u2019s mobile, a landline, or a shop phone — and say clearly: "My SIM is lost/stolen, please block it immediately." The agent will verify you as the registered owner (expect questions tied to the CNIC the SIM is registered on) and suspend the SIM. Ask for the complaint or reference number and write it down with the time of the call; it becomes your proof that you reported the loss promptly.',
          'Blocking the SIM is not the same as closing the number. The number stays registered to you, nobody else can use the line, and you can later collect a replacement SIM with the same number. Closing or deregistering the number entirely is a separate request — only ask for that if you are sure you do not want the number back, because once released, numbers can eventually be reissued to someone else.',
        ],
        table: {
          caption: 'Operator helplines for blocking a lost SIM',
          headers: ['Operator', 'Call from that network', 'Call from any other network / landline'],
          rows: [
            ['Jazz', '111 (prepaid) · 777 (postpay)', '051-111-300-300'],
            ['Zong', '310', '051-111-222-111'],
            ['Ufone', '333', '033-11-333-100'],
            ['Telenor', '345', '042-111-345-100'],
            ['SCOM', '355', '111-726-726'],
          ],
        },
      },
      {
        heading: 'Step 2: If the phone itself is gone, block the device too',
        paragraphs: [
          'Blocking the SIM stops the number being used, but the handset can still be misused with other SIMs. If the phone was stolen (not merely misplaced), tell the operator the device IMEI if you know it — it is printed on the purchase bill and box — and ask for the IMEI to be blocked as well. You can also report the theft at your nearest police station and keep the FIR or report copy; it can help with warranty, insurance and police recovery efforts, and demonstrates the loss was reported promptly.',
          'Do not spend days calling your own number hoping someone honest answers, and do not pay "recovery agents" who claim they can track the phone from the number. Legitimate device recovery works through the police and PTA\u2019s DIRBS system (Device Identification Registration and Blocking System) via operators — not through consumer websites.',
        ],
      },
      {
        heading: 'Step 3: Protect the accounts tied to your number',
        paragraphs: [
          'While the SIM is blocked, assume anyone holding the phone cannot receive your OTPs — good — but move quickly to secure anything that was already logged in on that device. From another phone or a computer, change the passwords of your email, bank apps and social accounts, and review active sessions. Call your bank\u2019s helpline and tell them the number is temporarily blocked because the phone is lost; for Easypaisa/JazzCash, contact support so the wallet is secured until your replacement SIM is active.',
        ],
        bullets: [
          'Email, bank apps and social media: change passwords and sign out other sessions.',
          'Easypaisa / JazzCash / Raast-linked accounts: call support, explain the SIM is blocked, keep the wallet safe.',
          'WhatsApp: if the phone could be opened by someone else, secure the account from web sessions and warn contacts about impersonation messages.',
          'Warn family and key contacts that calls from your number may not be you until the replacement is active.',
        ],
      },
      {
        heading: 'Step 4: Get a replacement SIM with the same number',
        paragraphs: [
          'Visit your operator\u2019s franchise, customer service centre or an authorised service outlet with your original CNIC. Staff verify your biometrics against NADRA records, stop the lost SIM permanently, and issue a duplicate/replacement SIM carrying the same number. Bring the complaint reference from your helpline call if you have one. Branch-level charges for replacement SIMs vary by operator and customer type, so confirm the fee before you pay.',
          'After activation, put the new SIM in your phone and test it: make a call, send an SMS, and confirm that OTPs arrive. Tell your bank and wallet apps the "new SIM" is active if they flag a SIM change — banks sometimes ask for re-verification after a SIM swap, which is a security feature, not a problem. Our ownership-transfer guide covers duplicate SIMs in more detail, including transfer of a number to another family member\u2019s CNIC.',
        ],
      },
      {
        heading: 'What if the SIM was found later?',
        paragraphs: [
          'If the original SIM turns up after you blocked it but before a replacement was issued, call the helpline again and ask whether the block can be lifted — in many cases the operator can reactivate the same SIM without a replacement visit. Once a duplicate SIM has been issued, the old lost SIM is permanently dead for security reasons and cannot be revived; dispose of it by cutting the chip.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How fast can an operator block my lost SIM?',
        answer:
          'As soon as the helpline verifies you as the registered owner during the call — usually within minutes. Call immediately: Jazz 111, Zong 310, Ufone 333, Telenor 345 or SCOM 355 from the network itself, or the long numbers in our table from any other phone.',
      },
      {
        question: 'Will blocking my SIM stop someone receiving my OTPs?',
        answer:
          'Yes. A blocked SIM cannot make calls, use data or receive SMS, so OTPs sent to that number cannot be read on the lost SIM. Still change key passwords, because accounts already logged in on the handset are a separate risk.',
      },
      {
        question: 'Can I keep the same number on a replacement SIM?',
        answer:
          'Yes. A duplicate/replacement SIM is issued for the same number after biometric verification with your original CNIC at a franchise or customer service centre. The lost SIM is stopped permanently when the replacement is issued.',
      },
      {
        question: 'What if I lost a SIM but the phone as well?',
        answer:
          'Ask the helpline to block the SIM and, if you know the IMEI from the bill or box, to block the device too. Report theft at a police station and keep the report copy. Do not pay unofficial "tracking" services.',
      },
      {
        question: 'Can I get a replacement SIM from any shop?',
        answer:
          'Use an official franchise, customer service centre or authorised outlet of your operator. Biometric verification must match NADRA records, and only authorised channels can safely stop the old SIM and issue its replacement.',
      },
    ],
    sources: [
      { label: 'Jazz — Contact us (helplines 111 / 777, 051-111-300-300)', url: 'https://jazz.com.pk/contact-us' },
      { label: 'Zong — Contact us (helpline 310, UAN 051-111-222-111)', url: 'https://www.zong.com.pk/contact-us' },
      { label: 'Ufone — Customer care (helpline 333, 033-11-333-100)', url: 'https://www.ufone.com/customer-care/' },
    ],
  },
  {
    slug: 'report-spam-and-fraud-calls-pakistan',
    title: 'How to Report Spam SMS, Fraud Calls and Harassment in Pakistan',
    metaTitle: 'Report Spam & Fraud Calls in Pakistan — PTA 9000 Guide',
    metaDescription:
      'Forward spam SMS to 9000, register on PTA\u2019s Do Not Call Register (3627), and escalate fraud to PTA CMS or NCCIA on 1799. Steps and evidence checklist.',
    excerpt:
      'Forward spam SMS to PTA on 9000, opt out of telemarketing via 3627, and escalate fraud or harassment through PTA\u2019s complaint system or NCCIA helpline 1799 — with the evidence you should preserve first.',
    author: 'Saad Akram',
    category: 'SIM Safety',
    tags: ['spam', 'fraud', 'pta', '9000', 'nccia', 'complaint'],
    image: '/blog/privacy-and-security-best-practices-for-sim-card-safety.webp',
    imageAlt: 'Reporting spam SMS and fraud calls to PTA and NCCIA in Pakistan',
    datePublished: '2026-11-20',
    dateUpdated: '2026-12-12',
    intro: [
      'Unsolicited marketing SMS, fake prize messages, loan-app harassment and impersonation calls are everyday problems in Pakistan — and there are official channels that actually work. PTA runs a dedicated spam reporting short code (forward the message to 9000), a Do Not Call Register for telemarketing (3627), and the Consumer Complaint Management System for service and fraud complaints. Criminal harassment, blackmail and financial fraud belong with the National Cyber Crime Investigation Agency (NCCIA), the successor to the FIA Cybercrime Wing, on helpline 1799.',
      'This guide explains which channel fits which problem, the exact steps for each, and the evidence to preserve before you report — because a complaint with the original SMS, sender number, date and screenshots is acted on far faster than a vague description.',
    ],
    sections: [
      {
        heading: 'Spam marketing SMS: forward it to 9000',
        paragraphs: [
          'PTA\u2019s consumer spam service works by short code: forward the unwanted SMS to 9000. Include the original sender number in the forwarded message (most phones show it when you forward), and send one report per spam message rather than a bundle of unrelated texts. PTA uses these reports to investigate the sender; a small SMS charge may apply depending on your operator\u2019s tariff. This is the correct channel for promotional spam, unwanted bulk SMS and “you have won” style bulk messages.',
          'Forwarding to 9000 does not block the sender on your own phone. To stop that number reaching you again, also use your phone\u2019s Spam and blocked numbers feature (Android) or Silence Unknown Callers and block-contact options (iPhone), and report the conversation as spam inside WhatsApp/Messenger where relevant.',
        ],
      },
      {
        heading: 'Telemarketing calls: join the Do Not Call Register (3627)',
        paragraphs: [
          'If your problem is legitimate-but-unwanted sales calls rather than fraud, register your number on PTA\u2019s Do Not Call Register by sending “REG” to 3627 from a Jazz, Zong, Ufone or Telenor number (SCOM guidance via its helpline 355). Registered numbers are then excluded from telemarketing lists. If you later want marketing messages again, send “UNREG” to the same code.',
          'The DNCR stops registered telemarketers; it cannot stop criminals who ignore the register. Fraudulent “bank”, “PTA”, “police” or prize-draw messages are not fixed by 3627 — forward those to 9000 and, where money or threats are involved, escalate as described below.',
        ],
      },
      {
        heading: 'Service complaints and fraud: operator first, then PTA CMS',
        paragraphs: [
          'For billing disputes, SIM registration problems, porting issues or a number being used fraudulently, complain to your operator first and keep the reference number — PTA generally expects the operator to have had a chance to resolve service issues. If it does not, escalate at PTA\u2019s Consumer Complaint Management System (complaint.pta.gov.pk) or the PTA CMS mobile app, or call PTA\u2019s consumer support centre on 0800-55055 (9am–9pm, seven days a week). Creating a CMS profile uses a mobile number registered against your own CNIC.',
          'Attach evidence in the complaint: screenshots showing the sender number and timestamp, the full message text, and any operator reference numbers. Our PTA complaint guide walks through the escalation ladder and what to write.',
        ],
        table: {
          caption: 'Which channel for which problem',
          headers: ['Problem', 'Report to', 'How'],
          rows: [
            ['Promotional / bulk spam SMS', 'PTA 9000', 'Forward the SMS (with sender number shown) to 9000'],
            ['Telemarketing calls you never asked for', 'PTA DNCR', 'Send REG to 3627 to opt out'],
            ['Billing, SIM, porting or registration dispute', 'Operator, then PTA CMS', 'Helpline first; escalate at complaint.pta.gov.pk / 0800-55055'],
            ['Fraud, blackmail, harassment, online scams', 'NCCIA', 'Helpline 1799 · complaint.nccia.gov.pk'],
          ],
        },
      },
      {
        heading: 'Harassment, threats and financial fraud: NCCIA on 1799',
        paragraphs: [
          'Threatening or obscene calls, loan-app harassment of your contacts, sextortion, impersonation of officials, and investment or banking fraud are crimes, not customer-service issues. Report them to NCCIA (National Cyber Crime Investigation Agency) on helpline 1799 or through its complaint portal at complaint.nccia.gov.pk. If money has actually moved — a bank transfer, Easypaisa/JazzCash payment or card charge you did not authorise — call your bank\u2019s helpline immediately as well and ask for the transaction to be flagged; minutes matter for recovery.',
          'Preserve evidence before blocking or deleting anything: screenshots with the number and date visible, call recordings if you have them lawfully, full chat exports, and any payment receipts or transaction IDs. Write a short timeline (when itstarted, what was asked, what you sent). Do not pay “fees” demanded in such messages, do not share OTPs, and do not send your CNIC photo to callers claiming to verify your account — genuine officials never ask for OTPs.',
        ],
        bullets: [
          'Screenshot sender number, date/time and full message before blocking.',
          'Save transaction IDs and receipts; quote them to your bank and NCCIA.',
          'Write a one-paragraph timeline while it is fresh.',
          'Never share OTPs, PINs or CNIC copies with callers — hang up and call the official helpline yourself.',
        ],
      },
      {
        heading: 'Prevention habits that actually reduce spam',
        paragraphs: [
          'Most spam reaches numbers that were shared widely: loan apps demanding contact-list access, shopping-site forms, photocopy shops keeping CNIC copies, and “free SIM” sellers. Trim the exposure: deny contacts/photo permissions to loan and shopping apps, collect photocopies of your CNIC when you leave a shop if you can, use the 668 check (see our CNIC guide) to confirm no SIMs were quietly issued on your CNIC, and keep unknowns flagged by your phone\u2019s spam filter rather than answering and engaging — engagement signals an active number to robocallers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What do I do with a spam SMS in Pakistan?',
        answer:
          'Forward it to 9000 with the sender number visible, then block the number on your phone. For repeated telemarketing, register on the Do Not Call Register by sending REG to 3627.',
      },
      {
        question: 'Is forwarding to 9000 free?',
        answer:
          'PTA describes 9000 as its consumer spam reporting service; a small charge (historically about Rs. 10) may apply under your operator\u2019s SMS tariff. Check your package SMS rates if unsure.',
      },
      {
        question: 'Who handles fraud and harassment calls — PTA or NCCIA?',
        answer:
          'Consumer and service issues go operator-first, then PTA CMS (complaint.pta.gov.pk / 0800-55055). Fraud, harassment, blackmail and online scams go to NCCIA on 1799 or complaint.nccia.gov.pk. Bulk spam SMS goes to 9000.',
      },
      {
        question: 'Should I delete the messages before reporting?',
        answer:
          'No — screenshot the sender number, full text, date and time first, and keep the original messages until your complaint is closed. Evidence is what turns a report into action.',
      },
      {
        question: 'Can PTA stop all marketing calls to my number?',
        answer:
          'Send REG to 3627 to join the Do Not Call Register and registered telemarketers must exclude your number. Criminals ignoring the register still need to be reported to 9000 / PTA CMS / NCCIA as appropriate.',
      },
    ],
    sources: [
      { label: 'PTA — Report fraud calls/SMS', url: 'https://www.pta.gov.pk/category/report-fraud-callssmss-884766986-2023-05-30' },
      { label: 'PTA Consumer Complaint Management System', url: 'https://complaint.pta.gov.pk/' },
      { label: 'NCCIA — National Cyber Crime Investigation Agency (helpline 1799)', url: 'https://www.nccia.gov.pk/' },
    ],
  },
  {
    slug: 'biometric-sim-verification-pakistan',
    title: 'Biometric SIM Verification in Pakistan: Why, Where and How It Works',
    metaTitle: 'Biometric SIM Verification in Pakistan — Full Guide 2026',
    metaDescription:
      'Every new SIM in Pakistan needs NADRA biometric verification at an authorised outlet with your original CNIC. Where to verify, what to bring, and fingerprint problems explained.',
    excerpt:
      'New SIMs in Pakistan are issued only after biometric verification against NADRA records. Here is where verification happens, what to bring, how activation follows, and what to do if your fingerprints do not match at the first attempt.',
    author: 'Saad Akram',
    category: 'Guides',
    tags: ['biometric', 'nadra', 'verification', 'new-sim'],
    image: '/blog/understanding-cnic-verification-a-complete-overview.webp',
    imageAlt: 'Biometric verification of a CNIC holder at an authorised SIM outlet in Pakistan',
    datePublished: '2026-11-22',
    dateUpdated: '2026-12-12',
    intro: [
      'Pakistan requires biometric verification for mobile SIMs so that every connection is tied to a real, NADRA-verified identity. When you buy a new SIM, the retailer or franchise captures your fingerprints on a NADRA-connected biometric device; the system matches them against the CNIC record, and only then is the connection issued and activated for that CNIC holder. The same verification is used for replacement SIMs and ownership transfers, which is why those errands always need your original CNIC and your own fingerprints — nobody can complete them on your behalf.',
      'This guide explains where biometric verification happens, what to bring, what happens between verification and activation, and what to do when fingerprints are hard to read or a match fails. It also covers the common trap of buying already-registered “active” SIMs from street sellers, which puts someone else\u2019s CNIC — or a fraudulently used one — on your number.',
    ],
    sections: [
      {
        heading: 'Why biometric verification exists',
        paragraphs: [
          'Before biometric rules, SIMs were sold against photocopies of CNICs, which made it easy to register numbers on other people\u2019s identities. PTA\u2019s biometric regime closed that gap: a connection can only be issued to a living, verified CNIC holder whose fingerprints match NADRA\u2019s record at the point of sale. That is also why legitimate SIMs are never sold “already activated with someone else\u2019s fingerprints” — if a seller offers that, walk away; the number can be blocked, traced back to a report, or used by the original registrant against you.',
        ],
      },
      {
        heading: 'Where verification happens and what to bring',
        paragraphs: [
          'Verification is done at authorised points only: operator franchises and customer service centres, and approved retail outlets equipped with NADRA-linked biometric devices. Bring your original CNIC (not a photocopy or photo) in good condition. The outlet scans your fingerprints; if the record matches, the new connection is issued against your CNIC. For a replacement SIM or ownership transfer, the same outlet process applies — and the CNIC holder must be physically present.',
        ],
        bullets: [
          'Operator franchise / customer service centre or an authorised outlet with a NADRA biometric device.',
          'Your original CNIC — the named holder must be present in person.',
          'Previous SIM or number details for replacements/transfers (helpful, not always required).',
          'Any fee the outlet quotes — confirm it before verification; authorised BVS charges are small and regulated, so ask for a receipt.',
        ],
      },
      {
        heading: 'From verification to activation',
        paragraphs: [
          'After a successful biometric match, the outlet issues the SIM against your CNIC. Activation is not always instant: the record is transmitted and the connection is switched on through the operator\u2019s system, which can take from under an hour to several hours depending on network load and the completeness of the record. Keep the SIM packet/jacket with the number printed on it, and if the SIM shows no signal after waiting a reasonable time, return to the same outlet with your CNIC and receipt rather than letting another shop “fix” it by re-registering it.',
          'Once active, confirm the listing with the official 668 check: text your CNIC to 668 or use cnic.sims.pk and make sure your new number appears in your own list. That two-minute check catches outlet mistakes early, while they are still easy to correct.',
        ],
      },
      {
        heading: 'If your fingerprints do not match or will not scan',
        paragraphs: [
          'Manual labour, age, skin conditions and repeated failed attempts can make fingerprints hard to capture. Outlets can usually retry with different fingers, cleaned/dry hands, and device calibration. If matches repeatedly fail, do not let anyone “help” by registering the SIM on a relative\u2019s CNIC instead — that creates exactly the untraceable ownership the rules exist to prevent, and the connection can be blocked later. Instead, ask the franchise for guidance on verification through NADRA channels with your CNIC record, and keep any receipts they give you.',
          'Never accept offers from agents who claim they can bypass biometrics, use someone else\u2019s fingerprints, or sell you a SIM that is already verified. Those connections are routinely blocked in PTA/operator clean-up drives, and money spent on them is lost.',
        ],
      },
      {
        heading: 'Buying a SIM safely: a short checklist',
        paragraphs: [
          'Buy only from an authorised outlet of the operator (Jazz, Zong, Ufone, Telenor or SCOM), verify biometrically in person with your original CNIC, keep the number packet and receipt, activate on your own phone, and run the 668 check the same day. If anyone asks you to hand over your CNIC photocopy or sign blank forms for a “free SIM”, decline — legitimate issuance needs your CNIC document shown at the outlet, not surrendered copies left behind.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is biometric verification required for every new SIM in Pakistan?',
        answer:
          'Yes. New connections are issued only after the buyer\u2019s fingerprints are verified against NADRA records at an authorised outlet with a biometric device, using the buyer\u2019s original CNIC.',
      },
      {
        question: 'Can someone else verify a SIM on my CNIC for me?',
        answer:
          'No. The CNIC holder must be present and give their own fingerprints. Replacement SIMs and ownership transfers work the same way — a relative cannot complete biometric verification using your CNIC.',
      },
      {
        question: 'What if my fingerprints fail at the outlet?',
        answer:
          'Retry with other fingers and clean, dry hands. If matches keep failing, ask the franchise for the NADRA-record verification route and keep receipts. Never let the SIM be registered on someone else\u2019s CNIC as a workaround.',
      },
      {
        question: 'Why do sellers offer “already active” SIMs, and is it safe?',
        answer:
          'Those SIMs are registered to someone else\u2019s CNIC and can be blocked or misused. Buying them risks losing the number and being linked to activity you did not do. Always buy a fresh connection verified to your own CNIC.',
      },
      {
        question: 'How long does activation take after biometric verification?',
        answer:
          'Often within a few hours, sometimes longer during peak load. Keep the packet and receipt; if there is still no signal after a reasonable wait, return to the same authorised outlet with your CNIC.',
      },
    ],
    sources: [
      { label: 'PTA — official SIM Information System (cnic.sims.pk)', url: 'https://cnic.sims.pk/' },
      { label: 'Jazz — store locator & customer care', url: 'https://jazz.com.pk/contact-us' },
      { label: 'Zong — contact us & service centres', url: 'https://www.zong.com.pk/contact-us' },
    ],
  },
  {
    slug: 'sim-ownership-transfer-pakistan',
    title: 'SIM Ownership Transfer and Duplicate SIM Process in Pakistan',
    metaTitle: 'Transfer SIM Ownership or Get a Duplicate SIM — Process',
    metaDescription:
      'Transferring a number to another CNIC or replacing a lost SIM both need biometric verification with original CNICs at the operator\u2019s franchise. Fees, steps and mistakes to avoid.',
    excerpt:
      'Ownership transfer moves a number to a new CNIC holder; a duplicate SIM replaces a lost one under the same number. Both need biometric verification at the operator\u2019s franchise — here is exactly how each works and how they differ from porting.',
    author: 'Saad Akram',
    category: 'Guides',
    tags: ['transfer', 'duplicate-sim', 'replacement', 'ownership'],
    image: '/blog/sim-ownership-nadra-complete-guide-2026.webp',
    imageAlt: 'Transferring SIM ownership or issuing a duplicate SIM with CNIC biometric verification',
    datePublished: '2026-11-25',
    dateUpdated: '2026-12-12',
    intro: [
      'Two everyday tasks are often confused. An ownership transfer moves an existing number from one person\u2019s CNIC to another\u2019s — for example when a parent gifts a long-held number to a child, or a business reassigns a line. A duplicate (replacement) SIM keeps the same owner and number but replaces the physical SIM when the old one is lost, damaged or stolen. Both are done in person at the issuing operator\u2019s franchise or customer service centre with biometric verification, because both change who controls a registered connection.',
      'This guide separates the two procedures, lists what each party must bring, explains charges and timing honestly (they vary by operator), and distinguishes both from mobile number portability — switching networks while keeping your number, which is a third, different process.',
    ],
    sections: [
      {
        heading: 'Ownership transfer: moving a number to a new CNIC holder',
        paragraphs: [
          'Both the current registered owner and the new owner visit the operator\u2019s franchise or customer service centre together, each with their original CNIC. Staff verify both people biometrically, stop the connection from the old CNIC record, and re-issue it on the new CNIC. The number, package type (prepaid/postpaid rules permitting) and balance history handling are explained at the counter before anything is signed — ask specifically what happens to remaining balance, bundles and postpaid dues, because policies differ by operator and connection type.',
          'Get a printed receipt showing the transfer and keep it with the SIM jacket. Then confirm the change with PTA\u2019s official check: text the new owner\u2019s CNIC to 668 (or use cnic.sims.pk) and confirm the number now appears in their list and no longer in the previous owner\u2019s.',
        ],
        bullets: [
          'Both parties present in person with original CNICs for biometric verification.',
          'Ask before proceeding: balance/bundle treatment, postpaid dues, and any transfer fee.',
          'Collect the receipt; verify afterwards via the new owner\u2019s 668 check.',
        ],
      },
      {
        heading: 'Duplicate SIM: replacing a lost, damaged or stolen SIM',
        paragraphs: [
          'For a replacement, only the registered owner attends, with the original CNIC, for biometric verification. The outlet permanently stops the old SIM and issues a new physical SIM with the same number. If the problem is theft, block the SIM by helpline first (Jazz 111, Zong 310, Ufone 333, Telenor 345, SCOM 355) so the number cannot be misused while you travel to the outlet — our block-a-lost-SIM guide covers that sequence.',
          'A duplicate SIM requires the issuing operator\u2019s franchise/customer service centre or an authorised outlet — not any mobile shop — because the biometric deregistration of the old SIM must happen in the operator\u2019s system. Keep the old SIM packet details handy; they speed up locating the record, though the CNIC verification is what authorises the replacement.',
        ],
      },
      {
        heading: 'Transfer is not porting: three different things',
        paragraphs: [
          'Confusing these terms wastes trips. Ownership transfer changes the CNIC holder on the same network. A duplicate SIM changes the physical card, not the owner or network. Number portability (MNP) moves your number from one network (say Jazz) to another (say Zong) while you remain the owner — it is requested from the gaining operator, typically by SMS to the porting short code shown by that operator, and your prefix stays the same even though the current network changes. That is why a prefix alone cannot prove which network a ported number is on today.',
        ],
        table: {
          caption: 'Transfer vs duplicate vs porting at a glance',
          headers: ['Process', 'What changes', 'Who must attend', 'Where'],
          rows: [
            ['Ownership transfer', 'CNIC holder of the number', 'Current + new owner, original CNICs', 'Issuing operator\u2019s franchise/CSC'],
            ['Duplicate SIM', 'Physical SIM card only', 'Registered owner with original CNIC', 'Issuing operator\u2019s franchise/CSC'],
            ['Number porting (MNP)', 'Network, number stays yours', 'Owner, per gaining operator\u2019s process', 'Gaining operator (SMS/app/franchise)'],
          ],
        },
      },
      {
        heading: 'Family, employer and “unofficial owner” situations',
        paragraphs: [
          'Common messy cases: a company number registered to an ex-employee\u2019s CNIC, a deceased relative\u2019s number the family wants to keep, or a SIM registered to a parent but used by a child. The lawful route in each case starts at the operator\u2019s customer service centre with whatever documents prove the relationship or authority (death certificate and succession documents for a deceased holder; employer letter plus the registered holder for business lines). Outcomes depend on the operator\u2019s policy and documentation, so bring everything relevant and ask for the requirement list in writing before paying anything. Agents promising transfers “without the owner” or “without biometrics” are describing fraud, not a shortcut.',
        ],
      },
      {
        heading: 'Mistakes that make transfers fail',
        paragraphs: [
          'The usual failures are avoidable: photocopies instead of original CNICs, only one party attending a transfer, trying to transfer a SIM that is already blocked for misuse, unpaid postpaid dues, and using an unauthorised retailer that cannot access the operator\u2019s system. If a transfer is refused, ask the centre to note the exact reason and required document on your copy, then return with it — vague “system error” answers rarely move a case forward.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I transfer my SIM to a family member?',
        answer:
          'Yes. Both the current holder and the new holder visit the issuing operator\u2019s franchise/customer service centre with original CNICs for biometric verification. Confirm balance, bundle and dues treatment at the counter and keep the receipt.',
      },
      {
        question: 'Is a duplicate SIM the same number?',
        answer:
          'Yes. A duplicate/replacement SIM is a new physical SIM issued for the same number after biometric verification; the old SIM is stopped permanently at the same time.',
      },
      {
        question: 'What is the difference between transfer and porting?',
        answer:
          'Transfer changes the CNIC owner on the same network. Porting (MNP) keeps you as owner but moves the number to a different network. A duplicate SIM changes neither — only the physical card.',
      },
      {
        question: 'Can ownership be transferred without the current owner?',
        answer:
          'Not through a normal transfer — both parties must biometrically verify. Exceptional cases (deceased or unreachable holder) are handled by operators case-by-case with legal documents at a customer service centre.',
      },
      {
        question: 'How much do transfer and duplicate SIMs cost?',
        answer:
          'Charges vary by operator and connection type and are quoted at the counter. Confirm the exact fee and get a receipt before proceeding; avoid agents offering “free” transfers outside official channels.',
      },
    ],
    sources: [
      { label: 'PTA — SIM Information System (verify ownership changes via 668)', url: 'https://cnic.sims.pk/' },
      { label: 'Zong — customer care & complaints', url: 'https://www.zong.com.pk/contact-us' },
      { label: 'Ufone — customer care', url: 'https://www.ufone.com/customer-care/' },
    ],
  },
  {
    slug: 'sim-fraud-and-scam-protection-pakistan',
    title: 'SIM Fraud and Mobile Scams in Pakistan: Spot Them and Protect Yourself',
    metaTitle: 'SIM Fraud & Mobile Scams in Pakistan — How to Protect Yourself',
    metaDescription:
      'Fake prize SMS, impersonation calls and OTP phishing are the top SIM scams in Pakistan. Red flags, protection checklist, and exactly what to do if you fall for one.',
    excerpt:
      'Most SIM fraud in Pakistan starts with a convincing SMS or call. Learn the red flags of prize, loan and impersonation scams, the habits that block them, and the first steps to take if you have shared an OTP or money.',
    author: 'Saad Akram',
    category: 'SIM Safety',
    tags: ['fraud', 'scam', 'safety', 'otp', 'protection'],
    image: '/blog/privacy-and-security-best-practices-for-sim-card-safety.webp',
    imageAlt: 'Protecting your SIM, CNIC and mobile accounts from fraud and scam calls',
    datePublished: '2026-11-28',
    dateUpdated: '2026-12-12',
    intro: [
      'Because Pakistani mobile numbers unlock banking, wallets and messaging accounts, scammers target the SIM itself: messages claiming a prize or a blocked account, calls impersonating bank or PTA staff, and loan apps that harass your contacts. The pattern is consistent — urgency, secrecy (“don\u2019t tell anyone”), and a request for an OTP, a small “processing fee”, or a photo of your CNIC. Genuine banks, PTA and operators never ask for those things over calls or SMS.',
      'This guide catalogues the scams you are most likely to meet, lists the red flags that expose them in seconds, and gives a practical protection routine — including the two-minute 668 check that confirms no SIMs are quietly registered on your CNIC. If you have already shared an OTP or sent money, the recovery steps at the end tell you what to do in the first hour, when recovery is still realistic.',
    ],
    sections: [
      {
        heading: 'The scams you will actually meet',
        paragraphs: [
          'Prize and lottery SMS (“Congratulations, you won Rs. 25,000 in a lucky draw”) ask you to call a number or pay a tax/processing fee — a real winnings process never starts with an unsolicited SMS asking for payment. Impersonation calls from “bank security”, “PTA”, “NADRA” or “police” create panic about a blocked account or CNIC and pressure you to read out OTPs or confirm CNIC details. Loan-app fraud lends small amounts with hidden terms, then harasses every contact in your phone book when repayment is disputed. Fake job and recruitment messages demand fees. In each case the attacker\u2019s goal is the same: your OTP, your wallet, or your identity documents.',
        ],
      },
      {
        heading: 'Red flags: five seconds to spot most scams',
        paragraphs: [
          'Hang up or stop replying when you see any combination of these signals. Legitimate organisations tolerate a callback on their official number; scammers insist you stay on the line.',
        ],
        bullets: [
          'Urgency and secrecy: “account blocked today”, “don\u2019t tell your family”, “act in 5 minutes”.',
          'Requests for OTPs, PINs, passwords, or photographs of your CNIC (front/back).',
          'Payments demanded as “tax”, “processing” or “release fees” for prizes, jobs or refunds.',
          'Unknown numbers calling from WhatsApp claiming to be officials, with no verifiable identity.',
          'Links in SMS asking you to “verify your account” or install an app from outside the Play Store.',
        ],
      },
      {
        heading: 'Protect yourself: the routine that works',
        paragraphs: [
          'Run the official CNIC check (SMS your CNIC to 668 or use cnic.sims.pk) every few months and after buying any SIM — it reveals SIMs issued on your identity that you never bought. Keep your CNIC copies controlled: collect photocopies when you leave a shop, never leave signed blank forms, and never hand your CNIC photo to anyone on a call. Buy SIMs only through authorised biometric outlets (see our biometric verification guide), and treat any “already active” SIM from a street seller as radioactive.',
          'On the phone itself: screen unknown numbers, never read OTPs to callers (“our bank will NEVER ask” is literally true), and verify any alarming claim by hanging up and dialling the official helpline yourself — Jazz 111, Zong 310, Ufone 333, Telenor 345, SCOM 355, or your bank\u2019s number printed on your card.',
        ],
      },
      {
        heading: 'SIM-swap and account-takeover caution',
        paragraphs: [
          'The most damaging SIM crime is the “SIM swap”: an attacker convinces a franchise or retailer to issue a duplicate SIM for your number onto their hands, then resets your banking and email passwords with the OTPs that follow. Defences are boring but effective — biometric-only issuance at official centres (a duplicate needs your fingerprints and CNIC), prompt blocking via helpline if your phone is lost, and telling your bank immediately if your number suddenly loses signal without explanation. Sudden unexplained signal loss on your primary number is a telecom emergency: treat it like a bank alert, not a network glitch.',
        ],
      },
      {
        heading: 'If you already shared an OTP or sent money',
        paragraphs: [
          'Act within the hour. Call your bank\u2019s helpline and Easypaisa/JazzCash support to flag the wallet/account and ask for transaction blocking; change passwords for email and financial apps from a clean device; block the SIM via your operator if misuse is ongoing. Preserve everything — screenshots, numbers, chat exports, transaction IDs — then report: spam/fraud SMS to PTA on 9000, service/fraud complaints at complaint.pta.gov.pk, and crimes (impersonation, blackmail, financial fraud) to NCCIA on 1799 or complaint.nccia.gov.pk. Recovery is never guaranteed, but early reports are consistently the ones that succeed.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How can I tell if a “prize” SMS is a scam?',
        answer:
          'Real prizes do not announce themselves by random SMS demanding a fee. If the message creates urgency, asks for payment or personal details, or comes from an ordinary mobile number, treat it as fraud: do not call back, forward it to 9000, and block the sender.',
      },
      {
        question: 'Will PTA or my bank ever ask for my OTP on a call?',
        answer:
          'Never. OTPs are proof of your identity for a transaction you initiated. Anyone asking you to read one out — bank, PTA, NADRA, police or operator — is impersonating them. Hang up and call the official helpline yourself.',
      },
      {
        question: 'What should I do if my phone suddenly loses signal?',
        answer:
          'Check whether the SIM was blocked or swapped: call your operator\u2019s helpline from another phone immediately. Unexplained loss of signal on your main number can indicate a fraudulent duplicate SIM — ask for the SIM to be secured and review your bank/wallet activity at once.',
      },
      {
        question: 'I sent money to a fraudster. Can it be recovered?',
        answer:
          'Sometimes, if you act within minutes: call your bank or wallet provider to flag the transaction, then report to NCCIA on 1799 and PTA via complaint.pta.gov.pk with all evidence. Speed and transaction IDs matter most.',
      },
      {
        question: 'How often should I check SIMs on my CNIC?',
        answer:
          'Every few months, and immediately after buying a SIM, replacing a lost one, or suspecting your CNIC copies were misused. The 668 SMS check takes about two minutes.',
      },
    ],
    sources: [
      { label: 'PTA — report fraud calls/SMS (9000)', url: 'https://www.pta.gov.pk/category/report-fraud-callssmss-884766986-2023-05-30' },
      { label: 'NCCIA — report cybercrime (helpline 1799)', url: 'https://www.nccia.gov.pk/' },
      { label: 'PTA SIM Information System (668 / cnic.sims.pk)', url: 'https://cnic.sims.pk/' },
    ],
  },
  {
    slug: 'pta-complaint-guide-pakistan',
    title: 'PTA Complaint Guide Pakistan: CMS Portal, App and 0800-55055',
    metaTitle: 'How to Complain to PTA Pakistan — CMS Portal & 0800-55055',
    metaDescription:
      'Operator won\u2019t fix it? Escalate to PTA via complaint.pta.gov.pk, the PTA CMS app or 0800-55055 (9am–9pm). When to complain, what to attach, and realistic timelines.',
    excerpt:
      'PTA is the regulator of last resort for billing, SIM registration, porting and service disputes. This guide explains the operator-first rule, how to file at complaint.pta.gov.pk or 0800-55055, and how to attach evidence that gets cases resolved.',
    author: 'Saad Akram',
    category: 'Guides',
    tags: ['pta', 'complaint', 'cms', 'consumer'],
    image: '/blog/pakistan-cnic-number-detail-check-sms-method.webp',
    imageAlt: 'Filing a consumer complaint with PTA through the CMS portal or app',
    datePublished: '2026-11-29',
    dateUpdated: '2026-12-12',
    intro: [
      'Pakistan Telecommunication Authority (PTA) regulates operators and handles consumer complaints that operators fail to resolve — billing shocks, SIM registration disputes, porting problems, service failures and fraud reports. PTA expects you to complain to your operator first (Jazz, Zong, Ufone, Telenor or SCOM) and keep their reference number; if the operator does not resolve it satisfactorily, you escalate through PTA\u2019s Consumer Complaint Management System (CMS) online, in the PTA CMS mobile app, or by phone on 0800-55055.',
      'Complaints succeed on specifics: dates, numbers, amounts, screenshots and the operator\u2019s reference. This guide explains the escalation ladder, how to create a CMS profile, what evidence to attach for the common complaint types, and honest expectations about timelines.',
    ],
    sections: [
      {
        heading: 'The escalation ladder: operator first, PTA second',
        paragraphs: [
          'Step one is always your operator: helpline (Jazz 111, Zong 310, Ufone 333, Telenor 345, SCOM 355 from their own networks; long numbers on our operator pages from any phone), official app complaint flow, or a franchise visit. Record the date, the agent/service centre name, and the complaint reference — PTA\u2019s CMS asks whether the operator was contacted, and unresolved-with-reference cases move faster.',
          'Step two is PTA. File at complaint.pta.gov.pk or in the PTA CMS app (Android/iOS), or call the consumer support centre on 0800-55055 between 9am and 9pm, seven days a week. Creating a CMS web profile requires a mobile number registered against your own CNIC and name — the same identity discipline as the SIM records themselves.',
        ],
      },
      {
        heading: 'Filing on the CMS portal: step by step',
        paragraphs: [
          'Create/sign in to your CMS profile, choose the complaint category that matches your problem (billing/charge, service quality, SIM registration/issuance, number portability, harassment/spam referral), and describe the issue with the facts PTA adjudicators need: your number, the operator, dates, amounts charged or promised, and the operator complaint reference. Upload evidence — bills, screenshots of charges or messages, the 668 reply if the dispute concerns registration, and any written commitments from the operator.',
        ],
        bullets: [
          'Your mobile number and the operator concerned.',
          'Operator complaint reference number and dates of contact.',
          'Amounts, package names and screenshots/bills proving the issue.',
          'For registration disputes: your 668/cnic.sims.pk result showing the number.',
        ],
      },
      {
        heading: 'What PTA can and cannot do',
        paragraphs: [
          'PTA can direct operators to correct billing, register or deregister SIMs, complete or reverse porting, and act on spam/fraud patterns; it also tracks operator responsiveness. PTA cannot restore money already spent with criminals in every case, and it is not the police: theft, blackmail, impersonation and online financial fraud are NCCIA matters (helpline 1799). Filing in the right forum first time — PTA CMS for regulated service issues, NCCIA for crimes, 9000 for bulk spam SMS — is the fastest route to a real outcome.',
        ],
        table: {
          caption: 'PTA CMS vs other channels',
          headers: ['Situation', 'Correct first channel', 'Escalation'],
          rows: [
            ['Billing / service / porting dispute', 'Operator helpline or app', 'PTA CMS · complaint.pta.gov.pk · 0800-55055'],
            ['SIM on your CNIC you never bought', 'Issuing operator (block it)', 'PTA CMS with your 668 reply attached'],
            ['Bulk spam SMS', 'Forward to 9000', 'PTA CMS if pattern continues'],
            ['Fraud, harassment, blackmail', 'NCCIA 1799 · complaint.nccia.gov.pk', 'Bank/wallet flag immediately if money moved'],
          ],
        },
      },
      {
        heading: 'Timelines and follow-up',
        paragraphs: [
          'PTA forwards complaints to operators for response and monitors disposal; simple billing corrections often resolve within days once the operator acts, while registration disputes involving biometric verification at a centre can take longer. Keep your CMS complaint ID, check status in the portal/app, and respond promptly if PTA or the operator asks for further documents. If an operator closes your case without contacting you or without fixing the issue, reopen via CMS with that fact stated plainly — “closed without resolution” with dates attached is itself strong evidence.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I have to complain to my operator before PTA?',
        answer:
          'Yes, for service, billing and porting issues PTA expects the operator to have been given a chance first. Keep the helpline/app reference number — CMS cases with operator references are processed faster.',
      },
      {
        question: 'How do I contact PTA by phone?',
        answer:
          'Call the consumer support centre on 0800-55055 between 9am and 9pm, seven days a week. For written complaints use complaint.pta.gov.pk or the PTA CMS mobile app.',
      },
      {
        question: 'What evidence should I attach to a CMS complaint?',
        answer:
          'Your number and operator, dates, amounts, bills or screenshots, the operator complaint reference, and — for registration disputes — your 668/cnic.sims.pk result. Specifics resolve cases; general descriptions stall them.',
      },
      {
        question: 'Can PTA recover money lost to a scam?',
        answer:
          'PTA regulates operators and can act on service/fraud patterns, but criminal recovery is led by your bank/wallet (immediately) and NCCIA (helpline 1799). Report to all relevant channels with the same evidence pack.',
      },
      {
        question: 'How long does a PTA complaint take?',
        answer:
          'It depends on the operator\u2019s response. Billing corrections are often resolved in days after PTA forwards the case; registration disputes needing centre visits take longer. Track your complaint ID in the CMS portal/app.',
      },
    ],
    sources: [
      { label: 'PTA Consumer Complaint Management System', url: 'https://complaint.pta.gov.pk/' },
      { label: 'PTA — consumer support information', url: 'https://www.pta.gov.pk/' },
      { label: 'NCCIA — report cybercrime (helpline 1799)', url: 'https://www.nccia.gov.pk/' },
    ],
  },
  {
    slug: 'check-your-own-mobile-number-pakistan',
    title: 'How to Check Your Own Mobile Number on Jazz, Zong, Ufone & Telenor',
    metaTitle: 'Check Your Own Mobile Number (All Networks) — Codes & Apps',
    metaDescription:
      'Forgot your own number? Jazz *99#, Zong *8#, Telenor blank SMS to 7421, plus app and helpline methods for every network including SCOM. Quick, official ways that work.',
    excerpt:
      'New SIM, second phone, visitor SIM — everyone forgets a number sometimes. Dial the network\u2019s USSD code, send a blank SMS, or open the operator\u2019s official app: here are the working methods for each network.',
    author: 'Saad Akram',
    category: 'Guides',
    tags: ['own-number', 'ussd', 'jazz', 'zong', 'ufone', 'telenor', 'scom'],
    image: '/blog/how-to-check-sim-details-pakistan-2026-guide.webp',
    imageAlt: 'Checking your own mobile number with USSD codes and operator apps',
    datePublished: '2026-11-30',
    dateUpdated: '2026-12-12',
    intro: [
      'You insert a SIM you have not used in months and realise you cannot remember its number — for a bank callback, a form, or giving it to a friend. Every Pakistani network offers a free way to display your own number: a USSD code you dial, a blank SMS you send, or your profile inside the operator\u2019s official app. None of these show anyone else\u2019s number; they simply read the identity programmed on your own SIM.',
      'This guide lists the current methods per operator — Jazz, Zong, Ufone, Telenor and SCOM — including the app fallbacks when a code does not respond, and how to find the number printed on old SIM packets and bills. Codes can change over time, so if a code returns nothing, the app and helpline routes in the same table will still work.',
    ],
    sections: [
      {
        heading: 'Check your number by network',
        paragraphs: [
          'Dial the code from the phone containing the SIM whose number you want. USSD codes are free and show the number on screen immediately. If the code brings up a menu instead, look for “My number” / “My account” options — operators occasionally restructure menus.',
        ],
        table: {
          caption: 'Own-number checks by operator',
          headers: ['Operator', 'USSD / SMS method', 'App method', 'Helpline (from own SIM)'],
          rows: [
            ['Jazz', 'Dial *99#', 'Jazz SIMOSA app → account profile', '111 (prepaid) · 777 (postpay)'],
            ['Zong', 'Dial *8#', 'My Zong App → dashboard/profile', '310'],
            ['Ufone', 'Dial *780*3#', 'UPTCL (Ufone) app → profile', '333'],
            ['Telenor', 'Send a blank SMS to 7421', 'My Telenor App → account', '345'],
            ['SCOM', 'Call 355 and ask (menu prompts vary)', 'SCO website account / CSC visit', '355'],
          ],
        },
      },
      {
        heading: 'When codes do not respond',
        paragraphs: [
          'USSD menus change: a code may open a bundle menu instead of showing the number, or expire after a tariff change. The operator apps are the stable fallback — Jazz SIMOSA, My Zong App, Ufone\u2019s UPTCL app and My Telenor App all display your number on the account screen after sign-in with that SIM. Keep the app for your primary network installed; it also shows balance, bundles and your CNIC-registration status details useful in disputes.',
          'For SCOM, call 355 from the SCOM SIM or 111-726-726 from any network and ask the agent to confirm your number after identity verification; SCO customer service centres in Gilgit-Baltistan and Azad Kashmir can also print it from your CNIC record in person.',
        ],
        bullets: [
          'Try the USSD/SMS method first — it is instant and free.',
          'Open the official app for your network and check the profile/dashboard.',
          'Call the helpline from the SIM itself and ask the agent to confirm the number.',
          'Check the SIM packet/jacket, old bills, or a message you previously sent from this phone.',
        ],
      },
      {
        heading: 'Find numbers you own but cannot check right now',
        paragraphs: [
          'If the SIM is in a drawer, a router, or someone else\u2019s phone, insert it into any unlocked phone and run the same check. If the SIM is inactive, contact the issuing operator\u2019s helpline with your CNIC details — they can tell you the number(s) registered to you on their network and whether the connection is still active. To see all your numbers across networks at once, use the official PTA method: text your CNIC to 668 or visit cnic.sims.pk (full steps in our CNIC guide).',
        ],
      },
      {
        heading: 'A note on “number finder” websites',
        paragraphs: [
          'Websites offering to reveal the owner of any number — name, CNIC, address, location — cannot deliver that lawfully, and their “results” are fabricated or harvested. The legitimate checks in this guide work because they operate on your own SIM or your own CNIC record. If a site asks for your CNIC photo or an OTP to “find your number”, leave immediately: your number is available free through the methods above.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the code to check my Jazz number?',
        answer:
          'Dial *99# from your Jazz SIM. You can also open the Jazz SIMOSA app profile or call 111 (prepaid) / 777 (postpay) and ask the agent.',
      },
      {
        question: 'How do I check my Zong number?',
        answer:
          'Dial *8# from your Zong SIM, open the My Zong App dashboard, or call 310 from the Zong number and ask.',
      },
      {
        question: 'How do I check my Telenor number?',
        answer:
          'Send a blank SMS to 7421 from your Telenor SIM — the reply shows your number. The My Telenor App account screen and helpline 345 also confirm it.',
      },
      {
        question: 'How do I check my Ufone number?',
        answer:
          'Dial *780*3# from your Ufone SIM, check the UPTCL app profile, or call 333 from the Ufone number.',
      },
      {
        question: 'Can I list all numbers registered to my CNIC at once?',
        answer:
          'Yes — use PTA\u2019s official service: SMS your 13-digit CNIC (no dashes) to 668, or enter it at cnic.sims.pk. See our CNIC SIM check guide for the full walkthrough.',
      },
    ],
    sources: [
      { label: 'Jazz — contact & self-care (SIMOSA)', url: 'https://jazz.com.pk/contact-us' },
      { label: 'Zong — contact us (310 / UAN)', url: 'https://www.zong.com.pk/contact-us' },
      { label: 'Ufone — customer care (333)', url: 'https://www.ufone.com/customer-care/' },
    ],
  },
];
