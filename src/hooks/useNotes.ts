"use client";

import { useState, useEffect, useCallback } from "react";
import { Note, NoteColor, SortOrder } from "@/types";

const STORAGE_KEY = "zennotes_notes";
const DEFAULT_STATUS_ID = "status_not_start";

const generateId = () =>
  `note_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

function ensureNoteHasStatus(note: Note & { statusId?: string }): Note {
  return {
    ...note,
    statusId: note.statusId ?? DEFAULT_STATUS_ID,
  };
}

const defaultNotes: Note[] = [
  {
    id: "note_demo_1",
    title: "Welcome to Li's Note ✦",
    content:
      "Your new minimalist memo app. Capture thoughts, ideas, and everything in between. Notes are saved locally — private by default.",
    categoryId: "cat_personal",
    statusId: DEFAULT_STATUS_ID,
    color: "white",
    isPinned: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    tags: ["welcome"],
  },
  {
    id: "note_demo_2",
    title: "Design Principles",
    content:
      "• Clarity over complexity\n• Breathing room is not empty space\n• Typography is the foundation\n• Colour with intention\n• Motion should feel natural",
    categoryId: "cat_work",
    statusId: DEFAULT_STATUS_ID,
    color: "sky",
    isPinned: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    tags: ["design", "principles"],
  },
  {
    id: "note_demo_3",
    title: "Morning Routine",
    content:
      "6:30 — Wake, no phone\n7:00 — Stretch & breathe\n7:30 — Coffee & journal\n8:00 — Deep work begins",
    categoryId: "cat_personal",
    statusId: "status_in_progress",
    color: "amber",
    isPinned: false,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    tags: ["routine", "wellness"],
  },
  {
    id: "note_demo_4",
    title: "Reading List",
    content:
      "Currently reading:\n— The Design of Everyday Things\n\nUp next:\n— Thinking, Fast and Slow\n— Deep Work\n— The Pragmatic Programmer",
    categoryId: "cat_personal",
    statusId: DEFAULT_STATUS_ID,
    color: "lime",
    isPinned: false,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    tags: ["books", "learning"],
  },
  {
    id: "note_demo_5",
    title: "Q4 Goals",
    content:
      "Ship Li's Note v1.0\nWrite 4 technical articles\nReach 1k newsletter subscribers\nComplete Next.js certification",
    categoryId: "cat_work",
    statusId: "status_complete",
    color: "violet",
    isPinned: true,
    createdAt: new Date(Date.now() - 3600000 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 10).toISOString(),
    tags: ["goals", "work"],
  },
  {
    id: "note_demo_6",
    title: "Recipe: Matcha Latte",
    content:
      "Sift 2g ceremonial matcha\nAdd 60ml hot water (75°C)\nWhisk until frothy\nTop with steamed oat milk\nOptional: honey to taste",
    categoryId: null,
    statusId: "status_archive",
    color: "rose",
    isPinned: false,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
    tags: ["recipe", "food"],
  },
];

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as (Note & { statusId?: string })[];
        const migrated = parsed.map(ensureNoteHasStatus);
        setNotes(migrated);
        if (parsed.some((n) => n.statusId == null)) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        }
      } else {
        setNotes(defaultNotes);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultNotes));
      }
    } catch (e) {
      console.error("Failed to load notes:", e);
      setNotes(defaultNotes);
    }
    setIsLoaded(true);
  }, []);

  const persist = useCallback((updater: (prev: Note[]) => Note[]) => {
    setNotes((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error("Failed to persist notes:", e);
      }
      return next;
    });
  }, []);

  const createNote = useCallback(
    (partial: Partial<Omit<Note, "id" | "createdAt" | "updatedAt">>) => {
      const now = new Date().toISOString();
      const newNote: Note = {
        id: generateId(),
        title: partial.title ?? "",
        content: partial.content ?? "",
        categoryId: partial.categoryId ?? null,
        statusId: partial.statusId ?? DEFAULT_STATUS_ID,
        color: partial.color ?? "white",
        isPinned: partial.isPinned ?? false,
        tags: partial.tags ?? [],
        createdAt: now,
        updatedAt: now,
      };
      persist((prev) => [newNote, ...prev]);
      return newNote;
    },
    [persist]
  );

  const updateNote = useCallback(
    (id: string, updates: Partial<Omit<Note, "id" | "createdAt">>) => {
      persist((prev) =>
        prev.map((n) =>
          n.id === id
            ? { ...n, ...updates, updatedAt: new Date().toISOString() }
            : n
        )
      );
    },
    [persist]
  );

  const deleteNote = useCallback(
    (id: string) => {
      persist((prev) => prev.filter((n) => n.id !== id));
    },
    [persist]
  );

  const togglePin = useCallback(
    (id: string) => {
      setNotes((prev) => {
        const note = prev.find((n) => n.id === id);
        if (!note) return prev;
        const next = prev.map((n) =>
          n.id === id
            ? { ...n, isPinned: !n.isPinned, updatedAt: new Date().toISOString() }
            : n
        );
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch (e) {
          console.error("Failed to persist notes:", e);
        }
        return next;
      });
    },
    []
  );

  const duplicateNote = useCallback(
    (id: string) => {
      persist((prev) => {
        const note = prev.find((n) => n.id === id);
        if (!note) return prev;
        const now = new Date().toISOString();
        const dup: Note = {
          ...note,
          id: generateId(),
          title: `${note.title} (copy)`,
          isPinned: false,
          createdAt: now,
          updatedAt: now,
        };
        const idx = prev.findIndex((n) => n.id === id);
        return [
          ...prev.slice(0, idx + 1),
          dup,
          ...prev.slice(idx + 1),
        ];
      });
    },
    [persist]
  );

  const getSortedNotes = useCallback(
    (
      categoryId: string | null | "all" | "pinned",
      searchQuery: string,
      sortOrder: SortOrder,
      statusId: string | null = null
    ) => {
      let filtered = [...notes];

      if (categoryId === "pinned") {
        filtered = filtered.filter((n) => n.isPinned);
      } else if (categoryId !== "all" && categoryId !== null) {
        filtered = filtered.filter((n) => n.categoryId === categoryId);
      }

      if (statusId) {
        filtered = filtered.filter((n) => n.statusId === statusId);
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(
          (n) =>
            n.title.toLowerCase().includes(q) ||
            n.content.toLowerCase().includes(q) ||
            n.tags.some((t) => t.toLowerCase().includes(q))
        );
      }

      filtered.sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;

        if (sortOrder === "title") {
          return a.title.localeCompare(b.title);
        }
        if (sortOrder === "color") {
          return a.color.localeCompare(b.color);
        }
        return (
          new Date(b[sortOrder]).getTime() - new Date(a[sortOrder]).getTime()
        );
      });

      return filtered;
    },
    [notes]
  );

  return {
    notes,
    isLoaded,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    duplicateNote,
    getSortedNotes,
  };
}
