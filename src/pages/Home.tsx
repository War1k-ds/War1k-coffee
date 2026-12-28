import Hero from '../sections/Hero'
import {
  AtmosphereSection,
  BeansSection,
  KineticBand,
  MarqueeStrip,
  OriginsSection,
  PopularMenuSection,
  ReviewsSection,
} from '../sections/BrandSections'
import LocationsSection from '../components/LocationsSection'

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <PopularMenuSection />
      <KineticBand />
      <OriginsSection />
      <AtmosphereSection />
      <BeansSection />
      <ReviewsSection />
      <LocationsSection />
    </>
  )
}
