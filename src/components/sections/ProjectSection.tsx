"use client";

import { useEffect, useRef, useState } from "react";

type Project = {
    title: string;
    category: string;
    image: string;
    className: string;
    imagePriority?: boolean;
};

type OverlayPhase = "rest" | "enter" | "leave";

const projects: Project[] = [
    {
        title: "Brand Identity Showcase",
        category: "Brand Strategy / Design",
        image: "/images/loader-optimized/loader-01.webp",
        className: "lg:col-span-7 lg:row-span-2 h-[440px] sm:h-[520px] lg:h-[638px]",
        imagePriority: true
    },
    {
        title: "Photography Campaign",
        category: "Photography / Art Direction",
        image: "/images/loader-optimized/loader-04.webp",
        className: "lg:col-span-5 h-[260px] sm:h-[320px]"
    },
    {
        title: "Video Production",
        category: "Videography / Editing",
        image: "/images/loader-optimized/loader-08.webp",
        className: "lg:col-span-5 h-[260px] sm:h-[280px]"
    },
    {
        title: "Digital Growth System",
        category: "Marketing / Growth",
        image: "/images/loader-optimized/loader-12.webp",
        className: "lg:col-span-4 h-[300px]"
    },
    {
        title: "IT Solution Platform",
        category: "Web / Software",
        image: "/images/loader-optimized/loader-15.webp",
        className: "lg:col-span-4 h-[300px]"
    },
    {
        title: "Creative Social Launch",
        category: "Social Media / Campaign",
        image: "/images/loader-optimized/loader-18.webp",
        className: "lg:col-span-4 h-[300px]"
    },
    {
        title: "Agency Visual System",
        category: "Creative Direction",
        image: "/images/loader-optimized/loader-06.webp",
        className: "lg:col-span-6 h-[360px]"
    },
    {
        title: "Business Growth Campaign",
        category: "Strategy / Performance",
        image: "/images/loader-optimized/loader-10.webp",
        className: "lg:col-span-6 h-[360px]"
    }
];

function ProjectCard({ project }: { project: Project }) {
    const [phase, setPhase] = useState<OverlayPhase>("rest");
    const [hasTransition, setHasTransition] = useState(false);
    const [showTitle, setShowTitle] = useState(false);

    const titleTimer = useRef<number | null>(null);
    const leaveTimer = useRef<number | null>(null);
    const rafOne = useRef<number | null>(null);
    const rafTwo = useRef<number | null>(null);

    const clearMotion = () => {
        if (titleTimer.current) {
            window.clearTimeout(titleTimer.current);
            titleTimer.current = null;
        }

        if (leaveTimer.current) {
            window.clearTimeout(leaveTimer.current);
            leaveTimer.current = null;
        }

        if (rafOne.current) {
            window.cancelAnimationFrame(rafOne.current);
            rafOne.current = null;
        }

        if (rafTwo.current) {
            window.cancelAnimationFrame(rafTwo.current);
            rafTwo.current = null;
        }
    };

    const handleEnter = () => {
        clearMotion();

        setShowTitle(false);
        setHasTransition(false);
        setPhase("rest");

        rafOne.current = window.requestAnimationFrame(() => {
            rafTwo.current = window.requestAnimationFrame(() => {
                setHasTransition(true);
                setPhase("enter");

                titleTimer.current = window.setTimeout(() => {
                    setShowTitle(true);
                }, 360);
            });
        });
    };

    const handleLeave = () => {
        clearMotion();

        setShowTitle(false);
        setHasTransition(true);
        setPhase("leave");

        leaveTimer.current = window.setTimeout(() => {
            setHasTransition(false);
            setPhase("rest");
        }, 850);
    };

    useEffect(() => {
        return () => {
            clearMotion();
        };
    }, []);

    const overlayTransform =
        phase === "enter"
            ? "translate3d(0, 0, 0)"
            : phase === "leave"
            ? "translate3d(-101%, 0, 0)"
            : "translate3d(-101%, 0, 0)";

    return (
        <article
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            onFocus={handleEnter}
            onBlur={handleLeave}
            tabIndex={0}
            className={`group relative overflow-hidden bg-[#1f1f1f] outline-none ${project.className}`}
        >
            <img
                src={project.image}
                alt={project.title}
                loading={project.imagePriority ? "eager" : "lazy"}
                decoding="async"
                className={[
                    "h-full w-full object-cover",
                    "transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    phase === "enter" ? "scale-[1.045]" : "scale-100"
                ].join(" ")}
            />

            <div className="absolute inset-0 bg-black/10" />

            <span
                className={[
                    "absolute inset-0 z-20 block bg-[#202020]",
                    hasTransition
                        ? "transition-transform duration-[850ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
                        : ""
                ].join(" ")}
                style={{
                    transform: overlayTransform
                }}
            />

            <div
                className={[
                    "pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center text-center",
                    "transition-all duration-300 ease-out",
                    showTitle ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                ].join(" ")}
            >
                <h3 className="text-[15px] font-medium tracking-[-0.03em] text-white sm:text-[17px]">
                    {project.title}
                </h3>

                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
                    {project.category}
                </p>
            </div>
        </article>
    );
}

export default function ProjectSection() {
    return (
        <section
            id="projects"
            className="relative overflow-hidden bg-[#f4f4f1] px-28 py-32 text-[#181818]"
        >
            <div className="">
                <div className="mx-auto mb-14 max-w-[820px] text-center">

                    <h2 className="text-[38px] font-semibold leading-[0.95] tracking-[-0.065em] text-[#171717] sm:text-[62px] md:text-[78px] lg:text-[88px]">
                        Our Works
                    </h2>

                    <p className="mx-auto mt-5 max-w-[640px] text-[13px] leading-[1.55] tracking-[-0.02em] text-black/45 sm:text-[14px]">
                        A collection of creative direction, photography, videography,
                        IT solutions, branding, and growth-focused work crafted by Skynetic.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    {projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}