import IntroGate from "@/components/intro/IntroGate";
import AboutSection from "@/components/sections/AboutSection";
import HeroSection from "@/components/sections/HeroSection";


export default function Home() {
    return (
        <IntroGate>
            <main>
                <HeroSection />
                 <AboutSection />
                 
            </main>
        </IntroGate>
    );
}