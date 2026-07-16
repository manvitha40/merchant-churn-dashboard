const RISK_THRESHOLDS = {
  HEALTHY: 25,
  MONITOR: 50,
  AT_RISK: 75,
};

const RULES = [
  {
    field: "previousRevenue",
    points: 30,
    check: (merchant) => {
      if (
        merchant.previousRevenue == null ||
        merchant.monthlyRevenue == null ||
        merchant.previousRevenue <= 0
      ) {
        return null;
      }

      const decline =
        ((merchant.previousRevenue - merchant.monthlyRevenue) /
          merchant.previousRevenue) *
        100;

      if (decline >= 30) {
        return {
          reason: `Revenue dropped by ${decline.toFixed(1)}% (+30)`,
          recommendation: "Schedule a business review.",
        };
      }

      return false;
    },
  },

  {
    field: "daysSinceLogin",
    points: 20,
    check: (merchant) => {
      if (merchant.daysSinceLogin == null) return null;

      if (merchant.daysSinceLogin > 14) {
        return {
          reason: `No login for ${merchant.daysSinceLogin} days (+20)`,
          recommendation: "Reach out to re-engage the merchant.",
        };
      }

      return false;
    },
  },

  {
    field: "featureAdoption",
    points: 20,
    check: (merchant) => {
      if (merchant.featureAdoption == null) return null;

      if (merchant.featureAdoption < 40) {
        return {
          reason: `Feature adoption is ${merchant.featureAdoption}% (+20)`,
          recommendation: "Offer product training.",
        };
      }

      return false;
    },
  },

  {
    field: "nps",
    points: 15,
    check: (merchant) => {
      if (merchant.nps == null) return null;

      if (merchant.nps < 30) {
        return {
          reason: `NPS is ${merchant.nps} (+15)`,
          recommendation: "Schedule a customer feedback session.",
        };
      }

      return false;
    },
  },

  {
    field: "supportTickets",
    points: 15,
    check: (merchant) => {
      if (merchant.supportTickets == null) return null;

      if (merchant.supportTickets > 5) {
        return {
          reason: `${merchant.supportTickets} support tickets this period (+15)`,
          recommendation: "Escalate to the support team.",
        };
      }

      return false;
    },
  },
];

function getStatus(score) {
  if (score <= RISK_THRESHOLDS.HEALTHY) return "Healthy";
  if (score <= RISK_THRESHOLDS.MONITOR) return "Monitor";
  if (score <= RISK_THRESHOLDS.AT_RISK) return "At Risk";
  return "Critical";
}

export function assessMerchantRisk(merchant) {
  let riskScore = 0;

  const reasons = [];
  const recommendations = [];
  const missingFields = [];

  for (const rule of RULES) {
    const result = rule.check(merchant);

    if (result === null) {
      missingFields.push(rule.field);
      continue;
    }

    if (result) {
      riskScore += rule.points;
      reasons.push(result.reason);

      if (!recommendations.includes(result.recommendation)) {
        recommendations.push(result.recommendation);
      }
    }
  }

  riskScore = Math.min(riskScore, 100);

  if (reasons.length === 0) {
    reasons.push("No active risk signals detected.");
  }

  if (recommendations.length === 0) {
    recommendations.push("No immediate action required.");
  }

  return {
    riskScore,
    status: getStatus(riskScore),
    reasons,
    recommendations,
    missingFields,
  };
}