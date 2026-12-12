'use client';

import { useEffect, lazy, Suspense } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { LazySection } from '@/components/LazySection';
import { ScrollToTop } from '@/components/ScrollToTop';
import { BlogSection } from '@/components/BlogSection';
import { NewsletterSubscribeSection } from '@/components/NewsletterSubscribeSection';
import { AppDownloadSection } from '@/components/AppDownloadSection';

// Lazy load components (the Phase 3B app section is imported statically
// above so it is server-rendered — LazySection would hide it from SSR/SEO)
const FeaturesSection = lazy(() => import('@/components/FeaturesSection').then(m => ({ default: m.FeaturesSection })));
const ServiceSection = lazy(() => import('@/components/ServiceSection').then(m => ({ default: m.ServiceSection })));
const HowItWorksSection = lazy(() => import('@/components/HowItWorksSection').then(m => ({ default: m.HowItWorksSection })));
const DisclaimerSection = lazy(() => import('@/components/DisclaimerSection').then(m => ({ default: m.DisclaimerSection })));
const CTASection = lazy(() => import('@/components/CTASection').then(m => ({ default: m.CTASection })));
const Footer = lazy(() => import('@/components/Footer').then(m => ({ default: m.Footer })));

// Loading fallback component
function SectionLoader() {
    return (
        <div className="w-full min-h-[400px] flex items-center justify-center">
            <div className="w-10 h-10 border-3 border-accent/30 border-t-accent rounded-full animate-spin"></div>
        </div>
    );
}

interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    author: string;
    date: string;
    readTime: string;
    category: string;
    image: string;
}

interface HomeContentProps {
    blogPosts: BlogPost[];
}

export function HomeContent({ blogPosts }: HomeContentProps) {
    useEffect(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
        return () => {
            document.documentElement.style.scrollBehavior = 'auto';
        };
    }, []);

    return (
        <div className="min-h-screen overflow-x-hidden">
            <Header />
            <main className="w-full">
                <HeroSection />

                <Suspense fallback={<SectionLoader />}>
                    <LazySection>
                        <FeaturesSection />
                    </LazySection>
                </Suspense>

                <Suspense fallback={<SectionLoader />}>
                    <LazySection>
                        <ServiceSection />
                    </LazySection>
                </Suspense>

                <Suspense fallback={<SectionLoader />}>
                    <LazySection>
                        <HowItWorksSection />
                    </LazySection>
                </Suspense>

                <BlogSection initialPosts={blogPosts} />

                <NewsletterSubscribeSection
                    title="New SIM safety guides, first"
                    description="Occasional emails when we publish a new guide on checking your own CNIC SIMs, blocking a lost SIM, biometric verification or reporting fraud in Pakistan. No spam, unsubscribe anytime."
                />

                <Suspense fallback={<SectionLoader />}>
                    <LazySection>
                        <DisclaimerSection />
                    </LazySection>
                </Suspense>

                <Suspense fallback={<SectionLoader />}>
                    <LazySection>
                        <CTASection />
                    </LazySection>
                </Suspense>

                {/* Phase 3B: the one homepage app section, below the main content.
                    Rendered statically (not LazySection) so it appears in SSR HTML. */}
                <AppDownloadSection />

                <Suspense fallback={<SectionLoader />}>
                    <Footer />
                </Suspense>
            </main>
            <ScrollToTop />
        </div>
    );
}
