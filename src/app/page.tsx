import IntroGate from "@/components/intro/IntroGate";
import AboutSection from "@/components/sections/AboutSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectSection from "@/components/sections/ProjectSection";


export default function Home() {
    return (
        <IntroGate>
            <main>
                <HeroSection />
                <AboutSection />
                <ProjectSection />
            </main>
        </IntroGate>
    );
}