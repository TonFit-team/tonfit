import Image from "next/image";

export default function Header() {
  return (
    <header className="mx-auto w-full max-w-[992px] px-4 py-5">
      <Image
        src="/tonfit-logo.svg"
        alt="톤핏"
        width={108}
        height={34}
        priority
        className="dark:hidden"
      />
      <Image
        src="/tonfit-logo-dark.svg"
        alt="톤핏"
        width={108}
        height={34}
        priority
        className="hidden dark:block"
      />
    </header>
  );
}
