"use client";
import { useState } from "react";

export default function ReminderWidget({
  serviceName,
  cancelUrl,
}: {
  serviceName: string;
  cancelUrl: string;
}) {
  const defaultDate = new Date(Date.now() + 6 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  const [date, setDate] = useState(defaultDate);

  const getGoogleCalendarUrl = () => {
    const cleanDate = date.replace(/-/g, "");
    const title = encodeURIComponent(`Отменить подписку: ${serviceName}`);
    const details = encodeURIComponent(
      `Заканчивается пробный или оплаченный период ${serviceName}.\nПрямая ссылка на отмену: ${cancelUrl}`
    );
    return `https://google.com{title}&dates=${cleanDate}/${cleanDate}&details=${details}`;
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold text-base text-white">
          ⏰ Напомнить отменить позже (по желанию)
        </h3>
        <p className="text-xs text-zinc-400">
          Оформили пробный период? Выберите дату, когда нужно отключить автопродление, и сохраните напоминание в 1 клик:
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
        <label className="space-y-1 text-xs text-zinc-400 flex-1">
          <span>Дата напоминания</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-sm"
          />
        </label>

        <a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium text-center transition"
        >
          📅 В Google Календарь
        </a>

        <a
          href="https://t.me"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-xl bg-sky-500/15 border border-sky-500/40 hover:bg-sky-500/25 text-sky-300 text-sm font-medium text-center transition"
        >
          ✈️ Напомнить в Telegram
        </a>
      </div>
    </div>
  );
}
Используйте код с осторожностью.

Файл 5: Шаблон SEO-страницы под каждую подписку (app/service/[slug]/page.tsx)

(Сам генерирует все 12 страниц при сборке сайта с уникальными заголовками для Яндекса и Google).
• Имя файла: app/service/[slug]/page.tsx
• Код:
tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "../../data/services";
import ReminderWidget from "../../components/ReminderWidget";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `Как отменить подписку ${service.name} — прямая ссылка и инструкция`,
    description: `Пошаговая инструкция, как отключить автопродление и отменить подписку ${service.name} за 1 минуту. Прямая ссылка на личный кабинет и напоминание об отмене.`,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link href="/" className="inline-block text-sm text-zinc-400 hover:text-white transition">
        ← Назад ко всем подпискам
      </Link>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="text-xs px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-400">
            {service.category}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold pt-1">
            Как отменить подписку {service.name}
          </h1>
          <p className="text-sm text-zinc-400">
            Стоимость тарифа: {service.priceInfo} • Отмена занимает около 1 минуты
          </p>
        </div>

        <a
          href={service.cancelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-4 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-center text-base sm:text-lg shadow-lg transition"
        >
          Перейти на страницу отмены {service.name} ↗
        </a>

        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-semibold">Пошаговая инструкция:</h2>
          <ol className="space-y-2.5 text-sm sm:text-base text-zinc-300 list-decimal list-inside">
            {service.steps.map((step, index) => (
              <li key={index} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </div>

        {service.note && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-sm text-amber-200">
            💡 <strong>Важно:</strong> {service.note}
          </div>
        )}

        <ReminderWidget serviceName={service.name} cancelUrl={service.cancelUrl} />
      </div>
    </div>
  );
}
