export type NoteColor =
  | "white"
  | "stone"
  | "slate"
  | "rose"
  | "orange"
  | "amber"
  | "lime"
  | "emerald"
  | "teal"
  | "sky"
  | "indigo"
  | "violet"
  | "pink";

export interface Note {
  id: string;
  title: string;
  content: string;
  categoryId: string | null;
  statusId: string;
  color: NoteColor;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export interface Status {
  id: string;
  name: string;
  emoji: string;
  color: string;
  isDefault?: boolean;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
  noteCount?: number;
}

export type SortOrder = "updatedAt" | "createdAt" | "title" | "color";
export type ViewMode = "masonry" | "list";
