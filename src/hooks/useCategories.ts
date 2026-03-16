"use client";

import { useState, useEffect, useCallback } from "react";
import { Category } from "@/types";

const STORAGE_KEY = "zennotes_categories";

const defaultCategories: Category[] = [
  { id: "cat_personal", name: "Personal", emoji: "🌿", color: "#10b981" },
  { id: "cat_work", name: "Work", emoji: "💼", color: "#6366f1" },
  { id: "cat_ideas", name: "Ideas", emoji: "💡", color: "#f59e0b" },
];

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      setCategories(stored ? JSON.parse(stored) : defaultCategories);
      if (!stored)
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(defaultCategories)
        );
    } catch {
      setCategories(defaultCategories);
    }
  }, []);

  const persist = useCallback((updater: (prev: Category[]) => Category[]) => {
    setCategories((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error("Failed to persist categories:", e);
      }
      return next;
    });
  }, []);

  const createCategory = useCallback(
    (name: string, emoji: string, color: string) => {
      const newCat: Category = {
        id: `cat_${Date.now()}`,
        name,
        emoji,
        color,
      };
      persist((prev) => [...prev, newCat]);
      return newCat;
    },
    [persist]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      persist((prev) => prev.filter((c) => c.id !== id));
    },
    [persist]
  );

  return { categories, createCategory, deleteCategory };
}
