"use client";

import { useState } from "react";
import CategorySection from "@/components/CategorySection";
import InputSection from "@/components/InputSection";
import ResultPanel from "@/components/ResultPanel";
import type { Category } from "@/types";

export default function Home() {
  const [category, setCategory] = useState<Category | null>(null);
  const [message, setMessage] = useState("");
  // 변환한 뒤에 받는 사람을 바꿔도 추가 수정은 변환할 때의 말투로 합니다.
  const [convertedCategory, setConvertedCategory] = useState<Category | null>(
    null,
  );
  const [result, setResult] = useState("");

  return (
    <main className="mx-auto w-full max-w-[992px] px-4 pt-6 pb-28 sm:pt-10">
      <CategorySection selected={category} onSelect={setCategory} />

      <div className="mt-6 grid overflow-hidden rounded-3xl border border-line bg-card shadow-lg shadow-black/5 md:min-h-[340px] md:grid-cols-2">
        <div className="min-h-52 min-w-0 p-6">
          <InputSection
            category={category}
            onConverted={(message, category, result) => {
              setMessage(message);
              setConvertedCategory(category);
              setResult(result);
            }}
          />
        </div>
        <div className="min-h-52 min-w-0 border-t border-line bg-card-alt p-6 md:border-t-0 md:border-l">
          <ResultPanel
            message={message}
            category={convertedCategory}
            result={result}
            onResultChange={setResult}
          />
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-8 text-sm whitespace-pre-line text-muted"
      >
        {category ? (
          <>
            <strong className="text-foreground">{category.name}</strong> 말투:{" "}
            {category.description}
          </>
        ) : (
          "메시지를 받을 사람을 골라 주세요."
        )}
      </p>
    </main>
  );
}
