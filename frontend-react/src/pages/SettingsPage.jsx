import UnderDevelopmentPage from "./UnderDevelopmentPage";

function SettingsPage() {

  return (
    <UnderDevelopmentPage
      title="System Settings"
      version="1.1"
      features={[
        "Company Profile",
        "Financial Year Setup",
        "Email Settings",
        "Backup Settings",
        "ERP Preferences"
      ]}
    />
  );
}

export default SettingsPage;