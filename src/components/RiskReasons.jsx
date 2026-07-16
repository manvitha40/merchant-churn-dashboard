function formatFieldName(field) {
  const labels = {
    previousRevenue: "Previous Revenue",
    monthlyRevenue: "Monthly Revenue",
    daysSinceLogin: "Days Since Last Login",
    featureAdoption: "Feature Adoption",
    supportTickets: "Support Tickets",
    nps: "NPS",
  };

  return labels[field] || field;
}

function RiskReasons({ reasons = [], missingFields = [] }) {
  return (
    <section className="info-card">
      <h3>Risk Reasons</h3>

      {reasons.length > 0 ? (
        <ul className="info-list">
          {reasons.map((reason, index) => (
            <li key={index}>{reason}</li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">
          No active risk signals detected.
        </p>
      )}

      {missingFields.length > 0 && (
        <div className="missing-data">
          <h4>Missing Data</h4>

          <ul className="info-list">
            {missingFields.map((field) => (
              <li key={field}>{formatFieldName(field)}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default RiskReasons;