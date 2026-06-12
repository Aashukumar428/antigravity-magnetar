function ComingSoonModal({
  open,
  onClose,
  feature
}) {

  if(!open){
    return null;
  }

  return (
    <div className="modal-overlay">

      <div className="coming-soon-modal">

        <h2>
          🚧 Coming Soon
        </h2>

        <p>
          {feature}
          {" "}
          is currently under development.
        </p>

        <button
          onClick={onClose}
        >
          Got It
        </button>

      </div>

    </div>
  );
}

export default ComingSoonModal;