import { useEffect, useState } from 'react';
import { siteContent } from '../data/siteContent.js';

const researchImages = [
  {
    src: '/research-images/fig1.jpg',
    alt: 'Molecular geometry coordinates for an ion-molecule collision',
    title: 'Molecular Coordinates',
    description: 'Mapping the geometry that governs ion-molecule interactions.',
  },
  {
    src: '/research-images/fig2.jpg',
    alt: 'Neural network diagram mapping molecular coordinates to a potential energy',
    title: 'Machine-Learned Potentials',
    description: 'Translating molecular configurations into high-dimensional energy landscapes.',
  },
  {
    src: '/research-images/fig5.jpg',
    alt: 'Trajectory following a roaming saddle pathway across an energy landscape',
    title: 'Roaming Dynamics',
    description: 'Following reactive trajectories through unexpected regions of phase space.',
  },
  {
    src: '/research-images/Fig6.jpg',
    alt: 'Reaction trajectories over a contour map of the potential energy surface',
    title: 'Reaction Pathways',
    description: 'Revealing how trajectories navigate saddles, valleys, and competing products.',
  },
  {
    src: '/research-images/Fig7.jpg',
    alt: 'Molecular structures and polar plots showing isomerization dynamics',
    title: 'Ultrafast Isomerization',
    description: 'Connecting molecular structure, energetics, and time-resolved motion.',
  },
  {
    src: '/research-images/Fig8.jpg',
    alt: 'Multi-step nucleophilic aromatic substitution roaming mechanism',
    title: 'Complex Mechanisms',
    description: 'Visualizing multi-step pathways that challenge conventional reaction pictures.',
  },
  {
    src: '/research-images/Fig9.jpg',
    alt: 'Three-dimensional potential energy surface with transition-state and roaming paths',
    title: 'Energy Landscapes',
    description: 'Comparing conventional transition-state routes with roaming pathways.',
  },
  {
    src: '/research-images/JCPgabs.png',
    alt: 'Molecular trajectories approaching and scattering from a gold surface',
    title: 'Gas-Surface Collisions',
    description: 'Exploring energy transfer and molecular motion at material interfaces.',
  },
];

export default function Research() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % researchImages.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  const showSlide = (index) => {
    setActiveSlide((index + researchImages.length) % researchImages.length);
  };

  return (
    <section id="research" className="section light">
      <p className="eyebrow">Research</p>
      <h2>What We Study</h2>
      <div className="researchIntro">
        <div className="textBlock">
          {siteContent.researchIntro.map((p) => <p key={p}>{p}</p>)}
        </div>

        <div
          className="researchSlideshow"
          role="region"
          aria-roledescription="carousel"
          aria-label="Research highlights"
          tabIndex="0"
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') showSlide(activeSlide - 1);
            if (event.key === 'ArrowRight') showSlide(activeSlide + 1);
          }}
        >
          <div className="slideViewport">
            {researchImages.map((image, index) => (
              <figure
                className={`researchSlide${index === activeSlide ? ' active' : ''}`}
                key={image.src}
                aria-hidden={index !== activeSlide}
              >
                <img src={image.src} alt={image.alt} />
                <figcaption>
                  <span>{String(index + 1).padStart(2, '0')} / {String(researchImages.length).padStart(2, '0')}</span>
                  <strong>{image.title}</strong>
                  <p>{image.description}</p>
                </figcaption>
              </figure>
            ))}
            <button
              className="slideArrow previous"
              type="button"
              aria-label="Show previous research image"
              onClick={() => showSlide(activeSlide - 1)}
            >
              &#8592;
            </button>
            <button
              className="slideArrow next"
              type="button"
              aria-label="Show next research image"
              onClick={() => showSlide(activeSlide + 1)}
            >
              &#8594;
            </button>
          </div>
          <div className="slideDots" aria-label="Choose a research image">
            {researchImages.map((image, index) => (
              <button
                className={index === activeSlide ? 'active' : ''}
                type="button"
                key={image.src}
                aria-label={`Show slide ${index + 1}: ${image.title}`}
                aria-current={index === activeSlide ? 'true' : undefined}
                onClick={() => showSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="cards">
        {siteContent.researchAreas.map((area) => (
          <article className="card" key={area.title}>
            <h3>{area.title}</h3>
            <ul>{area.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
