import { Placeholder } from "./Placeholder";

export default function Performance() {
  return (
    <Placeholder
      imageIndex={5}
      tiles={[
        { label: "Total return, ITD", value: "+18.2%", note: "since first close" },
        { label: "IRR, ITD", value: "16.8%", note: "net of all fees" },
        { label: "Distribution yield", value: "8.4%", note: "trailing 12 months" },
        { label: "Land appreciation", value: "+9.6%", note: "indexed valuation" },
      ]}
      body="The full performance breakdown lives here. Total return, IRR, distribution yield and land appreciation are tracked separately so you can see exactly where the return comes from. Numbers reconcile to your audited capital account statement each quarter."
      features={[
        "Inception-to-date and trailing 12-month return charts",
        "Component split, farming yield vs trading vs land appreciation",
        "Benchmarks, hurdle rate and Indonesian rice price index",
        "Net vs gross returns, fees and performance fees broken out",
      ]}
    />
  );
}
