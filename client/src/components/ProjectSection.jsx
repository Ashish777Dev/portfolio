import { useContext } from "react";
import Card from "./Card";
import { PortfolioContext } from "../context/PortfolioContext";

const ProjectSection = () => {
  const { projectDetails } = useContext(PortfolioContext);
  return (
    <section className="project-section">
      {projectDetails.map((detail) => (
        <Card
          key={detail.id}
          title={detail.title}
          id={detail.id}
          stack={detail.stack}
        />
      ))}
    </section>
  );
};

export default ProjectSection;
