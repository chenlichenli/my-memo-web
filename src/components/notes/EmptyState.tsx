"use client";

import { motion } from "framer-motion";
import { Plus, Search, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  searchQuery: string;
  onNewNote: () => void;
}

export default function EmptyState({ searchQuery, onNewNote }: EmptyStateProps) {
  if (searchQuery) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-32 px-6 text-center"
      >
        <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-5">
          <Search className="w-6 h-6 text-gray-400" strokeWidth={1.5} />
        </div>
        <h3 className="text-base font-semibold text-gray-800 mb-1.5">
          No results for &quot;{searchQuery}&quot;
        </h3>
        <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
          Try searching with different keywords, or check your spelling.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-32 px-6 text-center"
    >
      <motion.div
        animate={{
          y: [0, -6, 0],
          rotate: [0, 2, -2, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-6 shadow-sm"
      >
        <FileText className="w-7 h-7 text-gray-400" strokeWidth={1.25} />
      </motion.div>
      <h3 className="text-[17px] font-semibold text-gray-800 mb-2 tracking-tight">
        This folder is empty
      </h3>
      <p className="text-sm text-gray-400 max-w-xs leading-relaxed mb-8">
        Capture your first thought. Notes are stored locally — no account
        needed.
      </p>
      <Button
        onClick={onNewNote}
        className="gap-2 bg-slate-500 hover:bg-slate-600 text-white rounded-xl h-9 px-5 text-sm font-medium shadow-none"
      >
        <Plus className="w-4 h-4" />
        New Note
      </Button>
    </motion.div>
  );
}
