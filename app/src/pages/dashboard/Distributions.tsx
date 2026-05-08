import { Placeholder } from "./Placeholder";

export default function Distributions() {
  return (
    <Placeholder
      imageIndex={7}
      tiles={[
        { label: "Distributed ITD", value: "EUR 36,920" },
        { label: "Distributed YTD", value: "EUR 14,820" },
        { label: "Next window", value: "Aug 2026", note: "post Q2 rice harvest" },
        { label: "Cadence", value: "Quarterly", note: "every 3 to 4 months" },
      ]}
      body="Every distribution since your first close, with the harvest cycle that paid for it. Each entry links through to the underlying farming P&L and silo trades for that quarter so you can see the cash trail end to end."
      features={[
        "Per-distribution breakdown by revenue stream",
        "Linked harvest report and silo trade log",
        "Withholding tax and FX conversion details",
        "Auto-export of all distributions for accounting (CSV, PDF)",
      ]}
    />
  );
}
