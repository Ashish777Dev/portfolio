import React from "react";

const ProjectDetail = () => {
  return (
    <main className="project-detail">
      <section className="name-and-description">
        <p id="project-id">[ Project 01 ]</p>
        <h1>Project one_</h1>
        <p>
          One or two lines that explain what this project does and who it helps.
        </p>
      </section>
      <section className="preview">
        <div>
          <img src="" alt="project-perview-image" srcset="" />
        </div>
        <span className="stack"></span>
        <span className="role"></span>
        <span className="year"></span>
      </section>
      <section className="project-discuss">
        <div>
          <h6>the_problem</h6>
          <p>Describe what was broken or missing, and who it affected</p>
        </div>
        <div>
          <h6>the_solution</h6>
          <p>Describe what you built and the main idea behind it.</p>
        </div>
        <div className="build-log">
          <ul>{/* render logs */}</ul>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetail;
