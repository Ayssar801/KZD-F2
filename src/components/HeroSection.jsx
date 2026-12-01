import { useEffect, useState } from 'react';

const carouselImages = [
  {
    src: '/img-2-17-11.avif',
    alt: 'A colorful bouquet of daisies and seasonal flowers',
    label: 'Indoor Plants',
    description: 'Greenery for home and life',
  },
  {
    src: '/img-3-17-11.webp',
    alt: 'A soft pink bouquet wrapped for gifting',
    label: 'Fresh Flowers',
    description: 'Arranged with care',
  },
];

function HeroSection() {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const currentImage = carouselImages[carouselIndex];

  useEffect(() => {
    if (carouselPaused) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setCarouselIndex(index => (index + 1) % carouselImages.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const showPreviousImage = () => {
    setCarouselIndex(index => (index - 1 + carouselImages.length) % carouselImages.length);
  };
  const showNextImage = () => {
    setCarouselIndex(index => (index + 1) % carouselImages.length);
  };

  return (
    <section className="hero page-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Fresh Flowers, Thoughtfully Arranged</h1>
        <p className="hero-description">
          Seasonal blooms crafted for everyday moments and meaningful occasions.
          Sourced responsibly and arranged with care.
        </p>
        <a className="shop-button" href="#categories">Shop Flowers</a>
      </div>

      <div
        className="hero-carousel"
        aria-label="Featured flowers"
        aria-roledescription="carousel"
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        onFocus={() => setCarouselPaused(true)}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setCarouselPaused(false);
          }
        }}
      >
        <div className="carousel-track" aria-live="polite">
          <figure className="carousel-image">
            <img src={currentImage.src} alt={currentImage.alt} />
            <div className="carousel-caption">
              <figcaption>{currentImage.label}</figcaption>
              <p>{currentImage.description}</p>
            </div>
          </figure>
        </div>
        <button
          className="carousel-control previous"
          type="button"
          aria-label="Previous flowers"
          onClick={showPreviousImage}
        >
          &#8249;
        </button>
        <button
          className="carousel-control next"
          type="button"
          aria-label="Next flowers"
          onClick={showNextImage}
        >
          &#8250;
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
