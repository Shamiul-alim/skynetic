"use client";

import { useEffect, useRef, useState } from "react";

type ShowcaseItem = {
    id: string;
    eyebrow: string;
    titleLines: string[];
    description: string;
    buttonText: string;
    buttonHref: string;
    imageOne: string;
    imageTwo: string;
    variant: "photography" | "videography";
};

const showcaseItems: ShowcaseItem[] = [
    {
        id: "photography",
        eyebrow: "Photography Booking",
        titleLines: ["Create a", "stunning", "portfolio."],
        description:
            "Book a professional photography session with Skynetic. We capture brand stories, product visuals, portraits, events, and creative campaigns with a strong visual identity.",
        buttonText: "Book Photography",
        buttonHref: "mailto:hello@skynetic.com?subject=Photography%20Booking",
        imageOne:
            "https://orkan.qodeinteractive.com/wp-content/uploads/2018/01/landing-stacked-img1.jpg",
        imageTwo:
            "https://orkan.qodeinteractive.com/wp-content/uploads/2018/02/landing-stacked-img2.jpg",
        variant: "photography"
    },
    {
        id: "videography",
        eyebrow: "Videography Booking",
        titleLines: ["Awesome", "video layouts."],
        description:
            "Book a cinematic videography service for brand campaigns, reels, product stories, events, promotional videos, and business growth content.",
        buttonText: "Book Videography",
        buttonHref: "mailto:hello@skynetic.com?subject=Videography%20Booking",
        imageOne:
            "https://orkan.qodeinteractive.com/wp-content/uploads/2018/02/landing-stacked-img3-2.jpg",
        imageTwo:
            "https://orkan.qodeinteractive.com/wp-content/uploads/2018/01/landing-stacked-img4.jpg",
        variant: "videography"
    }
];

function useReveal<T extends HTMLElement>() {
    const ref = useRef<T | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                }
            },
            {
                threshold: 0.32,
                rootMargin: "0px 0px -12% 0px"
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, []);

    return [ref, visible] as const;
}

function HighlightTitle({
    lines,
    visible
}: {
    lines: string[];
    visible: boolean;
}) {
    return (
        <h2 className="space-y-2 text-[52px] font-black leading-[0.92] tracking-[-0.06em] text-white sm:text-[66px] md:text-[78px] lg:text-[82px] xl:text-[92px]">
            {lines.map((line, index) => (
                <span key={line} className="block overflow-visible">
                    <span className="relative inline-block px-[0.05em]">
                        <span
                            className={[
                                "absolute inset-y-[0.08em] left-0 z-0 block w-full origin-left bg-[#37c3cf]",
                                "transition-transform duration-[760ms] ease-[cubic-bezier(0.76,0,0.24,1)]",
                                visible ? "scale-x-100" : "scale-x-0"
                            ].join(" ")}
                            style={{
                                transitionDelay: `${240 + index * 120}ms`
                            }}
                        />

                        <span
                            className={[
                                "relative z-10 inline-block transition-opacity duration-300",
                                visible ? "opacity-100" : "opacity-0"
                            ].join(" ")}
                            style={{
                                transitionDelay: `${500 + index * 120}ms`
                            }}
                        >
                            {line}
                        </span>
                    </span>
                </span>
            ))}
        </h2>
    );
}

function PlainTitle({
    lines,
    visible
}: {
    lines: string[];
    visible: boolean;
}) {
    return (
        <h2
            className={[
                "text-[52px] font-black leading-[0.92] tracking-[-0.06em] text-white",
                "transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                "sm:text-[66px] md:text-[78px] lg:text-[84px] xl:text-[92px]",
                visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            ].join(" ")}
        >
            {lines.map((line, index) => (
                <span key={line} className="block">
                    {line}
                    {index === lines.length - 1 && (
                        <span className="text-[#37c3cf]">.</span>
                    )}
                </span>
            ))}
        </h2>
    );
}

function AccentLine({ visible }: { visible: boolean }) {
    return (
        <span
            className={[
                "mt-6 block h-[7px] w-[76px] origin-left bg-[#37c3cf]",
                "transition-transform duration-[760ms] ease-[cubic-bezier(0.76,0,0.24,1)]",
                visible ? "scale-x-100" : "scale-x-0"
            ].join(" ")}
            style={{
                transitionDelay: "720ms"
            }}
        />
    );
}

function PhotographyVisual({
    item,
    visible
}: {
    item: ShowcaseItem;
    visible: boolean;
}) {
    return (
        <div className="relative h-[620px] w-full overflow-visible lg:h-screen lg:min-h-[760px]">
            <div
                className={[
                    "absolute -left-[38vw] -top-[26vw] h-[54vw] w-[54vw] min-h-[520px] min-w-[520px] rounded-full border-[8.8vw] border-[#37c3cf]",
                    "transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visible ? "scale-100 opacity-100" : "scale-75 opacity-0"
                ].join(" ")}
            />

            {/* Second image: behind / below first image */}
            <div
                className={[
                    "absolute left-[35%] top-[21%] z-10 h-[550px] w-[52%] max-w-[620px] overflow-hidden shadow-2xl",
                    "transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visible
                        ? "translate-x-0 translate-y-0 opacity-100"
                        : "translate-x-32 translate-y-10 opacity-0"
                ].join(" ")}
                style={{
                    transitionDelay: "320ms"
                }}
            >
                <img
                    src={item.imageTwo}
                    alt="Photography stacked project preview"
                    className="block h-full w-full object-cover object-left-top"
                    loading="eager"
                    decoding="async"
                />
            </div>

            {/* First image: front / top image */}
            <div
                className={[
                    "absolute left-[-18%] top-[18%] z-20 h-[620px] w-[92%] max-w-[900px] overflow-hidden shadow-2xl",
                    "transition-all duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visible
                        ? "translate-x-0 translate-y-0 opacity-100"
                        : "-translate-x-32 translate-y-8 opacity-0"
                ].join(" ")}
                style={{
                    transitionDelay: "160ms"
                }}
            >
                <img
                    src={item.imageOne}
                    alt="Photography portfolio layout"
                    className="block h-full w-full object-cover object-left-top"
                    loading="eager"
                    decoding="async"
                />
            </div>
        </div>
    );
}

