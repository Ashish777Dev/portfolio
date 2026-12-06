const HeroSection = () => {
  return (
    <section className="hero" id="top">
      <div className="pattern-glow" aria-hidden="true"></div>
      <div className="pattern-dots" aria-hidden="true"></div>
      <div className="prompt">$ whoami</div>
      <h1>
        &gt; Hi, I&apos;m{" "}
        <span style={{ whiteSpace: "nowrap" }}>[ASHISH VASAVA]</span>.
        <br />
        <span className="green">I build things that work.</span>
      </h1>
      <p className="work-description">
        Junior web developer, open to work. I build full-stack apps with the
        MERN stack.
      </p>
      <div className="btns">
        <a className="btn " href="#projects">
          run projects
        </a>
        <a className="btn ghost" href="#contact">
          contact --me
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
