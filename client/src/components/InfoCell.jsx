export const InfoCell = ({ label, children }) => {
  return (
    <div className="info-cell">
      <small>{label}</small>
      <div>{children}</div>
    </div>
  );
};

export default InfoCell;
