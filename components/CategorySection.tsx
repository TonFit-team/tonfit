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
    <section>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        누구에게 보낼 말인가요?
      </h1>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const isSelected = category.id === selected?.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelect(category)}
              className={`cursor-pointer rounded-xl border px-4 py-2.5 text-[15px] font-semibold transition-colors ${
                isSelected
                  ? "border-primary bg-primary-soft text-primary"
                  : "border-line bg-card hover:border-muted"
              }`}
            >
              {category.name}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setFormMode("add")}
          className="cursor-pointer px-3 py-2.5 text-[15px] font-semibold text-muted hover:text-foreground"
        >
          + 추가
        </button>
        {selected && !selected.isDefault && formMode === "closed" && (
          <div className="flex text-sm font-semibold">
            <button
              type="button"
              onClick={() => setFormMode("edit")}
              className="cursor-pointer px-2 py-2.5 text-muted hover:text-foreground"
            >
              수정
            </button>
            <button
              type="button"
              onClick={() => handleRemove(selected)}
              className="cursor-pointer px-2 py-2.5 text-danger hover:opacity-70"
            >
              삭제
            </button>
          </div>
        )}
      </div>

      {formMode !== "closed" && (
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