function VideographyVisual({
    item,
    visible
}: {
    item: ShowcaseItem;
    visible: boolean;
}) {
    return (
        <div className="relative h-[620px] w-full overflow-visible lg:h-screen lg:min-h-[760px]">
            <div
                className={[
                    "absolute right-[-22%] top-0 h-full w-[48%] bg-[#37c3cf]",
                    "transition-all duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visible ? "translate-x-0 opacity-100" : "translate-x-40 opacity-0"
                ].join(" ")}
            />

            {/* Second image: behind / below first image */}
            <div
                className={[
                    "absolute left-[0%] top-[21%] z-10 h-[550px] w-[42%] max-w-[440px] overflow-hidden shadow-2xl",
                    "transition-all duration-[1250ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visible
                        ? "translate-x-0 translate-y-0 opacity-100"
                        : "-translate-x-28 translate-y-10 opacity-0"
                ].join(" ")}
                style={{
                    transitionDelay: "420ms"
                }}
            >
                <img
                    src={item.imageTwo}
                    alt="Videography stacked preview"
                    className="block h-full w-full object-cover object-left-top"
                    loading="lazy"
                    decoding="async"
                />
            </div>

            {/* First image: front / top image */}
            <div
                className={[
                    "absolute right-[2%] top-[18%] z-20 h-[620px] w-[84%] max-w-[940px] overflow-hidden shadow-2xl",
                    "transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visible
                        ? "translate-x-0 translate-y-0 opacity-100"
                        : "translate-x-36 translate-y-8 opacity-0"
                ].join(" ")}
                style={{
                    transitionDelay: "240ms"
                }}
            >
                <img
                    src={item.imageOne}
                    alt="Videography layout showcase"
                    className="block h-full w-full object-cover object-left-top"
                    loading="lazy"
                    decoding="async"
                />
            </div>
        </div>
    );
}

function ShowcaseCopy({
    item,
    visible,
    align
}: {
    item: ShowcaseItem;
    visible: boolean;
    align: "left" | "right";
}) {
    const isPhotography = item.variant === "photography";

    return (
        <div
            className={[
                "relative z-30 max-w-[520px]",
                align === "right" ? "lg:ml-auto" : "",
                "transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            ].join(" ")}
        >
            <p
                className={[
                    "mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/45",
                    "transition-opacity duration-700",
                    visible ? "opacity-100" : "opacity-0"
                ].join(" ")}
                style={{
                    transitionDelay: "200ms"
                }}
            >
                {item.eyebrow}
            </p>

            {isPhotography ? (
                <HighlightTitle lines={item.titleLines} visible={visible} />
            ) : (
                <PlainTitle lines={item.titleLines} visible={visible} />
            )}

            <AccentLine visible={visible} />

            <p
                className={[
                    "mt-8 max-w-[470px] text-[17px] leading-[1.65] tracking-[-0.035em] text-white/58",
                    "transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                ].join(" ")}
                style={{
                    transitionDelay: "860ms"
                }}
            >
                {item.description}
            </p>

            <a
                href={item.buttonHref}
                className={[
                    "mt-10 inline-flex h-[64px] min-w-[176px] items-center justify-center bg-[#37c3cf] px-10 text-[13px] font-black text-white",
                    "transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:text-[#202020]",
                    visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                ].join(" ")}
                style={{
                    transitionDelay: "1040ms"
                }}
            >
                {item.buttonText}
            </a>
        </div>
    );
}

function ShowcasePanel({ item }: { item: ShowcaseItem }) {
    const [sectionRef, visible] = useReveal<HTMLElement>();

    const isPhotography = item.variant === "photography";

    return (
        <section
            ref={sectionRef}
            id={item.id}
            className="relative min-h-screen overflow-hidden bg-[#202020] text-white"
        >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.025),transparent_36%)]" />

            {isPhotography ? (
                <div className="relative mx-auto grid min-h-screen w-full max-w-[1920px] grid-cols-1 items-center gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-0 lg:py-0">
                    <PhotographyVisual item={item} visible={visible} />

                    <div className="px-0 lg:pr-[7vw]">
                        <ShowcaseCopy item={item} visible={visible} align="right" />
                    </div>
                </div>
            ) : (
                <div className="relative mx-auto grid min-h-screen w-full max-w-[1920px] grid-cols-1 items-center gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-0 lg:py-0">
                    <div className="order-2 px-0 lg:order-1 lg:pl-[8vw]">
                        <ShowcaseCopy item={item} visible={visible} align="left" />
                    </div>

                    <div className="order-1 lg:order-2">
                        <VideographyVisual item={item} visible={visible} />
                    </div>
                </div>
            )}
        </section>
    );
}

export default function BookingShowcaseSection() {
    return (
        <>
            {showcaseItems.map((item) => (
                <ShowcasePanel key={item.id} item={item} />
            ))}
        </>
    );
}