function StatCard({ title, value, description, icon, color }) {
  return (
    <div className="stat-card">

      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

      <div className="stat-info">
        <p className="stat-title">{title}</p>
        <h2>{value}</h2>
        <p className="stat-description">{description}</p>
      </div>

    </div>
  );
}

export default StatCard;