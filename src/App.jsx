import { useEffect, useMemo, useState } from "react";
import FolderList from "./components/FolderList";
import NotesList from "./components/NotesList";
import NoteEditor from "./components/NoteEditor";

const STORAGE_KEY = "notes-app-data";
const DEFAULT_FOLDER = { id: 1, name: "Default" };

function readStoredData() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (!s) return null;
    return JSON.parse(s);
  } catch {
    return null;
  }
}

export default function NotesApp() {
  const stored = readStoredData();
  const [folders, setFolders] = useState(stored?.folders?.length ? stored.folders : [DEFAULT_FOLDER]);
  const [notes, setNotes] = useState(stored?.notes || []);
  const [selectedFolderId, setSelectedFolderId] = useState(stored?.folders?.[0]?.id ?? DEFAULT_FOLDER.id);
  const [selectedNoteId, setSelectedNoteId] = useState(null);

  // "folders" | "notes" | "note"
  const [mobileView, setMobileView] = useState("folders");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ folders, notes }));
  }, [folders, notes]);

  const notesInFolder = useMemo(() => notes.filter((n) => n.folderId === selectedFolderId), [notes, selectedFolderId]);
  const selectedNote = useMemo(() => notes.find((n) => n.id === selectedNoteId) || null, [notes, selectedNoteId]);

  // CRUD
  const addFolder = (name = "New Folder") => {
    const f = { id: Date.now(), name };
    setFolders((prev) => [...prev, f]);
    setSelectedFolderId(f.id);
    setSelectedNoteId(null);
    setMobileView("notes");
  };

  const addNote = (folderId = selectedFolderId) => {
    if (!folderId) return;
    const newNote = { id: Date.now(), folderId, title: "New Note", snippet: "", date: new Date().toLocaleString() };
    setNotes((prev) => [newNote, ...prev]);
    setSelectedNoteId(newNote.id);
    setMobileView("note");
  };

  const updateNoteField = (id, field, value) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, [field]: value, date: new Date().toLocaleString() } : n
      )
    );
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (selectedNoteId === id) {
      setSelectedNoteId(null);
      setMobileView("notes");
    }
  };

  return (
    <div className="flex h-screen bg-neutral-900 text-white">
      {/* Desktop layout */}
      <div className="hidden md:flex w-full">
        <FolderList
          folders={folders}
          notes={notes}
          selectedFolderId={selectedFolderId}
          setSelectedFolderId={(id) => {
            setSelectedFolderId(id);
            setSelectedNoteId(null);
          }}
          setSelectedNoteId={setSelectedNoteId}
          addFolder={addFolder}
        />
        <NotesList
          notesInFolder={notesInFolder}
          selectedNoteId={selectedNoteId}
          setSelectedNoteId={setSelectedNoteId}
          selectedFolderId={selectedFolderId}
          addNote={addNote}
        />
        <NoteEditor
          note={selectedNote}
          updateNoteField={updateNoteField}
          deleteNote={deleteNote}
        />
      </div>

      {/* Mobile layout */}
      <div className="flex md:hidden w-full">
        {mobileView === "folders" && (
          <div className="w-full p-2">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold">Folders</h2>
              <button className="text-blue-400 hover:underline" onClick={() => addFolder()}>
                + Folder
              </button>
            </div>
            {folders.map((folder) => (
              <div
                key={folder.id}
                className="p-2 rounded cursor-pointer hover:bg-neutral-700 flex justify-between items-center"
                onClick={() => {
                  setSelectedFolderId(folder.id);
                  setMobileView("notes");
                }}
              >
                <div>
                  <div className="font-medium">{folder.name}</div>
                  <div className="text-xs text-gray-400">
                    {notes.filter((n) => n.folderId === folder.id).length} notes
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {mobileView === "notes" && (
          <div className="w-full p-2">
            <div className="flex justify-between items-center mb-2">
              <button className="text-gray-400" onClick={() => setMobileView("folders")}>
                ← Back
              </button>
              <h2 className="text-lg font-bold">Notes</h2>
              <button className="text-blue-400 hover:underline" onClick={() => addNote()}>
                + Note
              </button>
            </div>
            {notesInFolder.map((note) => (
              <div
                key={note.id}
                className="p-2 rounded cursor-pointer hover:bg-neutral-700"
                onClick={() => {
                  setSelectedNoteId(note.id);
                  setMobileView("note");
                }}
              >
                <div className="font-semibold truncate">{note.title || "Untitled"}</div>
                <div className="text-sm text-gray-400 truncate">{note.snippet}</div>
              </div>
            ))}
          </div>
        )}

        {mobileView === "note" && (
          <div className="w-full p-2">
            <div className="flex justify-between items-center mb-2">
              <button className="text-gray-400" onClick={() => setMobileView("notes")}>
                ← Back
              </button>
              <h2 className="text-lg font-bold">Note</h2>
              <div />
            </div>
            <NoteEditor
              note={selectedNote}
              updateNoteField={updateNoteField}
              deleteNote={deleteNote}
            />
          </div>
        )}
      </div>
    </div>
  );
}
