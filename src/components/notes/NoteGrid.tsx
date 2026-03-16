"use client";

import { AnimatePresence, motion } from "framer-motion";
import NoteCard from "./NoteCard";
import EmptyState from "./EmptyState";
import { Note, Category, Status, ViewMode } from "@/types";
import { cn } from "@/lib/utils";

interface NoteGridProps {
  notes: Note[];
  categories: Category[];
  statuses: Status[];
  viewMode: ViewMode;
  isLoaded: boolean;
  searchQuery: string;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onDuplicate: (id: string) => void;
  onMoveToCategory: (id: string, catId: string | null) => void;
  onStatusChange: (noteId: string, statusId: string) => void;
  onNewNote: () => void;
}

export default function NoteGrid({
  notes,
  categories,
  statuses,
  viewMode,
  isLoaded,
  searchQuery,
  onEdit,
  onDelete,
  onTogglePin,
  onDuplicate,
  onMoveToCategory,
  onStatusChange,
  onNewNote,
}: NoteGridProps) {
  if (!isLoaded) {
    return (
      <div className="p-5">
        <div
          className={cn(
            viewMode === "masonry" ? "masonry-grid" : "space-y-3"
          )}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "masonry-item rounded-2xl bg-gray-50 border border-gray-100 animate-pulse",
                viewMode === "list" ? "h-16" : i % 3 === 0 ? "h-40" : i % 3 === 1 ? "h-56" : "h-32"
              )}
            />
          ))}
        </div>
      </div>
    );
  }

  if (notes.length === 0) {
    return <EmptyState searchQuery={searchQuery} onNewNote={onNewNote} />;
  }

  return (
    <div className="p-5">
      {viewMode === "masonry" ? (
        <div className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {notes.map((note, index) => (
              <NoteCard
                key={note.id}
                note={note}
                categories={categories}
                statuses={statuses}
                viewMode="masonry"
                onEdit={onEdit}
                onDelete={onDelete}
                onTogglePin={onTogglePin}
                onDuplicate={onDuplicate}
                onMoveToCategory={onMoveToCategory}
                onStatusChange={onStatusChange}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-2">
          <AnimatePresence mode="popLayout">
            {notes.map((note, index) => (
              <NoteCard
                key={note.id}
                note={note}
                categories={categories}
                statuses={statuses}
                viewMode="list"
                onEdit={onEdit}
                onDelete={onDelete}
                onTogglePin={onTogglePin}
                onDuplicate={onDuplicate}
                onMoveToCategory={onMoveToCategory}
                onStatusChange={onStatusChange}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
