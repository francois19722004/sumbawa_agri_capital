import { Placeholder } from "./Placeholder";

export default function Statements() {
  return (
    <Placeholder
      imageIndex={12}
      body="Capital account statements and tax-ready forms. Generated monthly, signed by the administrator, downloadable in your accountant's preferred format."
      features={[
        "Monthly capital account statements",
        "Year-end tax pack with country-specific forms",
        "Download in PDF or XLSX",
        "Direct delivery to your accountant by email or SFTP",
      ]}
    />
  );
}
