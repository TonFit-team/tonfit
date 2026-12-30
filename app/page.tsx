import CategorySection from "@/components/CategorySection";
import InputSection from "@/components/InputSection";
import ResultSection from "@/components/ResultSection";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-6">
      <header>
        <h1 className="text-2xl font-bold">톤핏</h1>
        <p className="opacity-70">받는 사람에 맞는 말투로 바꿔 드려요.</p>
      </header>
      <InputSection />
      <CategorySection />
      <ResultSection />
    </main>
  );
}
