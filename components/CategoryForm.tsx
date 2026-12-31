import { useState } from "react";
import type { CategoryInput } from "@/hooks/useCustomCategories";

type Props = {
  initial?: CategoryInput;
  /** 이미 쓰고 있는 이름 (수정 중인 카테고리 자신은 제외) */
  usedNames: string[];
  /** 저장하지 못하면 false 를 돌려줍니다. */
  onSubmit: (input: CategoryInput) => boolean;
  onCancel: () => void;
};

const normalize = (name: string) => name.replace(/\s/g, "").toLowerCase();

export default function CategoryForm({
  initial,
  usedNames,
  onSubmit,
  onCancel,
}: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const input = { name: name.trim(), description: description.trim() };

    if (!input.name) return setError("이름을 입력해 주세요.");
    if (usedNames.some((used) => normalize(used) === normalize(input.name)))
      return setError("이미 있는 이름이에요.");
    if (!input.description) return setError("말투 설명을 입력해 주세요.");
    if (!onSubmit(input))
      setError("저장하지 못했어요. 브라우저 저장 공간 설정을 확인해 주세요.");
  }

  const fieldClass =
    "rounded-lg border border-line bg-background px-3 py-2 text-base font-normal text-foreground";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 flex flex-col gap-4 rounded-2xl border border-line bg-card p-5"
    >
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-muted">
        이름
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={20}
          placeholder="예: 동아리 선배"
          className={fieldClass}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-muted">
        말투 설명
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={200}
          rows={3}
          placeholder="예: 친근하지만 예의 있는 존댓말. 너무 딱딱하지 않게."
          className={fieldClass}
        />
      </label>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2 text-[15px] font-semibold">
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer px-4 py-2 text-muted hover:text-foreground"
        >
          취소
        </button>
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-primary px-4 py-2 text-on-primary hover:opacity-90"
        >
          저장
        </button>
      </div>
    </form>
  );
}
