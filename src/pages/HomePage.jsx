import Hero from '../components/Hero'
import BannerGrid from '../components/BannerGrid'
import AboutSection from '../components/AboutSection'
import CollectionSection from '../components/CollectionSection'
import ProductCarousel from '../components/ProductCarousel'
import LatestProducts from '../components/LatestProducts'
import InstagramGrid from '../components/InstagramGrid'
import BrandLogos from '../components/BrandLogos'
import Testimonials from '../components/Testimonials'
import BlogSection from '../components/BlogSection'
import VideoSection from '../components/VideoSection'

export default function HomePage({ onSubscribe }) {
  return (
    <>
      <Hero onSubscribe={onSubscribe} />
      <BannerGrid />
      <AboutSection />
      <CollectionSection />
      <ProductCarousel />
      <LatestProducts />
      <InstagramGrid />
      <BrandLogos />
      <Testimonials />
      <BlogSection />
      <VideoSection />
    </>
  )
}
