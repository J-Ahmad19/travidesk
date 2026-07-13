import { BeforeAfter } from "@/components/sections/before-after";
import { CTASection } from "@/components/sections/cta-section";
import { DashboardSection } from "@/components/sections/dashboard-section";
import { FAQSection } from "@/components/sections/faq-section";
import { FeatureBadges } from "@/components/sections/feature-badges";
import { FeaturesSection } from "@/components/sections/features-section";
import { Footer } from "@/components/sections/footer";
import { GettingStarted } from "@/components/sections/getting-started";
import { Hero } from "@/components/sections/hero";
import { IntegrationsSection } from "@/components/sections/integrations-section";
import { MobileSection } from "@/components/sections/mobile-section";
import { MockupSection } from "@/components/sections/mockup-section";
import { Navbar } from "@/components/sections/navbar";
import { OneScreen } from "@/components/sections/one-screen";
import { PaymentsBreakdown } from "@/components/sections/payments-breakdown";
import { PricingSection } from "@/components/sections/pricing-section";
import { RolesSection } from "@/components/sections/roles-section";
import { TrustSection } from "@/components/sections/trust-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureBadges />
      <BeforeAfter />
      <OneScreen />
      <FeaturesSection />
      <MockupSection />
      <PaymentsBreakdown />
      <RolesSection />
      <MobileSection />
      <IntegrationsSection />
      <TrustSection />
      <DashboardSection />
      <PricingSection />
      <FAQSection />
      <GettingStarted />
      <CTASection />
      <Footer />
    </>
  );
}
