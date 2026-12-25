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
