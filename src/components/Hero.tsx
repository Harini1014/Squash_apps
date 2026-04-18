import Image from "next/image";

export default function Hero() {
  return (
    <section className="nexora-hero interactive-fade-in">
      <div className="row align-items-center g-4 g-lg-5">
        <div className="col-12 col-lg-6">
          <div className="hero-image-wrap">
            <Image
              className="hero-main-image"
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1160&q=80"
              alt="Business meeting team discussion"
              fill
              sizes="(max-width: 991px) 100vw, 50vw"
              priority
              unoptimized
            />
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-reveal-word" data-text="Transforming">
                Transforming
              </span>
              <br />
              <span className="hero-reveal-word" data-text="Ideas">
                Ideas
              </span>
              <br />
              <span className="hero-reveal-word" data-text="into">
                into
              </span>{" "}
              <span className="hero-reveal-word" data-text="Digital">
                Digital
              </span>
              <br />
              <span className="hero-reveal-word" data-text="Excellence">
                Excellence
              </span>
            </h1>
            <p className="hero-description">
              Unlock your brand&apos;s true potential with tailored digital
              strategies that captivate, engage, and deliver tangible results.
            </p>
            <button type="button" className="nexora-about-btn interactive-lift">
              About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
