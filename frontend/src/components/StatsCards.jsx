export default function StatsCards({ stats }) {
  const cards = [
    { label: "Total Tasks", value: stats.total, className: "total" },
    { label: "Pending", value: stats.pending, className: "pending" },
    { label: "In Progress", value: stats.inProgress, className: "progress" },
    { label: "Completed", value: stats.completed, className: "completed" },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div key={card.label} className={`stat-card ${card.className}`}>
          <p className="stat-label">{card.label}</p>
          <p className="stat-value">{card.value}</p>
        </div>
      ))}
    </div>
  );
}