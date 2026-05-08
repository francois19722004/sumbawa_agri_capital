import { Placeholder } from "./Placeholder";

export default function Holdings() {
  return (
    <Placeholder
      imageIndex={3}
      tiles={[
        { label: "Units held", value: "1,200", note: "at EUR 200 par" },
        { label: "Average cost", value: "EUR 200", note: "vs current NAV per unit" },
        { label: "Current NAV / unit", value: "EUR 207.0", note: "+3.5% on cost" },
        { label: "Allocation", value: "100% farmland", note: "single-strategy fund" },
      ]}
      body="Your holdings, broken down by subscription tranche and class. We show units, cost basis, NAV per unit, and how much of the fund you represent. When the fund opens new tranches you can subscribe directly from this page."
      features={[
        "Per-subscription breakdown with cost basis and FX rate at close",
        "NAV per unit history with quarterly marks",
        "Subscribe to new tranches when open",
        "Request a redemption window",
      ]}
    />
  );
}
