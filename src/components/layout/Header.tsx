"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Menu,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { SortOrder, ViewMode } from "@/types";
import { cn } from "@/lib/utils";

interface HeaderProps {
  activeCategory: string;
  categoryName: string;
  noteCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortOrder: SortOrder;
  onSortChange: (s: SortOrder) => void;
  viewMode: ViewMode;
  onViewModeChange: (v: ViewMode) => void;
  onNewNote: () => void;
  onMenuToggle: () => void;
}

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "updatedAt", label: "Last Modified" },
  { value: "createdAt", label: "Date Created" },
  { value: "title", label: "Title A–Z" },
  { value: "color", label: "By Color" },
];

export default function Header({
  categoryName,
  noteCount,
  searchQuery,
  onSearchChange,
  sortOrder,
  onSortChange,
  viewMode,
  onViewModeChange,
  onNewNote,
  onMenuToggle,
}: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <TooltipProvider delayDuration={300}>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center gap-4 px-5 h-14">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden w-8 h-8 text-gray-500 hover:bg-gray-100 rounded-lg"
            onClick={onMenuToggle}
          >
            <Menu className="w-4 h-4" />
          </Button>

          <div className="flex-shrink-0 hidden sm:block">
            <h1 className="text-[15px] font-semibold text-gray-900 tracking-tight">
              {categoryName}
            </h1>
            <p className="text-[11px] text-gray-400 leading-none mt-0.5">
              {noteCount} {noteCount === 1 ? "note" : "notes"}
            </p>
          </div>

          <div
            className={cn(
              "flex-1 max-w-md relative transition-all duration-200",
              searchFocused ? "max-w-lg" : ""
            )}
          >
            <Search
              className={cn(
                "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 transition-colors",
                searchFocused ? "text-gray-700" : "text-gray-400"
              )}
              strokeWidth={2}
            />
            <Input
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search notes..."
              className={cn(
                "h-8 pl-9 pr-8 text-sm bg-gray-50 border-gray-200",
                "placeholder:text-gray-400 rounded-lg",
                "focus:bg-white focus:border-gray-300 transition-all"
              )}
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => onSearchChange("")}
                >
                  <X className="w-3.5 h-3.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-1.5 ml-auto">
            <div className="hidden sm:flex items-center bg-gray-100 rounded-lg p-0.5 gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewModeChange("masonry")}
                    className={cn(
                      "w-7 h-7 rounded-md transition-all",
                      viewMode === "masonry"
                        ? "bg-white text-gray-900 shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    )}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p className="text-xs">Grid</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewModeChange("list")}
                    className={cn(
                      "w-7 h-7 rounded-md transition-all",
                      viewMode === "list"
                        ? "bg-white text-gray-900 shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    )}
                  >
                    <List className="w-3.5 h-3.5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p className="text-xs">List</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <DropdownMenu>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8 text-gray-500 hover:bg-gray-100 rounded-lg"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p className="text-xs">Sort by</p>
                </TooltipContent>
              </Tooltip>
              <DropdownMenuContent
                align="end"
                className="w-44 bg-white border-gray-100 shadow-lg shadow-gray-200/50 rounded-xl"
              >
                <DropdownMenuLabel className="text-xs text-gray-400 font-normal">
                  Sort by
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-100" />
                {SORT_OPTIONS.map((opt) => (
                  <DropdownMenuItem
                    key={opt.value}
                    onClick={() => onSortChange(opt.value)}
                    className={cn(
                      "text-sm rounded-lg cursor-pointer",
                      sortOrder === opt.value
                        ? "bg-gray-100 text-gray-900 font-medium"
                        : "text-gray-600"
                    )}
                  >
                    {sortOrder === opt.value && (
                      <span className="mr-2">✓</span>
                    )}
                    {opt.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              onClick={onNewNote}
              className={cn(
                "h-8 gap-1.5 bg-slate-500 hover:bg-slate-600 text-white",
                "text-sm font-medium rounded-lg shadow-none",
                "transition-all duration-150"
              )}
            >
              <Plus className="w-4 h-4" strokeWidth={2} />
              <span className="hidden sm:inline">New Note</span>
            </Button>
          </div>
        </div>
      </header>
    </TooltipProvider>
  );
}
