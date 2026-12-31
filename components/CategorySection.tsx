import { useState } from "react";
import CategoryForm from "@/components/CategoryForm";
import { defaultCategories } from "@/data/defaultCategories";
import {
  useCustomCategories,
  type CategoryInput,
} from "@/hooks/useCustomCategories";
import type { Category } from "@/types";

type Props = {
  selected: Category | null;
  /** 선택 중인 카테고리를 삭제하면 null 을 보냅니다. */
  onSelect: (category: Category | null) => void;
};

export default function CategorySection({ selected, onSelect }: Props) {
  const { customCategories, addCategory, updateCategory, removeCategory } =
    useCustomCategories();
  const [formMode, setFormMode] = useState<"closed" | "add" | "edit">("closed");

  const categories = [...defaultCategories, ...customCategories];
  const editing = formMode === "edit" ? selected : null;

  function handleSelect(category: Category) {
    onSelect(category);
    setFormMode("closed");
  }

  function handleSubmit(input: CategoryInput) {
    const saved = editing
      ? updateCategory(editing.id, input)
      : addCategory(input);
    if (!saved) return false;
    handleSelect(saved);
    return true;
  }

  function handleRemove(category: Category) {
    if (!window.confirm(`'${category.name}' 카테고리를 삭제할까요?`)) return;
    if (!removeCategory(category.id)) {
      window.alert("삭제하지 못했어요. 브라우저 저장 공간 설정을 확인해 주세요.");
      return;
    }
    onSelect(null);
    setFormMode("closed");
  }

  return (
    <section className="rounded-lg border p-4">
      <h2 className="font-semibold">받는 사람</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {categories.map((category) => {
          const isSelected = category.id === selected?.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelect(category)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors ${
                isSelected
                  ? "border-foreground bg-foreground text-background"
                  : "border-foreground/20 hover:border-foreground/60"
              }`}
            >
              {category.name}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setFormMode("add")}
          className="cursor-pointer rounded-full border border-dashed border-foreground/40 px-4 py-2 text-sm hover:border-foreground"
        >
          + 추가
        </button>
      </div>

      {formMode === "closed" ? (
        <div className="mt-3 flex items-start justify-between gap-4 text-sm">
          <p
            className="min-w-0 break-words whitespace-pre-line opacity-70"
            aria-live="polite"
          >
            {selected
              ? selected.description
              : "메시지를 받을 사람을 골라 주세요."}
          </p>
          {selected && !selected.isDefault && (
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => setFormMode("edit")}
                className="cursor-pointer underline"
              >
                수정
              </button>
              <button
                type="button"
                onClick={() => handleRemove(selected)}
                className="cursor-pointer text-red-500 underline"
              >
                삭제
              </button>
            </div>
          )}
        </div>
      ) : (
        <CategoryForm
          key={editing?.id ?? "add"}
          initial={editing ?? undefined}
          usedNames={categories
            .filter((c) => c.id !== editing?.id)
            .map((c) => c.name)}
          onSubmit={handleSubmit}
          onCancel={() => setFormMode("closed")}
        />
      )}
    </section>
  );
}
