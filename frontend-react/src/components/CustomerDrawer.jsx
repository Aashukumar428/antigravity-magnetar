import Customer360Panel from "./Customer360Panel";
import PartyForm from "./PartyForm";

function CustomerDrawer({
  mode,
  party,
  onClose,
  onSave,
  onEdit,
}) {
  if (mode === "view") {
    return (
      <Customer360Panel
        party={party}
        onClose={onClose}
        onEdit={onEdit}
      />
    );
  }

  if (mode === "create") {
    return (
      <PartyForm
        mode="create"
        onClose={onClose}
        onSave={onSave}
      />
    );
  }

  if (mode === "edit") {
    return (
      <PartyForm
        mode="edit"
        party={party}
        onClose={onClose}
        onSave={onSave}
        onEdit={onEdit}
      />
    );
  }

  return null;
}

export default CustomerDrawer;