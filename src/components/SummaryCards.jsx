const cards = [
  {
    key: "total",
    label: "Total Merchants",
  },
  {
    key: "healthy",
    label: "Healthy",
  },
  {
    key: "monitor",
    label: "Monitor",
  },
  {
    key: "atRisk",
    label: "At Risk",
  },
  {
    key: "critical",
    label: "Critical",
  },
];

function SummaryCards({ summary }) {
  return (
    <section className="summary-cards">
      {cards.map((card) => (
        <div
          key={card.key}
          className={`summary-card ${card.key}`}
        >
          <h3>{card.label}</h3>

          <p className="summary-value">
            {summary[card.key]}
          </p>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;