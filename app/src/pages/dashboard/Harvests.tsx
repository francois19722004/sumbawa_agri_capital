import { Placeholder } from "./Placeholder";

export default function Harvests() {
  return (
    <Placeholder
      imageIndex={4}
      body="Cycle by cycle, hectare by hectare. The Harvests page shows yield per parcel, revenue per crop, and how each cycle compares to plan."
      features={[
        "Per-cycle yield in tons per hectare",
        "Revenue, cost and margin per crop",
        "Variance vs plan with explanations",
        "Photos and notes from the operations team",
      ]}
    />
  );
}
