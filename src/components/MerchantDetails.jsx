function MerchantDetails({ merchant }) {
  const formatValue = (value, suffix = "") => {
    if (value === null || value === undefined) {
      return "Not Available";
    }

    return `${value}${suffix}`;
  };

  const formatCurrency = (value) => {
    if (value === null || value === undefined) {
      return "Not Available";
    }

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section className="merchant-details">
      <div className="details-header">
        <h2>{merchant.name}</h2>

        <span
          className={`status-badge ${merchant.assessment.status
            .toLowerCase()
            .replace(/\s+/g, "-")}`}
        >
          {merchant.assessment.status}
        </span>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <span className="label">Monthly Revenue</span>
          <span className="value">
            {formatCurrency(merchant.monthlyRevenue)}
          </span>
        </div>

        <div className="detail-item">
          <span className="label">Previous Revenue</span>
          <span className="value">
            {formatCurrency(merchant.previousRevenue)}
          </span>
        </div>

        <div className="detail-item">
          <span className="label">Days Since Last Login</span>
          <span className="value">
            {formatValue(merchant.daysSinceLogin, " days")}
          </span>
        </div>

        <div className="detail-item">
          <span className="label">Feature Adoption</span>
          <span className="value">
            {formatValue(merchant.featureAdoption, "%")}
          </span>
        </div>

        <div className="detail-item">
          <span className="label">Support Tickets</span>
          <span className="value">
            {formatValue(merchant.supportTickets)}
          </span>
        </div>

        <div className="detail-item">
          <span className="label">NPS</span>
          <span className="value">
            {formatValue(merchant.nps)}
          </span>
        </div>

        <div className="detail-item highlight">
          <span className="label">Risk Score</span>
          <span
  className="value"
  style={{
    color:
      merchant.assessment.status === "Critical"
        ? "#dc2626"
        : merchant.assessment.status === "At Risk"
        ? "#ea580c"
        : merchant.assessment.status === "Monitor"
        ? "#ca8a04"
        : "#16a34a",
  }}
>
  {merchant.assessment.riskScore} / 100
</span>
        </div>

        <div className="detail-item highlight">
          <span className="label">Status</span>
          <span className="value">
            {merchant.assessment.status}
          </span>
        </div>
      </div>
    </section>
  );
}

export default MerchantDetails;