export default function NoteEditor({ note, updateNoteField, deleteNote }) {
    if (!note) return <div className="text-gray-500">Select a note to view</div>;
  
    return (
      <div className="flex-1 p-4 overflow-y-auto">
        <input
          className="w-full bg-transparent text-2xl font-bold mb-2 outline-none"
          value={note.title}
          onChange={(e) => updateNoteField(note.id, "title", e.target.value)}
          placeholder="Title"
        />
        <textarea
          className="w-full h-[80vh] bg-transparent text-gray-300 outline-none resize-none"
          value={note.snippet}
          onChange={(e) => updateNoteField(note.id, "snippet", e.target.value)}
        />
        <div className="mt-2 flex items-center gap-4">
          <button
            className="text-red-400 hover:underline"
            onClick={() => {
              if (confirm("Delete this note?")) deleteNote(note.id);
            }}
          >
            Delete Note
          </button>
          <div className="text-xs text-gray-400">Last edited: {note.date}</div>
        </div>
      </div>
    );
  }
  