import IntroGate from "@/components/intro/IntroGate";
import HeroSection from "@/components/sections/HeroSection";


export default function Home() {
    return (
        <IntroGate>
            <main>
                <HeroSection />
            </main>
        </IntroGate>
    );
}