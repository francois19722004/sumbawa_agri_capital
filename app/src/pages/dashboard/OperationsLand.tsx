import { Placeholder } from "./Placeholder";

export default function OperationsLand() {
  return (
    <Placeholder
      imageIndex={1}
      tiles={[
        { label: "Total hectares", value: "700 HA" },
        { label: "Owned", value: "500 HA", note: "long-term asset" },
        { label: "Rented", value: "200 HA", note: "scaling capacity" },
        { label: "Lease expiry", value: "2029", note: "weighted average" },
      ]}
      body="Every parcel under management, with cadastral reference, hectarage, ownership status, and current crop. Owned land is the asset base. Rented land is the scaling lever."
      features={[
        "Interactive parcel map of NTB province",
        "Per-parcel ownership, lease and expiry",
        "Soil type and yield history per parcel",
        "Documents linked to each parcel (deed, survey, lease)",
      ]}
    />
  );
}
