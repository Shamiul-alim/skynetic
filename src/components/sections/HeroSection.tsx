const brandName = "Skynetic";

export default function HeroSection() {
    return (
        <section className="sk-hero">
            <div className="sk-hero__content">
                <h1 className="sk-hero__brand" aria-label={brandName}>
                    <span className="sk-hero__brand-text-mask" aria-hidden="true">
                        <span className="sk-hero__brand-text">
                            {brandName}
                        </span>
                    </span>

                    <span className="sk-hero__brand-dot" aria-hidden="true" />
                    <span className="sk-hero__brand-box" aria-hidden="true" />
                </h1>

                <p className="sk-hero__subtitle">
                    Calling all designers, artists and agencies! We made Skynetic for you.
                </p>
            </div>

            <div className="sk-hero__scroll" aria-hidden="true">
                <div className="sk-hero__mouse">
                    <span />
                </div>

                <div className="sk-hero__arrow" />
            </div>
        </section>
    );
}