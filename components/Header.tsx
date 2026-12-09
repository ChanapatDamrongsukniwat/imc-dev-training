import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Header() {
  const appName = process.env.APP_NAME || "IMC Training";
  return (
    <header className="border-b-4 border-brand bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <GraduationCap className="size-6 text-brand" />
          {appName}
        </Link>
        <nav className="text-sm text-white/80">
          <Link href="/admin" className="hover:text-white">
            ผู้ดูแล
          </Link>
        </nav>
      </div>
    </header>
  );
}
