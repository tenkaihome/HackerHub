
"use client";
import { Heart, Moon, Sun, Home, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Topbar({ onOpenDonate }: { onOpenDonate: () => void, onToggleSidebar?: ()=>void }) {
  const pathname = usePathname();
  const toggleTheme = () => document.documentElement.classList.toggle('dark');
  
  const tools = [
    { title: "DateTime", href: "/" },
    { title: "Base Converter", href: "/integer-base-converter" },
    { title: "Roman", href: "/roman-numeral-converter" },
    { title: "Base64 Str", href: "/base64-string-converter" },
    { title: "Base64 File", href: "/base64-file-converter" },
  ];

  return (
    <header className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-[#0d1117]/80 backdrop-blur-md px-6 py-4 sticky top-0 z-20">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
            <span className="font-black text-xl text-fuchsia-600 tracking-tight">HackerHub</span>
        </div>
        <nav className="hidden md:flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/50 p-1 rounded-full">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${pathname === t.href ? 'bg-white dark:bg-zinc-700 shadow-sm text-fuchsia-600 dark:text-fuchsia-400' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50'}`}>
              {t.title}
            </Link>
          ))}
          <div className="relative group px-4 py-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 cursor-pointer flex items-center gap-1">
             More <ChevronDown className="h-4 w-4" />
             <div className="absolute top-full mt-2 left-0 w-48 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all p-2 flex flex-col gap-1">
                <Link href="/color-converter" className="px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">Color</Link>
                <Link href="/case-converter" className="px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">Case</Link>
                <Link href="/nato-alphabet" className="px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">NATO</Link>
                <Link href="/ascii-binary" className="px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">ASCII Binary</Link>
                <Link href="/text-to-unicode" className="px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">Unicode</Link>
             </div>
          </div>
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={toggleTheme} className="p-2 text-zinc-500 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
          <Sun className="h-5 w-5 hidden dark:block" />
          <Moon className="h-5 w-5 block dark:hidden" />
        </button>
        <button onClick={onOpenDonate} className="flex items-center gap-2 rounded-full bg-fuchsia-500 hover:bg-fuchsia-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:scale-105">
          Support us <Heart className="h-4 w-4 fill-current" />
        </button>
      </div>
    </header>
  );
}
