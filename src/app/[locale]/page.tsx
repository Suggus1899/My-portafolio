import { setRequestLocale } from 'next-intl/server';
import { resolveAppLocale } from '@/lib/seo';
import HeroSection from '@/components/HeroSection';
import FeaturedProjectsSection from '@/components/FeaturedProjectsSection';
import CurriculumSummarySection from '@/components/CurriculumSummarySection';
import ExperienceSection from '@/components/ExperienceSection';
import FavoriteStackSection from '@/components/FavoriteStackSection';
import BlogPreviewSection from '@/components/BlogPreviewSection';
import SkillsSection from '@/components/SkillsSection';
import EducationSection from '@/components/EducationSection';
import AvailabilitySection from '@/components/AvailabilitySection';
import ContactSection from '@/components/ContactSection';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = resolveAppLocale(locale);

  return (
    <div className="flex flex-col items-center w-full">
      <HeroSection />
      <FeaturedProjectsSection />
      <CurriculumSummarySection />
      <ExperienceSection />
      <EducationSection />
      <FavoriteStackSection />
      <BlogPreviewSection locale={appLocale} />
      <SkillsSection />
      <AvailabilitySection />
      <ContactSection />
    </div>
  );
}
