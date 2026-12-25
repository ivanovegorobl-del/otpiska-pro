import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Отписка.Про — Как отменить любую подписку в 1 клик + напоминалка",
  description: "Прямые ссылки на отмену подписок (Яндекс Плюс, Кинопоиск, СберПрайм, Иви, Wink, Ozon, ChatGPT), пошаговые инструкции и быстрое напоминание в календарь или Telegram.",
  verification: {
    yandex: "b31b7321031d9e73",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 antialiased">
        <header className="border-b border-zinc-800 bg-zinc-900/70 backdrop-blur sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <Link href="/" className="font-bold text-lg tracking-tight text-emerald-400">
              🛡️ Отписка.Про
            </Link>
            <nav className="flex gap-3 text-sm text-zinc-300">
              <Link href="/" className="hover:text-white transition">Все сервисы</Link>
              <Link href="/#faq" className="hover:text-white transition">Как это работает</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
          Отписка.Про — независимый навигатор отмены платных подписок и напоминаний без привязки карт
        </footer>
      </body>
    </html>
  );
}
