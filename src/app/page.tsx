"use client";

import { useState, useMemo } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import NoteGrid from "@/components/notes/NoteGrid";
import NoteEditor from "@/components/notes/NoteEditor";
import { useNotes } from "@/hooks/useNotes";
import { useCategories } from "@/hooks/useCategories";
import { useStatuses } from "@/hooks/useStatuses";
import { Note, SortOrder, ViewMode } from "@/types";
import { cn } from "@/lib/utils";

function getCategoryDisplayName(
  activeCategory: string,
  categories: { id: string; name: string }[]
): string {
  if (activeCategory === "all") return "All Notes";
  if (activeCategory === "pinned") return "Pinned";
  const cat = categories.find((c) => c.id === activeCategory);
  return cat?.name ?? "All Notes";
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("updatedAt");
  const [viewMode, setViewMode] = useState<ViewMode>("masonry");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null | "new">(null);
  const [activeStatus, setActiveStatus] = useState<string | null>(null);

  const { categories, createCategory, deleteCategory } = useCategories();
  const { statuses, createStatus, deleteStatus } = useStatuses();
  const {
    notes,
    isLoaded,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    duplicateNote,
    getSortedNotes,
  } = useNotes();

  const displayedNotes = useMemo(
    () => getSortedNotes(activeCategory, searchQuery, sortOrder, activeStatus),
    [getSortedNotes, activeCategory, searchQuery, sortOrder, activeStatus]
  );

  const categoryName = getCategoryDisplayName(activeCategory, categories);

  const handleNewNote = () => {
    setEditingNote("new");
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
  };

  const handleCloseEditor = () => {
    setEditingNote(null);
  };

  const handleSaveNote = (updates: Partial<Note>) => {
    if (editingNote === "new") {
      createNote({
        title: updates.title,
        content: updates.content,
        color: updates.color,
        tags: updates.tags,
        categoryId: updates.categoryId ?? null,
        statusId: updates.statusId ?? "status_not_start",
      });
    } else if (editingNote) {
      updateNote(editingNote.id, updates);
    }
    handleCloseEditor();
  };

  const handleMoveToCategory = (noteId: string, categoryId: string | null) => {
    updateNote(noteId, { categoryId });
  };

  const handleDeleteCategory = (id: string) => {
    notes
      .filter((n) => n.categoryId === id)
      .forEach((n) => updateNote(n.id, { categoryId: null }));
    deleteCategory(id);
    if (activeCategory === id) setActiveCategory("all");
  };

  const handleDeleteStatus = (id: string) => {
    notes
      .filter((n) => n.statusId === id)
      .forEach((n) => updateNote(n.id, { statusId: "status_not_start" }));
    deleteStatus(id);
    if (activeStatus === id) setActiveStatus(null);
  };

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar
        categories={categories}
        notes={notes}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onCreateCategory={createCategory}
        onDeleteCategory={handleDeleteCategory}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <Header
          activeCategory={activeCategory}
          categoryName={categoryName}
          noteCount={displayedNotes.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onNewNote={handleNewNote}
          onMenuToggle={() => setSidebarOpen((o) => !o)}
        />

        {/* Status filter: under top nav, above memo cards */}
        <div className="px-5 py-3 flex items-center gap-2 flex-wrap bg-gray-50/50">
          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider mr-1">
            Status
          </span>
          <button
            onClick={() => setActiveStatus(null)}
            className={cn(
              "text-xs px-2.5 py-1.5 rounded-lg font-medium transition-colors",
              activeStatus === null
                ? "bg-slate-500 text-white"
                : "text-gray-600 hover:bg-gray-100 bg-white"
            )}
          >
            All
          </button>
          {statuses.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveStatus(s.id)}
              className={cn(
                "text-xs px-2.5 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5",
                activeStatus === s.id
                  ? "bg-slate-500 text-white"
                  : "text-gray-600 hover:bg-gray-100 bg-white"
              )}
              title={s.name}
            >
              <span>{s.emoji}</span>
              <span>{s.name}</span>
            </button>
          ))}
        </div>

        <NoteGrid
          notes={displayedNotes}
          categories={categories}
          statuses={statuses}
          viewMode={viewMode}
          isLoaded={isLoaded}
          searchQuery={searchQuery}
          onEdit={handleEditNote}
          onDelete={deleteNote}
          onTogglePin={togglePin}
          onDuplicate={duplicateNote}
          onMoveToCategory={handleMoveToCategory}
          onStatusChange={(noteId, statusId) => updateNote(noteId, { statusId })}
          onNewNote={handleNewNote}
        />
      </main>

      <NoteEditor
        note={editingNote === "new" ? null : editingNote}
        isOpen={editingNote !== null}
        categories={categories}
        statuses={statuses}
        onClose={handleCloseEditor}
        onSave={handleSaveNote}
        onDelete={deleteNote}
        onTogglePin={togglePin}
        activeCategory={activeCategory}
      />
    </div>
  );
}
