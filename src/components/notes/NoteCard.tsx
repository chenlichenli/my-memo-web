"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Pin,
  Trash2,
  MoreHorizontal,
  Copy,
  FolderInput,
  PinOff,
  Pencil,
  CircleDot,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Note, NoteColor, Category, Status } from "@/types";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "@/lib/dateUtils";

const COLOR_MAP: Record<
  NoteColor,
  { bg: string; border: string; tag: string; header: string }
> = {
  white: {
    bg: "bg-white",
    border: "border-gray-100",
    tag: "bg-gray-100 text-gray-600",
    header: "bg-gray-50/50",
  },
  stone: {
    bg: "bg-stone-50",
    border: "border-stone-200",
    tag: "bg-stone-200 text-stone-700",
    header: "bg-stone-100/50",
  },
  slate: {
    bg: "bg-slate-50",
    border: "border-slate-200",
    tag: "bg-slate-200 text-slate-700",
    header: "bg-slate-100/50",
  },
  rose: {
    bg: "bg-rose-50",
    border: "border-rose-200",
    tag: "bg-rose-200 text-rose-700",
    header: "bg-rose-100/50",
  },
  orange: {
    bg: "bg-orange-50",
    border: "border-orange-200",
    tag: "bg-orange-200 text-orange-700",
    header: "bg-orange-100/50",
  },
  amber: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    tag: "bg-amber-200 text-amber-700",
    header: "bg-amber-100/50",
  },
  lime: {
    bg: "bg-lime-50",
    border: "border-lime-200",
    tag: "bg-lime-200 text-lime-700",
    header: "bg-lime-100/50",
  },
  emerald: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    tag: "bg-emerald-200 text-emerald-700",
    header: "bg-emerald-100/50",
  },
  teal: {
    bg: "bg-teal-50",
    border: "border-teal-200",
    tag: "bg-teal-200 text-teal-700",
    header: "bg-teal-100/50",
  },
  sky: {
    bg: "bg-sky-50",
    border: "border-sky-200",
    tag: "bg-sky-200 text-sky-700",
    header: "bg-sky-100/50",
  },
  indigo: {
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    tag: "bg-indigo-200 text-indigo-700",
    header: "bg-indigo-100/50",
  },
  violet: {
    bg: "bg-violet-50",
    border: "border-violet-200",
    tag: "bg-violet-200 text-violet-700",
    header: "bg-violet-100/50",
  },
  pink: {
    bg: "bg-pink-50",
    border: "border-pink-200",
    tag: "bg-pink-200 text-pink-700",
    header: "bg-pink-100/50",
  },
};

interface NoteCardProps {
  note: Note;
  categories: Category[];
  statuses: Status[];
  viewMode: "masonry" | "list";
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onDuplicate: (id: string) => void;
  onMoveToCategory: (id: string, catId: string | null) => void;
  onStatusChange: (noteId: string, statusId: string) => void;
  index: number;
}

export default function NoteCard({
  note,
  categories,
  statuses,
  viewMode,
  onEdit,
  onDelete,
  onTogglePin,
  onDuplicate,
  onMoveToCategory,
  onStatusChange,
  index,
}: NoteCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const colorScheme = COLOR_MAP[note.color] ?? COLOR_MAP.white;
  const category = categories.find((c) => c.id === note.categoryId);
  const status = statuses.find((s) => s.id === note.statusId);

  const truncatedContent =
    note.content.length > 200
      ? note.content.slice(0, 200) + "..."
      : note.content;

  if (viewMode === "list") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.2, delay: Math.min(index * 0.03, 0.15) }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className={cn(
          "group border rounded-xl p-4 cursor-pointer transition-all duration-200",
          "hover:shadow-sm hover:shadow-gray-200/80 hover:-translate-y-px",
          colorScheme.bg,
          colorScheme.border
        )}
        onClick={() => onEdit(note)}
      >
        <div className="flex items-start gap-4">
          {note.isPinned && (
            <Pin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-1 rotate-45" strokeWidth={2} />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              {note.title && (
                <h3 className="text-sm font-semibold text-gray-900 truncate">
                  {note.title}
                </h3>
              )}
              {status && (
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded-md bg-gray-100 text-gray-500 flex-shrink-0"
                  title={status.name}
                >
                  {status.emoji}
                </span>
              )}
              {category && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-gray-100 text-gray-500 flex-shrink-0">
                  {category.emoji} {category.name}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500 truncate">{note.content}</p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-[11px] text-gray-400">
              {formatDistanceToNow(note.updatedAt)}
            </span>
            <NoteActionsMenu
              note={note}
              categories={categories}
              statuses={statuses}
              onEdit={onEdit}
              onDelete={onDelete}
              onTogglePin={onTogglePin}
              onDuplicate={onDuplicate}
              onMoveToCategory={onMoveToCategory}
              onStatusChange={onStatusChange}
            />
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2, delay: Math.min(index * 0.04, 0.2) }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={cn(
        "masonry-item group border rounded-2xl overflow-hidden cursor-pointer",
        "transition-all duration-200",
        "hover:shadow-lg hover:shadow-gray-200/60 hover:-translate-y-0.5",
        colorScheme.bg,
        colorScheme.border,
        note.isPinned && "ring-1 ring-gray-200"
      )}
      onClick={() => onEdit(note)}
    >
      {(note.title || note.isPinned || category || status) && (
        <div
          className={cn(
            "px-4 pt-4 pb-0 flex items-start justify-between gap-2"
          )}
        >
          <div className="flex-1 min-w-0 flex items-center gap-2 flex-wrap">
            {note.title && (
              <h3 className="text-sm font-semibold text-gray-900 leading-snug">
                {note.title}
              </h3>
            )}
            {status && (
              <span
                className="text-sm"
                title={status.name}
              >
                {status.emoji}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0 mt-0.5">
            {note.isPinned && (
              <Pin
                className="w-3 h-3 text-gray-400 rotate-45"
                strokeWidth={2.5}
              />
            )}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <NoteActionsMenu
                note={note}
                categories={categories}
                statuses={statuses}
                onEdit={onEdit}
                onDelete={onDelete}
                onTogglePin={onTogglePin}
                onDuplicate={onDuplicate}
                onMoveToCategory={onMoveToCategory}
                onStatusChange={onStatusChange}
              />
            </motion.div>
          </div>
        </div>
      )}

      <div className="px-4 pt-3 pb-4">
        {!note.title && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            onClick={(e) => e.stopPropagation()}
            className="float-right ml-2 mt-0.5"
          >
            <NoteActionsMenu
              note={note}
              categories={categories}
              statuses={statuses}
              onEdit={onEdit}
              onDelete={onDelete}
              onTogglePin={onTogglePin}
              onDuplicate={onDuplicate}
              onMoveToCategory={onMoveToCategory}
              onStatusChange={onStatusChange}
            />
          </motion.div>
        )}
        {note.content ? (
          <p className="text-[13.5px] leading-relaxed text-gray-600 whitespace-pre-line">
            {truncatedContent}
          </p>
        ) : (
          <p className="text-sm text-gray-300 italic">No content</p>
        )}
      </div>

      <div
        className={cn(
          "px-4 py-2.5 flex items-center justify-between border-t",
          colorScheme.border
        )}
      >
        <div className="flex items-center gap-1.5 flex-wrap">
          {category && (
            <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-full bg-white/70 border border-current/10 text-gray-500 flex items-center gap-1">
              <span>{category.emoji}</span>
              {category.name}
            </span>
          )}
          {note.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className={cn(
                "text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                colorScheme.tag
              )}
            >
              #{tag}
            </span>
          ))}
        </div>
        <span className="text-[10.5px] text-gray-400 flex-shrink-0">
          {formatDistanceToNow(note.updatedAt)}
        </span>
      </div>
    </motion.div>
  );
}

