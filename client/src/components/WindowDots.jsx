export const WindowDots = ({ title }) => {
  return (
    <div className="window-dots">
      <span className="dot-1"></span>
      <span className="dot-2"></span>
      <span className="dot-3"></span>
      {title && <em>{title}</em>}
    </div>
  );
};

export default WindowDots;
