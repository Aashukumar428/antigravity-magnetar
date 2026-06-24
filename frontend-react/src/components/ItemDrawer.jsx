import Item360Panel from "./Item360Panel";

function ItemDrawer({
  mode,
  item,
  onClose,
  onEdit,
  onSave
}) {
  if (mode === "view") {
    return <Item360Panel item={item} onClose={onClose} onEdit={onEdit} />;
  }

  if (mode === "create" || mode === "edit") {
    return (
      <aside className="item-360-panel">
        <div className="drawer-header">
           <span className="drawer-kicker">{mode === 'create' ? 'New Item' : 'Edit Item'}</span>
           <button type="button" className="drawer-close-btn" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="drawer-content" style={{padding: '24px'}}>
           <p>Form coming soon...</p>
        </div>
      </aside>
    );
  }

  return null;
}

export default ItemDrawer;
