import { PremiumShell } from "@/components/premium/premium-shell";
import { PremiumNav } from "@/components/premium/premium-nav";
import { HeroClinic } from "@/components/premium/hero-clinic";
import { IntroNeedsAbout } from "@/components/premium/intro-needs-about";
import { ServicesCare } from "@/components/premium/services-care";
import { ExperienceBento } from "@/components/premium/experience-bento";
import { SmilePlanner } from "@/components/premium/smile-planner";
import { PersonalCare } from "@/components/premium/personal-care";
import { StoriesFaq } from "@/components/premium/stories-faq";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <PremiumShell>
      <div className="min-h-screen bg-pure text-ink">
        <PremiumNav />
        <main>
          <HeroClinic />
          <IntroNeedsAbout />
          <ServicesCare />
          <ExperienceBento />
          <SmilePlanner />
          <PersonalCare />
          <StoriesFaq />
        </main>
        <SiteFooter tone="dark" />
      </div>
    </PremiumShell>
  );
}
