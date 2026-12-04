import { PageHead } from '@/components/PageHead';
import { HeroSection } from '@/sections/home/HeroSection';
import { AboutPreviewSection } from '@/sections/home/AboutPreviewSection';
import { ThreePathsSection } from '@/sections/home/ThreePathsSection';
import { EducationHomeSection } from '@/sections/home/EducationHomeSection';
import { ConsultingHomeSection } from '@/sections/home/ConsultingHomeSection';
import { ProductsHomeSection } from '@/sections/home/ProductsHomeSection';
import {
  DifferentialsSection,
  ContentsHomeSection,
  FinalCtaSection,
} from '@/sections/home/ClosingSections';

export function HomePage() {
  return (
    <>
      <PageHead
        title="GOOSES — Conhecimento para aprender. Tecnologia para transformar."
        description="Ecossistema de educação em tecnologia, consultoria especializada e desenvolvimento de produtos SaaS e soluções digitais."
        path="/"
      />
      <HeroSection />
      <AboutPreviewSection />
      <ThreePathsSection />
      <EducationHomeSection />
      <ConsultingHomeSection />
      <ProductsHomeSection />
      <DifferentialsSection />
      <ContentsHomeSection />
      <FinalCtaSection />
    </>
  );
}
