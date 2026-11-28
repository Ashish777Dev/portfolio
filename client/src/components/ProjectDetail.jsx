import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { PortfolioContext } from "../context/PortfolioContext";
import "./ProjectDetail.css";
import WindowDots from "./WindowDots";

const ProjectDetail = () => {
  const { id } = useParams();
  const { projectDetails } = useContext(PortfolioContext);

  const project = projectDetails.find((project) => project.id === id);

  if (!project) {
    return (
      <main className="project-detail">
        <Link to="/">&lt; cd ..</Link>
        <p>Project not found!</p>
      </main>
    );
  }

  return (
    <main className="project-detail">
      <section className="name-and-description">
        <p id="project-id">{project.id}</p>
        <h1>{project.title}</h1>
        <p>
          One or two lines that explain what this project does and who it helps.
        </p>
        <div>
          <button id="demo-btn">Live demo</button>
          <button id="source-btn">Source code</button>
        </div>
      </section>
      <section className="preview">
        <div className="project-image">
          <WindowDots title={"preview.png"} />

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
