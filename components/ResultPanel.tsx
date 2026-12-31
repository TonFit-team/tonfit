"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Category, ConvertRequest } from "@/types";

type Props = {
  /** 사용자가 처음 입력한 원문 */
  message: string;
  category: Category | null;
  result: string;
  onResultChange: (result: string) => void;
};

const QUICK_REQUESTS = ["더 짧게", "덜 딱딱하게", "더 공손하게"];

const BUTTON_CLASS =
  "cursor-pointer rounded-xl border border-line bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-muted disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line";

export default function ResultPanel({
  message,
  category,
  result,
  onResultChange,
}: Props) {
  const [customRequest, setCustomRequest] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedText, setCopiedText] = useState("");
  const copyTimer = useRef<number | undefined>(undefined);
  // 요청 중에 바깥에서 결과가 바뀌었는지 확인할 때 씁니다.
  const latestResult = useRef(result);

  useEffect(() => {
    latestResult.current = result;
  }, [result]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(result);
      setError("");
      setCopiedText(result);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopiedText(""), 1500);
    } catch {
      setError("복사하지 못했어요. 글을 길게 눌러 직접 복사해 주세요.");
    }
  }

  async function revise(request: string) {
    if (!category || isLoading) return;
    const previousResult = result;
    setIsLoading(true);
    setError("");

    const body: ConvertRequest = {
      message,
      category: {
        name: category.name,
        description: category.description,
        casualSpelling: category.casualSpelling,
      },
      revision: { previousResult, instruction: request },
    };

    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      // Vercel 이 호출 횟수를 넘겨 막으면 본문이 JSON 이 아닐 수 있어 먼저 확인합니다.
      const data: { result?: string; error?: string } =
        response.status === 429
          ? { error: "지금 요청이 많아요. 잠시 후 다시 시도해 주세요." }
          : await response.json();
      // 그사이에 새로 변환했다면 늦게 온 응답은 버립니다.
      if (latestResult.current !== previousResult) return;

      if (!response.ok || !data.result) {
        setError(data.error || "수정하지 못했어요. 다시 시도해 주세요.");
        return;
      }
      onResultChange(data.result);
      setCustomRequest("");
    } catch {
      setError("연결에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const request = customRequest.trim();
    if (request) revise(request);
  }

  const disabled = isLoading || !category;

  return (
    <section className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-primary">바꾼 말</h2>
        {result && (
          <button type="button" onClick={copy} className={`-my-2.5 ${BUTTON_CLASS}`}>
            <span aria-live="polite">
              {copiedText === result ? "복사됨" : "복사"}
            </span>
          </button>
        )}
      </div>

      {!result ? (
        <p className="mt-3 text-muted">
          메시지를 입력하고 받는 사람을 고른 뒤 변환하면 여기에 결과가 나와요.
        </p>
      ) : (
        <>
          <p
            aria-busy={isLoading}
            className={`mt-3 flex-1 text-lg whitespace-pre-wrap ${
              isLoading ? "opacity-50" : ""
            }`}
          >
            {result}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {QUICK_REQUESTS.map((request) => (
              <button
                key={request}
                type="button"
                disabled={disabled}
                onClick={() => revise(request)}
                className={BUTTON_CLASS}
              >
                {request}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
            <input
              type="text"
              value={customRequest}
              onChange={(event) => setCustomRequest(event.target.value)}
              disabled={disabled}
              aria-label="추가 수정 요청"
              placeholder="예: 이모티콘 넣어 줘"
              // 16px 보다 작으면 iOS 에서 입력할 때 화면이 확대됩니다.
              className="min-w-0 flex-1 rounded-xl border border-line bg-card px-4 py-2 text-base disabled:opacity-40"
            />
            <button
              type="submit"
              disabled={disabled || !customRequest.trim()}
              className={`shrink-0 ${BUTTON_CLASS}`}
            >
              수정
            </button>
          </form>

          {isLoading && (
            <p role="status" className="mt-2 text-sm text-muted">
              고치는 중이에요…
            </p>
          )}
        </>
      )}

      {error && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </section>
  );
}
