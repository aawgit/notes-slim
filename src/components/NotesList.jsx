export default function NotesList({ notesInFolder, selectedNoteId, setSelectedNoteId, selectedFolderId, addNote }) {
    return (
      <div className="w-1/4 border-r border-neutral-700 p-2 overflow-y-auto">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-bold">Notes</h2>
          {selectedFolderId && (
            <button className="text-blue-400 hover:underline" onClick={() => addNote()}>
              + Add Note
            </button>
          )}
        </div>
  
        {notesInFolder.length === 0 && <div className="text-gray-500">No notes</div>}
  
        {notesInFolder.map((note) => (
          <div
            key={note.id}
            className={`p-2 rounded cursor-pointer hover:bg-neutral-700 ${
              selectedNoteId === note.id ? "bg-neutral-700" : ""
            }`}
            onClick={() => setSelectedNoteId(note.id)}
          >
            <div className="font-semibold truncate">{note.title || "Untitled"}</div>
            <div className="text-sm text-gray-400 truncate">{note.snippet}</div>
            <div className="text-xs text-gray-500">{note.date}</div>
          </div>
        ))}
      </div>
    );
  }
  