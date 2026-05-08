import { Placeholder } from "./Placeholder";

export default function Operations() {
  return (
    <Placeholder
      imageIndex={2}
      tiles={[
        { label: "Hectares", value: "700 HA", note: "500 owned, 200 rented" },
        { label: "Active crops", value: "Rice, corn", note: "kacang hijau next" },
        { label: "Silo inventory", value: "1,840 t", note: "corn held" },
        { label: "Workforce", value: "180+", note: "field operations team" },
      ]}
      body="A live look inside the platform. The Operations section breaks down where your capital is deployed: which parcels of land are active, which crops are in cycle, and how much grain sits in storage waiting for high season."
      features={[
        "Land tab with parcel map, owned vs rented, lease expiry",
        "Crops tab with rotation schedule and per-crop economics",
        "Silo tab with inventory, average cost basis and target sale price",
        "Field photos and on-the-ground updates from the operations team",
      ]}
    />
  );
}
