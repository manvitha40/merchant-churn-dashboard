import { useMemo, useState } from "react";

import merchants from "./data/merchants";
import { assessMerchantRisk } from "./utils/riskScoring";

import SummaryCards from "./components/SummaryCards";
import MerchantTable from "./components/MerchantTable";
import MerchantDetails from "./components/MerchantDetails";
import RiskReasons from "./components/RiskReasons";
import Recommendations from "./components/Recommendations";

import "./styles/app.css";

function App() {
  const processedMerchants = useMemo(() => {
    return merchants.map((merchant) => ({
      ...merchant,
      assessment: assessMerchantRisk(merchant),
    }));
  }, []);

  const [selectedMerchantId, setSelectedMerchantId] = useState(
    processedMerchants[0]?.id
  );

  const selectedMerchant =
    processedMerchants.find(
      (merchant) => merchant.id === selectedMerchantId
    ) || processedMerchants[0];

  const summary = useMemo(() => {
    return {
      total: processedMerchants.length,

      healthy: processedMerchants.filter(
        (m) => m.assessment.status === "Healthy"
      ).length,

      monitor: processedMerchants.filter(
        (m) => m.assessment.status === "Monitor"
      ).length,

      atRisk: processedMerchants.filter(
        (m) => m.assessment.status === "At Risk"
      ).length,

      critical: processedMerchants.filter(
        (m) => m.assessment.status === "Critical"
      ).length,
    };
  }, [processedMerchants]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Merchant Churn Dashboard</h1>
        <p>
          Identify merchants at risk, understand why, and take the right action.
        </p>
      </header>

      <SummaryCards summary={summary} />

      <div className="dashboard-layout">
        <section className="table-panel">
          <MerchantTable
            merchants={processedMerchants}
            selectedMerchantId={selectedMerchantId}
            onSelectMerchant={setSelectedMerchantId}
          />
        </section>

        <aside className="details-panel">
          {selectedMerchant && (
            <>
              <MerchantDetails merchant={selectedMerchant} />

              <RiskReasons
                reasons={selectedMerchant.assessment.reasons}
                missingFields={selectedMerchant.assessment.missingFields}
              />

              <Recommendations
                recommendations={selectedMerchant.assessment.recommendations}
              />
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;