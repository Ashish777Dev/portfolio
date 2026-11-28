import { Link } from "react-router-dom";
import WindowDots from "./WindowDots";

const Card = ({ title, id, stack }) => {
  return (
    <Link to={`/project/${id}`} className="card-link">
      <div className="card">
        {/* reusable component */}
        <WindowDots />
        <div className="card-info">
          <h5>{title}</h5>
          <div className="stack-tags">
            {stack.map((s) => (
              <span>{s}</span>
            ))}
          </div>
          <div className="link-section">
            <p> &gt; open live demo </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;
