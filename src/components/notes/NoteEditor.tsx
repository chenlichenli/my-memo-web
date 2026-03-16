"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Pin,
  PinOff,
  Tag,
  Palette,
  FolderInput,
  Trash2,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Note, NoteColor, Category, Status } from "@/types";
import { cn } from "@/lib/utils";

const COLOR_OPTIONS: { value: NoteColor; label: string; preview: string }[] = [
  { value: "white", label: "Default", preview: "bg-white border-gray-200" },
  { value: "stone", label: "Stone", preview: "bg-stone-100 border-stone-300" },
  { value: "slate", label: "Slate", preview: "bg-slate-100 border-slate-300" },
  { value: "rose", label: "Rose", preview: "bg-rose-100 border-rose-300" },
  { value: "orange", label: "Orange", preview: "bg-orange-100 border-orange-300" },
  { value: "amber", label: "Amber", preview: "bg-amber-100 border-amber-300" },
  { value: "lime", label: "Lime", preview: "bg-lime-100 border-lime-300" },
  { value: "emerald", label: "Emerald", preview: "bg-emerald-100 border-emerald-300" },
  { value: "teal", label: "Teal", preview: "bg-teal-100 border-teal-300" },
  { value: "sky", label: "Sky", preview: "bg-sky-100 border-sky-300" },
  { value: "indigo", label: "Indigo", preview: "bg-indigo-100 border-indigo-300" },
  { value: "violet", label: "Violet", preview: "bg-violet-100 border-violet-300" },
  { value: "pink", label: "Pink", preview: "bg-pink-100 border-pink-300" },
];

const NOTE_BG: Record<NoteColor, string> = {
  white: "bg-white",
  stone: "bg-stone-50",
  slate: "bg-slate-50",
  rose: "bg-rose-50",
  orange: "bg-orange-50",
  amber: "bg-amber-50",
  lime: "bg-lime-50",
  emerald: "bg-emerald-50",
  teal: "bg-teal-50",
  sky: "bg-sky-50",
  indigo: "bg-indigo-50",
  violet: "bg-violet-50",
  pink: "bg-pink-50",
};

interface NoteEditorProps {
  note: Note | null;
  isOpen: boolean;
  categories: Category[];
  statuses: Status[];
  onClose: () => void;
  onSave: (updates: Partial<Note>) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  activeCategory?: string;
}

