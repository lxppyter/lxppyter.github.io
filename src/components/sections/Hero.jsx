import CutText from "../ui/CutText";

const Hero = () => (
  <section id="top" className="hero" data-hero>
    <div className="hero-glow" aria-hidden="true" />

    <div className="hero-center">
      <h1 className="hero-title">
        <span className="hero-line" data-drift="12">
          <CutText>SYSTEMS</CutText>
        </span>{' '}
        <span className="hero-line is-outline" data-drift="-12">
          <CutText>ENGINEER</CutText>
        </span>
      </h1>
      <p className="hero-intro">
        Stripping away abstraction layers to command core execution mechanics
        and forge absolute systemic order.
      </p>
    </div>

    {/* What lies beneath. A lens opens onto it (heroLens in motion.js). */}
    <div className="hero-lens" aria-hidden="true" data-lens>
      <div className="hero-secret" data-secret>
        <div className="hero-center">
          <p className="hero-title">
            <span className="hero-line" data-drift="12">
              <CutText>JUST THE</CutText>
            </span>
            <span className="hero-line is-outline" data-drift="-12">
              <CutText>SOURCE.</CutText>
            </span>
          </p>
          <p className="hero-intro">
            Borrowed intelligence breeds fragile command and inevitable
            collapse.
          </p>
        </div>
      </div>
    </div>

    <div className="hero-foot">
      <p>LOC: PRIMARY_SPEC</p>
      <a href="#about">Scroll</a>
    </div>
  </section>
);

export default Hero;