function NoteActionsMenu({
  note,
  categories,
  statuses,
  onEdit,
  onDelete,
  onTogglePin,
  onDuplicate,
  onMoveToCategory,
  onStatusChange,
}: Omit<NoteCardProps, "viewMode" | "index">) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "w-6 h-6 flex items-center justify-center rounded-md",
            "text-gray-400 hover:text-gray-700 hover:bg-black/5",
            "transition-colors"
          )}
        >
          <MoreHorizontal className="w-3.5 h-3.5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-44 bg-white border-gray-100 shadow-lg shadow-gray-200/50 rounded-xl text-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <DropdownMenuItem
          onClick={() => onEdit(note)}
          className="gap-2 rounded-lg cursor-pointer text-gray-700"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onTogglePin(note.id)}
          className="gap-2 rounded-lg cursor-pointer text-gray-700"
        >
          {note.isPinned ? (
            <>
              <PinOff className="w-3.5 h-3.5" /> Unpin
            </>
          ) : (
            <>
              <Pin className="w-3.5 h-3.5" /> Pin to top
            </>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onDuplicate(note.id)}
          className="gap-2 rounded-lg cursor-pointer text-gray-700"
        >
          <Copy className="w-3.5 h-3.5" /> Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-gray-100" />
        <DropdownMenuItem
          className="gap-2 rounded-lg cursor-pointer text-gray-700 focus:bg-gray-50"
          disabled
        >
          <CircleDot className="w-3.5 h-3.5" />
          <span className="text-xs text-gray-400">Status</span>
        </DropdownMenuItem>
        {statuses.map((s) => (
          <DropdownMenuItem
            key={s.id}
            onClick={() => onStatusChange(note.id, s.id)}
            className={cn(
              "pl-7 gap-2 rounded-lg cursor-pointer text-gray-600",
              note.statusId === s.id && "bg-gray-50 font-medium"
            )}
          >
            <span className="flex-shrink-0">{s.emoji}</span>
            {s.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="bg-gray-100" />
        <DropdownMenuItem
          className="gap-2 rounded-lg cursor-pointer text-gray-700 focus:bg-gray-50"
          disabled
        >
          <FolderInput className="w-3.5 h-3.5" />
          <span className="text-xs text-gray-400">Move to…</span>
        </DropdownMenuItem>
        {categories.map((cat) => (
          <DropdownMenuItem
            key={cat.id}
            onClick={() => onMoveToCategory(note.id, cat.id)}
            className={cn(
              "pl-7 gap-2 rounded-lg cursor-pointer text-gray-600",
              note.categoryId === cat.id && "bg-gray-50 font-medium"
            )}
          >
            {cat.emoji} {cat.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="bg-gray-100" />
        <DropdownMenuItem
          onClick={() => onDelete(note.id)}
          className="gap-2 rounded-lg cursor-pointer text-red-500 focus:text-red-600 focus:bg-red-50"
        >
          <Trash2 className="w-3.5 h-3.5" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
