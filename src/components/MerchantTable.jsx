import { useMemo, useState } from "react";

function MerchantTable({
  merchants,
  selectedMerchantId,
  onSelectMerchant,
}) {
  const [search, setSearch] = useState("");

  const filteredMerchants = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return merchants;

    return merchants.filter((merchant) =>
      merchant.name.toLowerCase().includes(query)
    );
  }, [merchants, search]);

  const formatRevenue = (value) => {
    if (value == null) return "Not Available";

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="merchant-table-container">
      <div className="table-header">
        <h2>Merchants</h2>

        <input
          type="text"
          placeholder="Search merchants..."
          aria-label="Search merchants"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="merchant-search"
        />
      </div>

      <table className="merchant-table">
        <thead>
          <tr>
            <th scope="col">Merchant Name</th>
            <th scope="col">Monthly Revenue</th>
            <th scope="col">Risk Score</th>
            <th scope="col">Status</th>
            <th scope="col">Last Login</th>
          </tr>
        </thead>

        <tbody>
          {filteredMerchants.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty-state">
                No merchants found.
              </td>
            </tr>
          ) : (
            filteredMerchants.map((merchant) => (
              <tr
                key={merchant.id}
                tabIndex={0}
                role="button"
                aria-selected={merchant.id === selectedMerchantId}
                onClick={() => onSelectMerchant(merchant.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectMerchant(merchant.id);
                  }
                }}
                className={
                  merchant.id === selectedMerchantId
                    ? "selected"
                    : ""
                }
              >
                <td>{merchant.name}</td>

                <td>{formatRevenue(merchant.monthlyRevenue)}</td>

                <td>{merchant.assessment.riskScore}</td>

                <td>
                  <span
                    className={`status-badge ${merchant.assessment.status
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {merchant.assessment.status}
                  </span>
                </td>

                <td>
                  {merchant.daysSinceLogin != null
                    ? `${merchant.daysSinceLogin} days`
                    : "Not Available"}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MerchantTable;