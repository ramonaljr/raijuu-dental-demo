import { PremiumShell } from "@/components/premium/premium-shell";
import { PremiumNav } from "@/components/premium/premium-nav";
import { HeroClinic } from "@/components/premium/hero-clinic";
import { ServicesCare } from "@/components/premium/services-care";
import { SmilePlanner } from "@/components/premium/smile-planner";
import { ExperienceBento } from "@/components/premium/experience-bento";
import { StoriesFaq } from "@/components/premium/stories-faq";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <PremiumShell>
      <div className="min-h-screen bg-pure text-ink">
        <PremiumNav />
        <main>
          <HeroClinic />
          <ServicesCare />
          <SmilePlanner />
          <ExperienceBento />
          <StoriesFaq />
        </main>
        <SiteFooter tone="dark" />
      </div>
    </PremiumShell>
  );
}
