import UnderDevelopmentPage from "./UnderDevelopmentPage";

function PurchasePage() {

  return (
    <UnderDevelopmentPage
      title="Purchase Management"
      version="1.1"
      features={[
        "Purchase Requisition",
        "Purchase Orders",
        "GRN Entry",
        "Vendor Bills",
        "Purchase Reports"
      ]}
    />
  );
}

export default PurchasePage;