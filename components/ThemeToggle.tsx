"use client";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("tonfit:theme", next);
  } catch {
    // 저장하지 못해도 지금 화면에는 적용됩니다.
  }
}

// 서버는 화면 모드를 알 수 없어서, 두 아이콘을 모두 그려 두고 CSS 로 하나만 보여 줍니다.
export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="fixed right-5 bottom-5 z-10 flex size-14 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-muted shadow-lg shadow-black/10 transition-colors hover:text-primary sm:right-8 sm:bottom-8"
    >
      <span className="dark:hidden">
        <span className="sr-only">어둡게 보기</span>
        <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-current">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      </span>
      <span className="hidden dark:inline">
        <span className="sr-only">밝게 보기</span>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-6 fill-current stroke-current stroke-2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </span>
    </button>
  );
}
