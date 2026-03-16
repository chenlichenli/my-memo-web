"use client";

import { useState, useEffect, useCallback } from "react";
import { Status } from "@/types";

const STORAGE_KEY = "zennotes_statuses";

export const DEFAULT_STATUS_ID_NOT_START = "status_not_start";
export const DEFAULT_STATUS_ID_IN_PROGRESS = "status_in_progress";
export const DEFAULT_STATUS_ID_COMPLETE = "status_complete";
export const DEFAULT_STATUS_ID_ARCHIVE = "status_archive";

const defaultStatuses: Status[] = [
  { id: DEFAULT_STATUS_ID_NOT_START, name: "Not started", emoji: "⏳", color: "#94a3b8", isDefault: true },
  { id: DEFAULT_STATUS_ID_IN_PROGRESS, name: "In progress", emoji: "🔄", color: "#3b82f6", isDefault: true },
  { id: DEFAULT_STATUS_ID_COMPLETE, name: "Complete", emoji: "✅", color: "#22c55e", isDefault: true },
  { id: DEFAULT_STATUS_ID_ARCHIVE, name: "Archive", emoji: "📦", color: "#64748b", isDefault: true },
];

export function useStatuses() {
  const [statuses, setStatuses] = useState<Status[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const custom: (Status & { emoji?: string })[] = stored ? JSON.parse(stored) : [];
      const withEmoji = custom.map((s) => ({ ...s, emoji: s.emoji ?? "📌" }));
      setStatuses([...defaultStatuses, ...withEmoji]);
    } catch {
      setStatuses(defaultStatuses);
    }
  }, []);

  const persist = useCallback((updater: (prev: Status[]) => Status[]) => {
    setStatuses((prev) => {
      const next = updater(prev);
      const custom = next.filter((s) => !s.isDefault);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
      } catch (e) {
        console.error("Failed to persist statuses:", e);
      }
      return next;
    });
  }, []);

  const createStatus = useCallback(
    (name: string, color: string, emoji: string = "📌") => {
      const newStatus: Status = {
        id: `status_${Date.now()}`,
        name: name.trim(),
        emoji: emoji || "📌",
        color,
      };
      persist((prev) => [...prev, newStatus]);
      return newStatus;
    },
    [persist]
  );

  const deleteStatus = useCallback(
    (id: string) => {
      const status = statuses.find((s) => s.id === id);
      if (status?.isDefault) return;
      persist((prev) => prev.filter((s) => s.id !== id));
    },
    [statuses, persist]
  );

  return { statuses, createStatus, deleteStatus };
}
