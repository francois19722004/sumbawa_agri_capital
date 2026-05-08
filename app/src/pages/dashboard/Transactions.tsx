import { Placeholder } from "./Placeholder";

export default function Transactions() {
  return (
    <Placeholder
      imageIndex={9}
      body="A flat ledger of everything that has hit your account: subscriptions, distributions, fee accruals, FX movements. Filterable by type, date range and tranche, exportable to CSV."
      features={[
        "Full ledger view with type, amount, date and counter-party",
        "Filters by type, period and tranche",
        "CSV and PDF export",
        "Reconciliation hash matching the audited capital account statement",
      ]}
    />
  );
}
