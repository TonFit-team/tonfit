"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Category, ConvertRequest } from "@/types";

type Props = {
  category: Category | null;
  /** 첫 변환에 성공하면 원문, 변환에 쓴 카테고리, 결과를 함께 알려 줍니다. */
  onConverted: (message: string, category: Category, result: string) => void;
};

// app/api/convert/route.ts 의 MAX_MESSAGE 와 같은 값이어야 합니다.
const MAX_MESSAGE = 500;

export default function InputSection({ category, onConverted }: Props) {
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  // 버튼이 화면에서 잠기기 전에 연달아 눌러도 요청이 한 번만 가게 합니다.
  const isSending = useRef(false);

  const message = text.trim();
  const canConvert = message !== "" && category !== null && !isLoading;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message || !category || isSending.current) return;
    isSending.current = true;
    setIsLoading(true);
    setError("");

    const body: ConvertRequest = {
      message,
      category: {
        name: category.name,
        description: category.description,
        casualSpelling: category.casualSpelling,
      },
    };

    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data: { result?: string; error?: string } = await response.json();

      if (!response.ok || !data.result) {
        setError(data.error || "변환하지 못했어요. 다시 시도해 주세요.");
        return;
      }
      onConverted(message, category, data.result);
    } catch {
      setError("연결에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      isSending.current = false;
      setIsLoading(false);
    }
  }

  return (
    <section className="flex h-full flex-col">
      <h2 className="text-sm font-semibold text-muted">
        <label htmlFor="message">내가 쓴 말</label>
      </h2>
      <form onSubmit={handleSubmit} className="mt-3 flex flex-1 flex-col">
        <textarea
          id="message"
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={MAX_MESSAGE}
          rows={5}
          placeholder="예: 내일 회의 못 가"
          className="w-full flex-1 resize-none rounded-xl border border-line bg-background px-4 py-3 text-lg"
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-sm text-muted">
            {text.length}/{MAX_MESSAGE}
          </span>
          <button
            type="submit"
            disabled={!canConvert}
            className="cursor-pointer rounded-xl bg-primary px-5 py-2.5 text-[15px] font-semibold text-on-primary hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isLoading ? "바꾸는 중…" : "변환하기"}
          </button>
        </div>
      </form>

      {message && !category && (
        <p className="mt-2 text-sm text-muted">받는 사람을 골라 주세요.</p>
      )}
      {isLoading && (
        <p role="status" className="mt-2 text-sm text-muted">
          말투를 바꾸는 중이에요…
        </p>
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </section>
  );
}
