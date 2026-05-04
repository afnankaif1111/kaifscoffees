// src/app/page.tsx
import { HeroSection } from '@/components/sections/HeroSection'
import { FeaturedSection } from '@/components/sections/FeaturedSection'
import { CategorySection } from '@/components/sections/CategorySection'
import { StorySection } from '@/components/sections/StorySection'
import { CTASection } from '@/components/sections/CTASection'
import { Footer } from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedSection />
      <StorySection />
      <CTASection />
      <Footer />
    </>
  )
}
