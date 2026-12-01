import { MotionConfig } from 'motion/react';
import { DemoProvider } from '@/app/providers/DemoProvider';
import { Navbar } from '@/sections/Navbar/Navbar';
import { Hero } from '@/sections/Hero/Hero';
import { TrustedBy } from '@/sections/TrustedBy/TrustedBy';
import { PlatformFeatures } from '@/sections/PlatformFeatures/PlatformFeatures';
import { WorkflowSection } from '@/sections/Workflow/Workflow';
import { Industries } from '@/sections/Industries/Industries';
import { WhyTrackier } from '@/sections/WhyTrackier/WhyTrackier';
import { AIIntegration } from '@/sections/AIIntegration/AIIntegration';
import { Testimonials } from '@/sections/Testimonials/Testimonials';
import { CTA } from '@/sections/CTA/CTA';
import { Footer } from '@/sections/Footer/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <DemoProvider>
        <a href="#main-heading" className="skip-link">
          Skip to main content
        </a>

        <div className="flex min-h-screen flex-col bg-white">
          <Navbar />

          <main className="flex-1">
            <Hero />
            <TrustedBy />
            <PlatformFeatures />
            <WorkflowSection />
            <Industries />
            <WhyTrackier />
            <AIIntegration />
            <Testimonials />
            <CTA />
          </main>

          <Footer />
        </div>
      </DemoProvider>
    </MotionConfig>
  );
}

export default App;
