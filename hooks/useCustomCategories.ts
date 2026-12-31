import { useMemo, useSyncExternalStore } from "react";
import type { Category } from "@/types";

const STORAGE_KEY = "tonfit:custom-categories";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // 다른 탭에서 바뀐 내용도 반영합니다.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readRaw(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** 저장된 값이 깨져 있어도 화면이 멈추지 않도록 올바른 항목만 골라냅니다. */
function parse(raw: string | null): Category[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (c) =>
          typeof c?.id === "string" &&
          typeof c?.name === "string" &&
          typeof c?.description === "string",
      )
      .map((c) => ({
        id: c.id,
        name: c.name,
        description: c.description,
        isDefault: false,
      }));
  } catch {
    return [];
  }
}

/** 저장에 성공하면 true (저장 공간이 막혀 있거나 가득 차면 false) */
function save(categories: Category[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

export type CategoryInput = Pick<Category, "name" | "description">;

/** 사용자가 직접 만든 카테고리를 localStorage 에 저장하고 관리합니다. */
export function useCustomCategories() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const customCategories = useMemo(() => parse(raw), [raw]);

  /** 저장하지 못하면 null 을 돌려줍니다. */
  function addCategory(input: CategoryInput): Category | null {
    const category: Category = {
      id: `custom-${Date.now()}`,
      ...input,
      isDefault: false,
    };
    return save([...parse(readRaw()), category]) ? category : null;
  }

  function updateCategory(id: string, input: CategoryInput): Category | null {
    const category: Category = { id, ...input, isDefault: false };
    const next = parse(readRaw()).map((c) => (c.id === id ? category : c));
    return save(next) ? category : null;
  }

  function removeCategory(id: string): boolean {
    return save(parse(readRaw()).filter((c) => c.id !== id));
  }

  return { customCategories, addCategory, updateCategory, removeCategory };
}
