'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Smartphone, Shield, Search, MapPin, Bell, Users, Globe, Lock, Eye, Database, CheckCircle, Download, Play, ArrowRight, Clock } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { APP_PRIVACY_POLICY_URL, APP_PAGE_PATH } from '@/lib/app-promo';

export function PrivacyPage() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  const aboutFeatures = [
    {
      icon: <Search className="w-6 h-6" />,
      title: 'SIM Owner Details Check',
      description: 'Check SIM owner details online, phone number details, and mobile number details with name through guided, authorized workflows in Pakistan.'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Live Tracker SIM Data',
      description: 'Consent-based live tracker sim data and device-location guidance for family safety, lost-device recovery, and field-team coordination.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Secure & Private by Design',
      description: 'SSL/TLS encryption, minimal data collection, and clear retention rules keep your searches and identity safe.'
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: 'Smart Verification Alerts',
      description: 'Get practical reminders for CNIC-linked SIM audits, OTP anomalies, and suspicious registration activity.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Built for Everyone',
      description: 'Simple flows for individuals, families, freelancers, and businesses — no technical knowledge required.'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Pakistan Network Coverage',
      description: 'Guidance for Jazz, Zong, Telenor, and Ufone verification, PTA 668 checks, and operator support channels.'
    }
  ];

  const privacyPractices = [
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'What We Collect',
      content: [
        'Search inputs you voluntarily enter (mobile number or CNIC) only to provide the requested verification guidance.',
        'Basic technical data such as device type and anonymized usage analytics to improve stability and speed.',
        'We do not collect OTPs, banking credentials, full CNIC images, or passwords through this app or website.'
      ]
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'How We Use Data',
      content: [
        'To deliver SIM owner details online check, phone number details, SIM number check, and sim details by number guidance.',
        'To prevent abuse, rate-limit automated traffic, and maintain service security.',
        'To improve help content, FAQs, and Pakistan-specific verification workflows. We never sell personal data for marketing.'
      ]
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Storage & Retention',
      content: [
        'Search history is retained only as long as needed to provide the service and meet legal obligations.',
        'You can request deletion of your account and associated data at any time via support@simownerdetail.app.',
        'Sensitive verification records should be archived by you with privacy-safe retention and deleted when no longer needed.'
      ]
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Your Rights & Choices',
      content: [
        'Request access, correction, or deletion of your data by contacting our support team.',
        'Use official PTA 668 and operator channels for self-verification instead of sharing sensitive documents with third parties.',
        'Stop location sharing immediately after the purpose is complete and review linked devices regularly.'
      ]
    }
  ];

  const appSteps = [
    {
      step: '01',
      title: 'About the App',
      description: 'SIM Owner Detail is your trusted platform for SIM owner details online check, phone number details, and SIM information system guidance in Pakistan.'
    },
    {
      step: '02',
      title: 'What It Does',
      description: 'Helps you verify CNIC-linked SIMs, validate number ownership through legal channels, and respond to fraud or harassment safely.'
    },
    {
      step: '03',
      title: 'Privacy First',
      description: 'Consent-first, privacy-safe methods only. No secret data dumps, no illegal tracking — just official, traceable actions.'
    }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      {/* Hero — About the App */}
      <section className="relative pt-24 sm:pt-28 md:pt-32 lg:pt-40 pb-12 sm:pb-16 overflow-hidden bg-gradient-to-b from-muted/30 to-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent/10 to-primary/10 rounded-full mb-6"
          >
            <Smartphone className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm uppercase tracking-wider">About Our App</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-primary mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Privacy Policy — About the App
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            SIM Owner Detail helps you check SIM owner details online, find phone number details, get mobile number details with name, run SIM number check, and access live tracker sim data guidance — with practical, privacy-conscious tools built for Pakistan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md border border-border/50"
          >
            <Clock className="w-5 h-5 text-accent" />
            <span className="text-sm text-muted-foreground">Last Updated: February 18, 2026</span>
          </motion.div>
        </div>
      </section>

      {/* Android app privacy policy (Phase 3B) */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border/50 bg-muted/20 p-6 sm:p-8" role="note">
            <h2 className="text-xl text-primary sm:text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Android App Privacy Policy
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
              The Android app <span className="font-medium text-primary">SIM OWNER DETAIL - PAK SIM</span> has its
              own privacy policy, available at{' '}
              <a
                href={APP_PRIVACY_POLICY_URL}
                target="_blank"
                rel="noopener"
                className="break-all text-accent underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {APP_PRIVACY_POLICY_URL}
              </a>
              . This page describes this website; the linked policy describes the app. Learn more on the{' '}
              <Link href={APP_PAGE_PATH} className="text-accent underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                Android App page
              </Link>
              .
            </p>
            <p lang="ur" dir="rtl" className="urdu-text mt-2 leading-relaxed text-muted-foreground">
              اینڈرائیڈ ایپ کی پرائیویسی پالیسی اوپر دیے گئے لنک پر دستیاب ہے۔
            </p>
          </div>
        </div>
      </section>

      {/* About steps */}
      <section className="relative py-12 sm:py-16 bg-gradient-to-b from-muted/20 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {appSteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-border/50 shadow-lg"
              >
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary text-white font-bold mb-4">
                  {item.step}
                </span>
                <h2 className="text-2xl text-primary mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App features */}
      <section ref={sectionRef} className="relative py-16 sm:py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-primary mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              What the App Does
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Fast, reliable SIM information system features with privacy-focused, secure search workflows.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {aboutFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="bg-gradient-to-br from-white to-muted/30 rounded-2xl p-6 sm:p-8 border border-border/50 hover:border-accent/30 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white shadow-lg mb-5">
                  {feature.icon}
                </div>
                <h3 className="text-xl sm:text-2xl text-primary mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy practices */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-b from-muted/20 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-primary mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              How We Protect Your Privacy
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We take data protection seriously and handle all data in accordance with applicable privacy laws in Pakistan.
            </p>
          </motion.div>

          <div className="space-y-8">
            {privacyPractices.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-border/50 shadow-lg"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white shadow-lg">
                    {section.icon}
                  </div>
                  <h3 className="text-2xl sm:text-3xl text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {section.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {section.content.map((paragraph, pIndex) => (
                    <li key={pIndex} className="flex items-start gap-3 text-base sm:text-lg text-muted-foreground leading-relaxed">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                      <span>{paragraph}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
            <p className="text-sm sm:text-base font-medium text-yellow-800 leading-relaxed">
              Important: Unauthorized tracking of any phone number is illegal and violates privacy laws. Always use legitimate, permission-based methods such as Google Maps location sharing, find-my-device services, and operator-provided enterprise services with explicit consent.
            </p>
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-br from-[#7DB9BC] via-accent to-[#5A9EA1] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Download className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Get the App
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            A simple utility app for convenient access to SIM-related information and services in Pakistan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href={APP_PAGE_PATH}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-2xl group w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Play className="w-6 h-6" />
              <div className="text-left">
                <p className="text-xs opacity-60">Android App</p>
                <p className="text-lg font-semibold -mt-1">SIM OWNER DETAIL - PAK SIM</p>
              </div>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-white/80">
            App privacy policy:{' '}
            <a href={APP_PRIVACY_POLICY_URL} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              sim-owner-details-policy.pages.dev
            </a>
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            <Link href={APP_PAGE_PATH} className="text-white/90 hover:text-white underline underline-offset-4">
              Learn more about the app
            </Link>
            <span className="text-white/50">•</span>
            <Link href="/disclaimer" className="text-white/90 hover:text-white underline underline-offset-4">
              Terms & Disclaimer
            </Link>
            <span className="text-white/50">•</span>
            <Link href="/contact" className="text-white/90 hover:text-white underline underline-offset-4">
              Contact support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
