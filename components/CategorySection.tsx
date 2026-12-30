import { defaultCategories } from "@/data/defaultCategories";
import type { Category } from "@/types";

type Props = {
  selected: Category | null;
  onSelect: (category: Category) => void;
};

// TODO(2번 카테고리): 커스텀 추가/수정/삭제, localStorage 저장
export default function CategorySection({ selected, onSelect }: Props) {
  return (
    <section className="rounded-lg border p-4">
      <h2 className="font-semibold">받는 사람</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {defaultCategories.map((category) => {
          const isSelected = category.id === selected?.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(category)}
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
      </div>
      <p className="mt-3 text-sm opacity-70" aria-live="polite">
        {selected ? selected.description : "메시지를 받을 사람을 골라 주세요."}
      </p>
    </section>
  );
}
