const brandLetters = ["S", "k", "y", "n", "e", "t", "i", "c"];

export default function HeroSection() {
    return (
        <section className="sk-hero">
            <div className="sk-hero__content">
                <h1 className="sk-hero__brand" aria-label="Skynetic">
                    <span className="sk-hero__word" aria-hidden="true">
                        {brandLetters.map((letter, index) => (
                            <span key={`${letter}-${index}`}>{letter}</span>
                        ))}
                    </span>

                    <span className="sk-hero__dot" aria-hidden="true" />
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