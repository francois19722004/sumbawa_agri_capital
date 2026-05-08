import { Placeholder } from "./Placeholder";

export default function OperationsCrops() {
  return (
    <Placeholder
      imageIndex={11}
      tiles={[
        { label: "Rice", value: "2 / year", note: "stable income backbone" },
        { label: "Corn", value: "1 / year", note: "rainy season" },
        { label: "Kacang hijau", value: "1 / year", note: "dry season" },
        { label: "Land utilisation", value: "~ 92%", note: "weighted by season" },
      ]}
      body="Three crops, one calendar. Rotation maximises hectare utilisation and softens single-commodity risk. Each crop has its own input cost profile, harvest timing, and off-take channel."
      features={[
        "Calendar view of planting, growing and harvest windows",
        "Per-crop yield, revenue and margin breakdown",
        "Input cost tracking (seed, fertiliser, labour)",
        "Off-take channels: direct sale, silo, or commodity trader",
      ]}
    />
  );
}
