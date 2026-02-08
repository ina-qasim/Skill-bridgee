function Statuscard({ icon, name, numb, variant }) {
  return (
    <div className="stat-card">
      <div className="stat-left">
        <div className={`stat-icon icon-${variant}`}>{icon}</div>
        <span className="stat-label">{name}</span>
      </div>
      <div className="stat-value">{numb}</div>
    </div>
  );
}

export default Statuscard;
