import { useState } from "react";

const sampleFolders = [
  { id: 1, name: "All iCloud", count: 1531 },
  { id: 2, name: "Notes", count: 63 },
  { id: 3, name: "Personal", count: 39 },
  { id: 4, name: "Work", count: 120 },
];

const sampleNotes = [
  { id: 1, title: "How to reset Vision Pro settings", snippet: "In this tutorial, we will show...", date: "Today" },
  { id: 2, title: "As the name suggests", snippet: "This includes res...", date: "Yesterday" },
  { id: 3, title: "How to delete apps", snippet: "In this tutorial, we will s...", date: "Yesterday" },
];

export default function NotesApp() {
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);

  return (
    <div className="flex h-screen bg-neutral-900 text-white">
      {/* Desktop Layout */}
      <div className="hidden md:flex w-full">
        {/* Sidebar: Folders */}
        <div className="flex flex-col w-1/5 border-r border-neutral-700 p-2 overflow-y-auto">
          <h2 className="text-lg font-bold mb-2">Folders</h2>
          {sampleFolders.map((folder) => (
            <div
              key={folder.id}
              className={`p-2 rounded cursor-pointer hover:bg-neutral-700 ${
                selectedFolder?.id === folder.id ? "bg-neutral-700" : ""
              }`}
              onClick={() => setSelectedFolder(folder)}
            >
              {folder.name} <span className="text-gray-400">({folder.count})</span>
            </div>
          ))}
          <button className="mt-4 text-blue-400 hover:underline">+ New Folder</button>
        </div>

        {/* Notes List */}
        <div className="w-1/4 border-r border-neutral-700 p-2 overflow-y-auto">
          <h2 className="text-lg font-bold mb-2">Notes</h2>
          {sampleNotes.map((note) => (
            <div
              key={note.id}
              className={`p-2 rounded cursor-pointer hover:bg-neutral-700 ${
                selectedNote?.id === note.id ? "bg-neutral-700" : ""
              }`}
              onClick={() => setSelectedNote(note)}
            >
              <div className="font-semibold truncate">{note.title}</div>
              <div className="text-sm text-gray-400 truncate">{note.snippet}</div>
              <div className="text-xs text-gray-500">{note.date}</div>
            </div>
          ))}
        </div>

        {/* Note Content */}
        <div className="flex-1 p-4 overflow-y-auto">
          {selectedNote ? (
            <>
              <h1 className="text-2xl font-bold mb-2">{selectedNote.title}</h1>
              <p className="text-gray-300">{selectedNote.snippet}</p>
            </>
          ) : (
            <div className="text-gray-500">Select a note to view</div>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden w-full p-4">
        {!selectedFolder ? (
          <>
            <h2 className="text-lg font-bold mb-2">Folders</h2>
            {sampleFolders.map((folder) => (
              <div
                key={folder.id}
                className="p-2 rounded cursor-pointer hover:bg-neutral-700"
                onClick={() => setSelectedFolder(folder)}
              >
                {folder.name} ({folder.count})
              </div>
            ))}
            <div className="text-xs text-gray-400 mt-2">📁 Viewing: Folders</div>
          </>
        ) : !selectedNote ? (
          <>
            <button
              className="text-blue-400 mb-2"
              onClick={() => setSelectedFolder(null)}
            >
              ← Back to Folders
            </button>
            <h2 className="text-lg font-bold mb-2">Notes</h2>
            {sampleNotes.map((note) => (
              <div
                key={note.id}
                className="p-2 rounded cursor-pointer hover:bg-neutral-700"
                onClick={() => setSelectedNote(note)}
              >
                <div className="font-semibold truncate">{note.title}</div>
                <div className="text-sm text-gray-400 truncate">{note.snippet}</div>
              </div>
            ))}
            <div className="text-xs text-gray-400 mt-2">📝 Viewing: Notes</div>
          </>
        ) : (
          <>
            <button
              className="text-blue-400 mb-2"
              onClick={() => setSelectedNote(null)}
            >
              ← Back to Notes
            </button>
            <h1 className="text-2xl font-bold mb-2">{selectedNote.title}</h1>
            <p className="text-gray-300">{selectedNote.snippet}</p>
            <div className="text-xs text-gray-400 mt-2">📄 Viewing: Note</div>
          </>
        )}
      </div>
    </div>
  );
}
