import UnderDevelopmentPage from "./UnderDevelopmentPage";

function WarehousePage() {

  return (
    <UnderDevelopmentPage
      title="Warehouse Management"
      version="1.1"
      features={[
        "Multi Warehouse Support",
        "Stock Transfer",
        "Stock Ledger",
        "Batch Tracking",
        "Stock Audit",
        "Inventory Reports"
      ]}
    />
  );
}

export default WarehousePage;