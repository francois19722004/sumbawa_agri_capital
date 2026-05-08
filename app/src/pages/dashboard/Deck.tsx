import { Placeholder } from "./Placeholder";

export default function Deck() {
  return (
    <Placeholder
      imageIndex={8}
      body="The current investor deck, always the live version. Download as PDF, share with your team via a watermarked link, or browse the slides directly in the browser."
      features={[
        "Inline slide viewer",
        "Watermarked PDF download per session",
        "Shareable link with optional NDA gating",
        "Change log when the deck is updated",
      ]}
    />
  );
}
