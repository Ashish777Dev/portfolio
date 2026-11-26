import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import ProjectDetail from "./ProjectDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/project/:id" element={<ProjectDetail />} />
    </Routes>
  );
}

export default App;
