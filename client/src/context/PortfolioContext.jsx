import { createContext, useState } from "react";
import data from "../assets/data.json";

const PortfolioContext = createContext();

// project details data
const projectData = data;

const PortfolioContextProvider = ({ children }) => {
  //    project details Array
  const [projectDetails, setProjectDetails] = useState(projectData);

  return (
    <PortfolioContext.Provider value={{ projectDetails, setProjectDetails }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export { PortfolioContext, PortfolioContextProvider };
