"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Pin,
  Plus,
  Trash2,
  X,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Category, Note } from "@/types";
import { cn } from "@/lib/utils";

interface SidebarProps {
  categories: Category[];
  notes: Note[];
  activeCategory: string;
  onCategoryChange: (id: string) => void;
  onCreateCategory: (name: string, emoji: string, color: string) => void;
  onDeleteCategory: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const NAV_COLORS = [
  "#6366f1",
  "#ec4899",
  "#10b981",
  "#f59e0b",
  "#3b82f6",
  "#8b5cf6",
  "#ef4444",
  "#14b8a6",
];
const NAV_EMOJIS = ["📁", "🌿", "💡", "🔖", "⭐", "🎯", "🧪", "✦", "📌"];

export default function Sidebar({
  categories,
  notes,
  activeCategory,
  onCategoryChange,
  onCreateCategory,
  onDeleteCategory,
  isOpen,
  onClose,
}: SidebarProps) {
  const [showNewCat, setShowNewCat] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatEmoji, setNewCatEmoji] = useState("📁");
  const [newCatColor, setNewCatColor] = useState("#6366f1");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const getNoteCount = (catId: string | null) => {
    if (catId === "all") return notes.length;
    if (catId === "pinned") return notes.filter((n) => n.isPinned).length;
    return notes.filter((n) => n.categoryId === catId).length;
  };

  const handleCreateCategory = () => {
    if (!newCatName.trim()) return;
    onCreateCategory(newCatName.trim(), newCatEmoji, newCatColor);
    setNewCatName("");
    setNewCatEmoji("📁");
    setNewCatColor("#6366f1");
    setShowNewCat(false);
  };

  const navItems = [
    { id: "all", label: "All Notes", icon: FileText, emoji: null },
    { id: "pinned", label: "Pinned", icon: Pin, emoji: null },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Brand — same height as header (h-14) so the line aligns with top nav */}
      <div className="h-14 px-5 flex items-center flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-slate-500 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-gray-950">
            Li's Note
          </span>
        </div>
      </div>

      <Separator className="bg-gray-100 flex-shrink-0" />

      {/* Navigation */}
      <nav className="px-3 pt-4 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeCategory === item.id;
          const count = getNoteCount(item.id === "all" ? "all" : "pinned");
          return (
            <motion.button
              key={item.id}
              onClick={() => onCategoryChange(item.id)}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-left group",
                isActive
                  ? "bg-slate-500 text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
              whileTap={{ scale: 0.98 }}
            >
              <Icon
                className={cn(
                  "w-4 h-4 flex-shrink-0",
                  isActive ? "text-white" : "text-gray-400"
                )}
                strokeWidth={1.75}
              />
              <span className="flex-1 font-medium">{item.label}</span>
              {count > 0 && (
                <span
                  className={cn(
                    "text-xs tabular-nums px-1.5 py-0.5 rounded-md font-medium",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-500"
                  )}
                >
                  {count}
                </span>
              )}
            </motion.button>
          );
        })}
      </nav>

      <Separator className="bg-gray-100 mx-3 mt-4" />

      {/* Categories */}
      <div className="px-3 pt-4 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between px-2 mb-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
            Folders
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="w-5 h-5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md"
            onClick={() => setShowNewCat(true)}
          >
            <Plus className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="space-y-0.5">
          <AnimatePresence>
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = getNoteCount(cat.id);
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8, height: 0 }}
                  transition={{ duration: 0.2 }}
                  onHoverStart={() => setHoveredId(cat.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  className="relative group"
                >
                  <button
                    onClick={() => onCategoryChange(cat.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-left",
                      isActive
                        ? "bg-slate-500 text-white"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                  >
                    <span className="text-base leading-none">{cat.emoji}</span>
                    <span className="flex-1 font-medium truncate">
                      {cat.name}
                    </span>
                    {count > 0 && (
                      <span
                        className={cn(
                          "text-xs tabular-nums px-1.5 py-0.5 rounded-md font-medium",
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-gray-100 text-gray-500"
                        )}
                      >
                        {count}
                      </span>
                    )}
                  </button>

                  {hoveredId === cat.id && !isActive && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteCategory(cat.id);
                        if (activeCategory === cat.id)
                          onCategoryChange("all");
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </motion.button>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {showNewCat && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-3 overflow-hidden"
            >
              <div className="border border-gray-200 rounded-xl p-3 bg-gray-50/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-600">
                    New Folder
                  </span>
                  <button
                    onClick={() => setShowNewCat(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex gap-1 flex-wrap">
                  {NAV_EMOJIS.map((e) => (
                    <button
                      key={e}
                      onClick={() => setNewCatEmoji(e)}
                      className={cn(
                        "w-7 h-7 rounded-md text-sm flex items-center justify-center transition-all",
                        newCatEmoji === e
                          ? "bg-gray-200 scale-110"
                          : "hover:bg-gray-100"
                      )}
                    >
                      {e}
                    </button>
                  ))}
                </div>

                <div className="flex gap-1.5 flex-wrap">
                  {NAV_COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setNewCatColor(c)}
                      className={cn(
                        "w-5 h-5 rounded-full border-2 transition-all",
                        newCatColor === c
                          ? "border-gray-800 scale-110"
                          : "border-transparent"
                      )}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>

                <Input
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCreateCategory();
                    if (e.key === "Escape") setShowNewCat(false);
                  }}
                  placeholder="Folder name..."
                  className="h-8 text-sm bg-white border-gray-200"
                  autoFocus
                />

                <Button
                  onClick={handleCreateCategory}
                  disabled={!newCatName.trim()}
                  className="w-full h-7 text-xs bg-slate-500 hover:bg-slate-600 text-white"
                >
                  Create Folder
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-2 px-1">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
            <span className="text-[10px] font-semibold text-gray-600">L</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-700 truncate">
              Local Storage
            </p>
            <p className="text-[10px] text-gray-400">
              {notes.length} note{notes.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex flex-col w-60 bg-white border-r border-gray-100 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 lg:hidden shadow-2xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
