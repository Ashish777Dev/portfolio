import { createContext, useState } from "react";
import data from "./../assets/data.json";

const portfolioContext = createContext();

// project details data
const projectData = data;

const portfolioContextProvider = ({ children }) => {
  //    project details Array
  const [projectDetails, setProjectDetails] = useState(projectData);

  return (
    <portfolioContext.Provider value={{ projectDetails, setProjectDetails }}>
      {children}
    </portfolioContext.Provider>
  );
};

export { portfolioContext, portfolioContextProvider };