export default function NoteEditor({
  note,
  isOpen,
  categories,
  statuses,
  onClose,
  onSave,
  onDelete,
  onTogglePin,
  activeCategory,
}: NoteEditorProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState<NoteColor>("white");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [statusId, setStatusId] = useState<string>("status_not_start");
  const [isDirty, setIsDirty] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setColor(note.color);
      setTags(note.tags);
      setCategoryId(note.categoryId);
      setStatusId(note.statusId ?? "status_not_start");
      setIsDirty(false);
    } else {
      setTitle("");
      setContent("");
      setColor("white");
      setTags([]);
      setCategoryId(
        activeCategory && activeCategory !== "all" && activeCategory !== "pinned"
          ? activeCategory
          : null
      );
      setStatusId("status_not_start");
      setIsDirty(false);
    }
  }, [note, activeCategory, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        if (!note) {
          titleRef.current?.focus();
        } else {
          textRef.current?.focus();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, note]);

  const handleSave = useCallback(() => {
    onSave({ title, content, color, tags, categoryId, statusId });
    setIsDirty(false);
    onClose();
  }, [title, content, color, tags, categoryId, statusId, onSave, onClose]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "s") {
      e.preventDefault();
      handleSave();
    }
    if (e.key === "Escape" && !isDirty) {
      onClose();
    }
  };

  const addTag = () => {
    const cleaned = tagInput.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
    if (cleaned && !tags.includes(cleaned)) {
      const newTags = [...tags, cleaned];
      setTags(newTags);
      setIsDirty(true);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
    setIsDirty(true);
  };

  const activeCat = categories.find((c) => c.id === categoryId);
  const activeStatusObj = statuses.find((s) => s.id === statusId);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/25 backdrop-blur-sm z-50"
            onClick={() => {
              if (!isDirty) onClose();
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: "spring", damping: 28, stiffness: 380 }}
            className={cn(
              "fixed z-50 inset-4 sm:inset-auto sm:left-1/2 sm:-translate-x-1/2",
              "sm:top-[8vh] sm:w-full sm:max-w-2xl",
              "rounded-2xl shadow-2xl shadow-gray-900/20 overflow-hidden",
              "flex flex-col max-h-[84vh]",
              NOTE_BG[color]
            )}
            onKeyDown={handleKeyDown}
          >
            <div className="flex items-center gap-2 px-5 py-3 border-b border-black/5">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-7 h-7 rounded-md text-gray-400 hover:text-gray-700 hover:bg-black/5"
                  >
                    <Palette className="w-3.5 h-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-36 bg-white border-gray-100 rounded-xl shadow-lg shadow-gray-200/50 p-2"
                  align="start"
                >
                  <div className="grid grid-cols-4 gap-1.5">
                    {COLOR_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setColor(opt.value);
                          setIsDirty(true);
                        }}
                        className={cn(
                          "w-7 h-7 rounded-lg border-2 transition-all flex items-center justify-center",
                          opt.preview,
                          color === opt.value
                            ? "border-gray-500 scale-110"
                            : "border-transparent hover:scale-105"
                        )}
                        title={opt.label}
                      >
                        {color === opt.value && (
                          <Check className="w-3 h-3 text-gray-600" />
                        )}
                      </button>
                    ))}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1.5 text-xs text-gray-500 hover:text-gray-800 hover:bg-black/5 rounded-md px-2"
                  >
                    {activeStatusObj ? (
                      <><span className="flex-shrink-0">{activeStatusObj.emoji}</span> {activeStatusObj.name}</>
                    ) : (
                      <>Status</>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-44 bg-white border-gray-100 rounded-xl shadow-lg text-sm">
                  {statuses.map((s) => (
                    <DropdownMenuItem
                      key={s.id}
                      onClick={() => {
                        setStatusId(s.id);
                        setIsDirty(true);
                      }}
                      className={cn(
                        "gap-2 rounded-lg",
                        statusId === s.id && "bg-gray-50 font-medium"
                      )}
                    >
                      <span className="flex-shrink-0">{s.emoji}</span>
                      {s.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1.5 text-xs text-gray-500 hover:text-gray-800 hover:bg-black/5 rounded-md px-2"
                  >
                    <FolderInput className="w-3.5 h-3.5" />
                    {activeCat ? (
                      <>
                        {activeCat.emoji} {activeCat.name}
                      </>
                    ) : (
                      "No folder"
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-44 bg-white border-gray-100 rounded-xl shadow-lg text-sm">
                  <DropdownMenuItem
                    onClick={() => {
                      setCategoryId(null);
                      setIsDirty(true);
                    }}
                    className="text-gray-500 rounded-lg"
                  >
                    No folder
                  </DropdownMenuItem>
                  {categories.map((cat) => (
                    <DropdownMenuItem
                      key={cat.id}
                      onClick={() => {
                        setCategoryId(cat.id);
                        setIsDirty(true);
                      }}
                      className={cn(
                        "gap-2 rounded-lg",
                        categoryId === cat.id && "bg-gray-50 font-medium"
                      )}
                    >
                      {cat.emoji} {cat.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="flex-1" />

              {note && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onTogglePin(note.id)}
                  className="w-7 h-7 rounded-md text-gray-400 hover:text-gray-700 hover:bg-black/5"
                >
                  {note.isPinned ? (
                    <PinOff className="w-3.5 h-3.5" />
                  ) : (
                    <Pin className="w-3.5 h-3.5" />
                  )}
                </Button>
              )}

              {note && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    onDelete(note.id);
                    onClose();
                  }}
                  className="w-7 h-7 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              )}

              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  if (isDirty) handleSave();
                  else onClose();
                }}
                className="w-7 h-7 rounded-md text-gray-400 hover:text-gray-700 hover:bg-black/5"
              >
                <X className="w-3.5 h-3.5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="px-6 pt-5 pb-2">
                <input
                  ref={titleRef}
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="Title"
                  className={cn(
                    "w-full text-xl font-semibold text-gray-900 bg-transparent",
                    "outline-none placeholder:text-gray-300",
                    "tracking-tight leading-snug"
                  )}
                />
              </div>

              <div className="px-6 pb-4">
                <textarea
                  ref={textRef}
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="Start writing..."
                  rows={10}
                  className={cn(
                    "w-full text-[14.5px] leading-[1.75] text-gray-700 bg-transparent",
                    "outline-none resize-none placeholder:text-gray-300"
                  )}
                />
              </div>
            </div>

            <div className="px-5 py-3 border-t border-black/5">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="w-3 h-3 text-gray-400 flex-shrink-0" />
                {tags.map((tag) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600"
                  >
                    #{tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="text-gray-400 hover:text-gray-700"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </motion.span>
                ))}
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="Add tag..."
                  className="text-[12px] bg-transparent outline-none text-gray-500 placeholder:text-gray-300 w-20"
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-5 py-3 border-t border-black/5 bg-black/[0.01]">
              <p className="text-[11px] text-gray-400">
                {isDirty ? (
                  <span className="text-amber-500">Unsaved changes</span>
                ) : (
                  "⌘S to save"
                )}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="h-7 text-xs text-gray-500 hover:text-gray-800 hover:bg-black/5 rounded-lg px-3"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  size="sm"
                  className="h-7 text-xs bg-slate-500 hover:bg-slate-600 text-white rounded-lg px-4 gap-1.5"
                >
                  <Check className="w-3 h-3" />
                  {note ? "Save" : "Create"}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
