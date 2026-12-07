import Hero from "@/components/sections/Hero";
import PainPoints from "@/components/sections/PainPoints";
import Solution from "@/components/sections/Solution";
import Features from "@/components/sections/Features";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import AboutOwner from "@/components/sections/AboutOwner";
import Contact from "@/components/sections/Contact";
import FadeIn from "@/components/ui/FadeIn";
import DaneStrukturalne from "@/components/DaneStrukturalne";

export default function HomePage() {
  return (
    <main className="w-full overflow-hidden bg-background">
      <DaneStrukturalne />
      <Hero />
      
      <FadeIn>
        <AboutOwner />
      </FadeIn>
      
      <div id="problemy">
        <FadeIn>
          <PainPoints />
        </FadeIn>
      </div>
      
      <FadeIn>
        <Solution />
      </FadeIn>
      
      <div>
        <FadeIn>
          <Features />
        </FadeIn>
        <FadeIn>
          <Pricing />
        </FadeIn>
      </div>
      
      <div>
        <FadeIn>
          <FAQ />
        </FadeIn>
      </div>
      
      <FadeIn>
        <Gallery />
      </FadeIn>
      
      <FadeIn>
        <Testimonials />
      </FadeIn>
      
      <FadeIn>
        <Contact />
      </FadeIn>
    </main>
  );
}
