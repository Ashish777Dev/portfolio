import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { PortfolioContext } from "../context/PortfolioContext";
import "./ProjectDetail.css";
import WindowDots from "./WindowDots";

import Tag from "./Tag";
import InfoCell from "./InfoCell";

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
          <div id="image-holder">
            {project.screenshot ? (
              <img src="" alt={project.title} srcset="" />
            ) : (
              <h5 id="no-screenshot">[ screenshot ]</h5>
            )}
          </div>
        </div>
        <div className="info-details">
          {/* reusable component */}
          <InfoCell label={"Stack"}>
            {project.stack.map((s, i) => (
              <Tag label={s} key={i} />
            ))}
          </InfoCell>
          <InfoCell label={"role"}>
            <span>Your role</span>
          </InfoCell>
          <InfoCell label={"Stack"}>
            <span>year</span>
          </InfoCell>
        </div>
      </section>
      <section className="project-discuss">
        <InfoCell label={"> the_problem"}>
          <span>Describe what was broken or missing, and who it affected.</span>
        </InfoCell>
        <InfoCell label={"> the_solution"}>
          <span>Describe what you built and the main idea behind it.</span>
        </InfoCell>
        <div className="build-log">
          <ul>{/* render logs */}</ul>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetail;
