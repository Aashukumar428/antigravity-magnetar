import { useState } from "react";
import mockNotes from "../data/mockNotes";

function PartyNotes({ party }) {
  const [notes, setNotes] = useState(mockNotes);
  const [newNote, setNewNote] = useState("");

  const partyNotes = notes.filter(
    (item) => item.partyId === party.party_id
  );

  const handleAddNote = () => {
    if (!newNote.trim()) return;

    const noteObj = {
      id: Date.now(),
      partyId: party.party_id,
      note: newNote,
      createdBy: "Raj Kumar",
      createdAt: new Date().toLocaleDateString(),
    };

    setNotes((prev) => [
      noteObj,
      ...prev,
    ]);

    setNewNote("");
  };

  return (
    <div className="party-notes">

      <div className="notes-create-card">

        <textarea
          className="note-textarea"
          placeholder="Write internal note..."
          value={newNote}
          onChange={(e) =>
            setNewNote(e.target.value)
          }
        />

        <button
          className="add-note-btn"
          onClick={handleAddNote}
        >
          + Add Note
        </button>

      </div>

      <div className="notes-list">

        {partyNotes.length === 0 && (
          <div className="empty-note-card">
            No notes available
          </div>
        )}

        {partyNotes.map((item) => (
          <div
            key={item.id}
            className="note-card"
          >
            <p>{item.note}</p>

            <div className="note-footer">
              <span>{item.createdAt}</span>

              <strong>
                {item.createdBy}
              </strong>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default PartyNotes;