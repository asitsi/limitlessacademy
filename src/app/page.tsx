import BookingSection from "@/component/home/BookingSection";
import BranchesSection from "@/component/home/BranchesSection";
import CoachesSection from "@/component/home/CoachesSection";
import HeroSection from "@/component/home/HeroSection";
import ProgramsSection from "@/component/home/ProgramsSection";
import SiteFooter from "@/component/home/SiteFooter";
import SiteHeader from "@/component/home/SiteHeader";
import StatsSection from "@/component/home/StatsSection";
import TestimonialsSection from "@/component/home/TestimonialsSection";
import { Seam } from "@/component/home/ui";

export default function Home() {
  return (
    <main className="la-site">
      <SiteHeader />
      <HeroSection />
      <Seam />
      <StatsSection />
      <CoachesSection />
      <Seam />
      <ProgramsSection />
      <Seam />
      <BranchesSection />
      <Seam />
      <TestimonialsSection />
      <Seam />
      <BookingSection />
      <SiteFooter />
    </main>
  );
}
