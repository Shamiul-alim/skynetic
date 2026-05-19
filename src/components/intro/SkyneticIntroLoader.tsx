"use client";

import { useEffect, useMemo, useState } from "react";

type LoaderSize = "short" | "square" | "portrait" | "tall" | "wide";
type LoaderTone = "normal" | "dark" | "cyan";

type LoaderCard = {
    src: string;
    size: LoaderSize;
    tone?: LoaderTone;
};

type LoaderColumn = {
    direction: "up" | "down";
    cards: LoaderCard[];
};

type SkyneticIntroLoaderProps = {
    onHeroReveal: () => void;
    onFinish: () => void;
};

const MIN_LOADING_TIME = 520;
const HERO_REVEAL_DELAY = 3850;
const INTRO_ANIMATION_TIME = 4350;
const INTRO_EXIT_TIME = 780;

const delay = (ms: number) => {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
};

const preloadImage = async (src: string) => {
    return new Promise<void>((resolve) => {
        const image = new Image();

        image.src = src;
        image.decoding = "sync";

        const done = () => resolve();

        image.onload = done;
        image.onerror = done;

        if (image.decode) {
            image.decode().then(done).catch(done);
        }
    });
};

const loaderColumns: LoaderColumn[] = [
    {
        direction: "up",
        cards: [
            { src: "/images/loader-optimized/loader-01.webp", size: "square", tone: "dark" },
            { src: "/images/loader-optimized/loader-02.webp", size: "portrait" },
            { src: "/images/loader-optimized/loader-03.webp", size: "wide" },
            { src: "/images/loader-optimized/loader-04.webp", size: "square" },
            { src: "/images/loader-optimized/loader-05.webp", size: "portrait" }
        ]
    },
    {
        direction: "down",
        cards: [
            { src: "/images/loader-optimized/loader-06.webp", size: "short" },
            { src: "/images/loader-optimized/loader-07.webp", size: "portrait" },
            { src: "/images/loader-optimized/loader-08.webp", size: "square" },
            { src: "/images/loader-optimized/loader-09.webp", size: "wide" },
            { src: "/images/loader-optimized/loader-10.webp", size: "portrait" }
        ]
    },
    {
        direction: "up",
        cards: [
            { src: "/images/loader-optimized/loader-11.webp", size: "square" },
            { src: "/images/loader-optimized/loader-12.webp", size: "wide" },
            { src: "/images/loader-optimized/loader-13.webp", size: "square" },
            { src: "/images/loader-optimized/loader-14.webp", size: "portrait" },
            { src: "/images/loader-optimized/loader-15.webp", size: "tall" }
        ]
    },
    {
        direction: "down",
        cards: [
            { src: "/images/loader-optimized/loader-16.webp", size: "short" },
            { src: "/images/loader-optimized/loader-17.webp", size: "wide" },
            { src: "/images/loader-optimized/loader-18.webp", size: "square", tone: "cyan" },
            { src: "/images/loader-optimized/loader-02.webp", size: "portrait" },
            { src: "/images/loader-optimized/loader-03.webp", size: "wide" }
        ]
    },
    {
        direction: "up",
        cards: [
            { src: "/images/loader-optimized/loader-04.webp", size: "portrait", tone: "cyan" },
            { src: "/images/loader-optimized/loader-05.webp", size: "square" },
            { src: "/images/loader-optimized/loader-06.webp", size: "portrait" },
            { src: "/images/loader-optimized/loader-07.webp", size: "square" },
            { src: "/images/loader-optimized/loader-08.webp", size: "wide" }
        ]
    }
];

export default function SkyneticIntroLoader({ onFinish,onHeroReveal }: SkyneticIntroLoaderProps) {
    const [imagesReady, setImagesReady] = useState(false);
    const [isLeaving, setIsLeaving] = useState(false);

    const imageSources = useMemo(() => {
        return Array.from(
            new Set(
                loaderColumns.flatMap((column) => {
                    return column.cards.map((card) => card.src);
                })
            )
        );
    }, []);

    useEffect(() => {
        let cancelled = false;
        let leaveTimer: number | undefined;
        let finishTimer: number | undefined;
        let heroRevealTimer: number | undefined;

        const previousBodyOverflow = document.body.style.overflow;
        const previousHtmlOverflow = document.documentElement.style.overflow;

        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        const startIntro = async () => {
            const startedAt = performance.now();

            await Promise.all(imageSources.map((src) => preloadImage(src)));

            const elapsed = performance.now() - startedAt;
            const remainingLoadingTime = Math.max(MIN_LOADING_TIME - elapsed, 0);

            await delay(remainingLoadingTime);

            if (cancelled) {
                return;
            }

            requestAnimationFrame(() => {
                setImagesReady(true);
            });
            heroRevealTimer = window.setTimeout(() => {
                onHeroReveal();
            }, HERO_REVEAL_DELAY);

            leaveTimer = window.setTimeout(() => {
                setIsLeaving(true);
            }, INTRO_ANIMATION_TIME);

            finishTimer = window.setTimeout(() => {
                document.body.style.overflow = previousBodyOverflow;
                document.documentElement.style.overflow = previousHtmlOverflow;
                onFinish();
            }, INTRO_ANIMATION_TIME + INTRO_EXIT_TIME);
        };

        startIntro();

        return () => {
            cancelled = true;

            if (heroRevealTimer) {
                window.clearTimeout(heroRevealTimer);
            }

            if (leaveTimer) {
                window.clearTimeout(leaveTimer);
            }

            if (finishTimer) {
                window.clearTimeout(finishTimer);
            }

            document.body.style.overflow = previousBodyOverflow;
            document.documentElement.style.overflow = previousHtmlOverflow;
        };
    }, [imageSources, onHeroReveal, onFinish]);

    return (
        <section
            className={[
                "sk-intro-stage",
                imagesReady ? "sk-intro-stage--ready" : "",
                isLeaving ? "sk-intro-stage--leaving" : ""
            ].join(" ")}
        >
            <p className="sk-intro-stage__loading">Loading...</p>

            <div className="sk-intro-stage__gallery" aria-hidden="true">
                {loaderColumns.map((column, columnIndex) => (
                    <div
                        className={`sk-intro-stage__column sk-intro-stage__column--${column.direction} sk-intro-stage__column--${columnIndex + 1}`}
                        key={columnIndex}
                    >
                        {column.cards.map((card, cardIndex) => (
                            <div
                                className={`sk-intro-stage__card sk-intro-stage__card--${card.size} sk-intro-stage__card--${card.tone ?? "normal"}`}
                                key={`${columnIndex}-${cardIndex}`}
                            >
                                <img
                                    src={card.src}
                                    alt=""
                                    draggable={false}
                                    loading="eager"
                                    decoding="sync"
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}