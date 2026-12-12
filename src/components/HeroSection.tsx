'use client';

import { motion } from 'motion/react';
import { ShieldCheck, PhoneOff, Hash, ArrowRight, MessageSquareText, Search } from 'lucide-react';
import Link from 'next/link';

const HERO_STEPS = [
  {
    title: 'Send your CNIC to 668',
    text: 'From your own SIM, SMS your 13-digit CNIC number (without dashes) to 668, PTA\u2019s official SIM Information System short code.',
  },
  {
    title: 'Read the list on your phone',
    text: 'PTA replies with the numbers issued on your CNIC. Keep the reply somewhere safe; it is your record.',
  },
  {
    title: 'Act on anything unknown',
    text: 'Unrecognised? Contact that operator\u2019s helpline or visit a franchise with your original CNIC to block and report it.',
  },
] as const;

export function HeroSection() {
  return (
    <section id="home" className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#7DB9BC] to-[#6FA8AB] pt-24 pb-16 sm:pt-28">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.2, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/2 -left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-white/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-1/4 -right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-white/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="text-white text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4 text-white/90">
                Pakistan SIM guides &middot; Official methods only
              </p>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Check the SIMs registered on your own CNIC
              </h1>
              <p className="text-base sm:text-lg md:text-xl mb-6 text-white/90 max-w-xl mx-auto lg:mx-0">
                Step-by-step help for checking your own SIMs through PTA&rsquo;s 668 service, blocking a lost SIM,
                verifying biometrics, and reporting spam or fraud &mdash; for Jazz, Zong, Ufone, Telenor and SCOM.
              </p>
              <p className="text-sm sm:text-base mb-8 text-white/80 max-w-xl mx-auto lg:mx-0">
                We are an independent guide site. We do not look up other people&rsquo;s names, CNICs or addresses
                from a phone number, and no website lawfully can &mdash; those records belong to operators and PTA.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3"
            >
              <Link
                href="/blog/check-sims-registered-on-your-cnic"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-primary shadow-lg transition hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageSquareText className="w-5 h-5" aria-hidden="true" />
                Check my CNIC SIMs (668)
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/sim-safety"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                Protect my SIM
              </Link>
            </motion.div>

            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-white/85">
              <Link href="/blog/block-lost-sim-pakistan" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                <PhoneOff className="w-4 h-4" aria-hidden="true" /> Lost SIM? Block it fast
              </Link>
              <a href="#search" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                <Search className="w-4 h-4" aria-hidden="true" /> Search a number or CNIC
              </a>
              <Link href="/sim-prefixes" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                <Hash className="w-4 h-4" aria-hidden="true" /> Which network does 03xx belong to?
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 sm:p-8"
          >
            <h2 className="text-xl sm:text-2xl text-primary mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              The official way, in 3 steps
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              PTA SIM Information System &mdash; full walkthrough in our{' '}
              <Link href="/blog/check-sims-registered-on-your-cnic" className="text-primary underline underline-offset-4 hover:text-primary">
                CNIC SIM check guide
              </Link>
              .
            </p>
            <ol className="space-y-4">
              {HERO_STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Operator guides">
              {[
                ['Jazz', '/carrier/jazz'],
                ['Zong', '/carrier/zong'],
                ['Ufone', '/carrier/ufone'],
                ['Telenor', '/carrier/telenor'],
                ['SCOM', '/carrier/scom'],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-primary transition hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {label} guide
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
