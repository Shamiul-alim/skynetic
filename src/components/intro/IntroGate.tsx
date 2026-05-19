"use client";

import { ReactNode, useCallback, useState } from "react";
import SkyneticIntroLoader from "./SkyneticIntroLoader";

type IntroGateProps = {
    children: ReactNode;
};

export default function IntroGate({ children }: IntroGateProps) {
    const [showHero, setShowHero] = useState(false);
    const [introDone, setIntroDone] = useState(false);

    const handleHeroReveal = useCallback(() => {
        setShowHero(true);
    }, []);

    const handleIntroFinish = useCallback(() => {
        setIntroDone(true);
    }, []);

    return (
        <>
            <div className={`sk-page-reveal ${showHero ? "sk-page-reveal--show" : ""}`}>
                {children}
            </div>

            {!introDone && (
                <SkyneticIntroLoader
                    onHeroReveal={handleHeroReveal}
                    onFinish={handleIntroFinish}
                />
            )}
        </>
    );
}