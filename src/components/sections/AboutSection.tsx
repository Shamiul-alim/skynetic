import FacebookIcon from "../../../public/svg/facebook";
import InstagramIcon from "../../../public/svg/instragram";
import LinkedInIcon from "../../../public/svg/linkedin";
import LocalTime from "@/components/common/LocalTime";

const aboutImage =
    "https://cdn.prod.website-files.com/688fcc9d9b7f22f50183ee12/688fdc61e11564cdcf1a7da4_0e8cc08720488fdb3d170575d92a4475ec350b59.avif";

const services = [
    "Photography",
    "Videography",
    "IT Solutions",
    "Brand Growth",
    "Creative Strategy",
    "Digital Marketing"
];

export default function AboutSection() {
    return (
        <section
            id="about"
            className="relative min-h-screen overflow-hidden bg-[#8cb3bd] text-white"
        >
            <div className="absolute inset-0">
                <img
                    src={aboutImage}
                    alt="Skynetic creative agency visual"
                    className="h-full w-full scale-[1.03] object-cover object-center"
                    loading="eager"
                    decoding="async"
                />
            </div>

            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,35,44,0.24),rgba(12,35,44,0.02)_42%,rgba(12,35,44,0.22))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),rgba(0,0,0,0.12)_78%)]" />

            <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] items-center px-6 py-20 sm:px-10 lg:px-16">
                <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_360px]">
                    <div className="pt-16 lg:pl-[20%] lg:pt-0">
                        <p className="mb-8 max-w-[420px] text-[11px] font-medium uppercase tracking-[0.32em] text-white/75">
                            About Skynetic
                        </p>

                        <h2 className="max-w-[760px] text-[58px] font-medium leading-[0.96] tracking-[-0.065em] text-white sm:text-[76px] md:text-[92px] lg:text-[104px] xl:text-[118px]">
                            We Build Brands
                            <br />
                            for the Brave.
                        </h2>

                        <div className="mt-28 max-w-[330px] text-[15px] leading-[1.45] tracking-[-0.035em] text-white/90 sm:mt-28">
                            <p>
                                Skynetic is a creative agency turning ideas into powerful
                                visuals, digital products, and growth-focused brand experiences.
                            </p>

                            <p className="mt-4">
                                From photography and videography to IT solutions, marketing,
                                and company growth strategy, we help brands build presence,
                                perception, and performance.
                            </p>
                        </div>
                    </div>

                    <aside className="hidden justify-self-end lg:block">
                        <div className="space-y-7 text-[12px] font-medium uppercase tracking-[-0.03em] text-white">
                            <div>
                                <p className="text-white/95">Creative Fields</p>

                                <div className="mt-5 flex max-w-[260px] flex-wrap gap-2">
                                    {services.map((service) => (
                                        <span
                                            key={service}
                                            className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[11px] normal-case tracking-[-0.02em] text-white/90 backdrop-blur-md"
                                        >
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-2">
                                <LocalTime timeZone="Asia/Dhaka" />
                                <p className="mt-2 text-white/90">+880 1757-778981</p>
                            </div>

                            <div className="flex gap-3 pt-1">
                                <a
                                    href="#"
                                    aria-label="Facebook"
                                    className="grid size-8 place-items-center rounded-md bg-white/10 text-[12px] text-white backdrop-blur-md transition hover:bg-white/20"
                                >
                                    <FacebookIcon className="h-4 w-4 text-white" />
                                </a>

                                <a
                                    href="#"
                                    aria-label="Instagram"
                                    className="grid size-8 place-items-center rounded-md bg-white/10 text-[12px] text-white backdrop-blur-md transition hover:bg-white/20"
                                >
                                    <InstagramIcon className="h-6 w-6 text-white" />
                                </a>

                                <a
                                    href="#"
                                    aria-label="LinkedIn"
                                    className="grid size-8 place-items-center rounded-md bg-white/10 text-[12px] text-white backdrop-blur-md transition hover:bg-white/20"
                                >
                                    <LinkedInIcon className="h-4 w-4 text-white" />
                                </a>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#232322]/60 to-transparent" />
        </section>
    );
}