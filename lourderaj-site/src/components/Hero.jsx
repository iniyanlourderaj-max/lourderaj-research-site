import { siteContent } from '../data/siteContent.js';

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="heroContent">
        <p className="eyebrow">Theoretical & Computational Chemistry</p>
        <h1>{siteContent.groupName}</h1>
        <h2>{siteContent.heroTitle}</h2>
        <p>{siteContent.heroSubtitle}</p>
        <div className="heroTags" aria-label="Research methods">
          <span>Reaction Dynamics</span>
          <span>Potential Energy Surfaces</span>
          <span>Machine Learning</span>
        </div>
      </div>
      <div className="heroMolecule" aria-hidden="true">
        <span className="atom atomOne">C</span>
        <span className="atom atomTwo">H</span>
        <span className="atom atomThree">N</span>
        <span className="atom atomFour">O</span>
        <i className="bond bondOne" />
        <i className="bond bondTwo" />
        <i className="bond bondThree" />
      </div>
    </section>
  );
}
