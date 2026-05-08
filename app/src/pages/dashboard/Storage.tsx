import { Placeholder } from "./Placeholder";

export default function Storage() {
  return (
    <Placeholder
      imageIndex={6}
      body="Storage throughput, fill rate, and timing of releases. Capacity utilisation tells you how much pricing power we currently hold."
      features={[
        "Capacity utilisation over time",
        "Fill rate per crop",
        "Release timing relative to local price index",
        "Loss and shrinkage tracking",
      ]}
    />
  );
}
