export default function FolderList({ folders, notes, selectedFolderId, setSelectedFolderId, setSelectedNoteId, addFolder }) {
    return (
      <div className="flex flex-col w-1/5 border-r border-neutral-700 p-2 overflow-y-auto">
        <h2 className="text-lg font-bold mb-2">Folders</h2>
        {folders.map((folder) => (
          <div
            key={folder.id}
            className={`p-2 rounded cursor-pointer hover:bg-neutral-700 flex justify-between items-center ${
              selectedFolderId === folder.id ? "bg-neutral-700" : ""
            }`}
            onClick={() => {
              setSelectedFolderId(folder.id);
              setSelectedNoteId(null);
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
        <div className="mt-4">
          <button
            className="text-blue-400 hover:underline"
            onClick={() => addFolder()}
          >
            + New Folder
          </button>
        </div>
      </div>
    );
  }
  