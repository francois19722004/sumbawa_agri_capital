import { Placeholder } from "./Placeholder";

export default function OperationsSilo() {
  return (
    <Placeholder
      imageIndex={17}
      tiles={[
        { label: "Inventory", value: "1,840 t", note: "corn, mostly" },
        { label: "Avg cost", value: "5,050 IDR/kg" },
        { label: "Target sale", value: "7,000 IDR/kg", note: "high season" },
        { label: "Spread captured", value: "~ 38%", note: "rolling 12 months" },
      ]}
      body="The silo is an option on price. Buy corn at low season, store, release at high season. This page shows current inventory, average cost basis, and how the spread has been captured historically."
      features={[
        "Current inventory by crop with average cost basis",
        "Price spread capture chart vs the corn benchmark",
        "Storage capacity utilisation",
        "Trade log of every release with timing rationale",
      ]}
    />
  );
}
