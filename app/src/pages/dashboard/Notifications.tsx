import { Placeholder } from "./Placeholder";

export default function Notifications() {
  return (
    <Placeholder
      imageIndex={14}
      body="Alerts when something needs your attention: a new distribution, a published report, a tranche opening, or a document waiting for your signature. You decide what reaches you and how."
      features={[
        "Email and in-app notification preferences",
        "Quiet mode and digest options",
        "Per-event channel selection",
        "Mark all as read with one click",
      ]}
    />
  );
}
