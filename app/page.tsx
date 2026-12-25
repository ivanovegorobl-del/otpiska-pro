"use client";
import { useState } from "react";
import Link from "next/link";
import { SERVICES } from "./data/services";

const CATEGORIES = ["Все", "Экосистемы и банки", "Кино и музыка", "Нейросети и софт", "Книги и соцсети"];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Все");

  const filtered = SERVICES.filter((s) => {
    const matchesCat = category === "Все" || s.category === category;
    const matchesQuery =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Как отменить любую подписку без лишних поисков
          </h1>
          <p className="text-sm sm:text-base text-zinc-400">
            Прямые ссылки на страницу отключения, пошаговая шпаргалка и кнопка напоминания в календарь или Telegram за 1 день до списания. Без регистрации и привязки банковских карт.
          </p>
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Введите название сервиса (например: Яндекс Плюс, Иви, СберПрайм, ChatGPT)..."
          className="w-full px-4 py-3.5 rounded-xl bg-zinc-950 border border-zinc-700 focus:border-emerald-500 outline-none text-white text-sm sm:text-base"
        />

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm transition ${
                category === cat
                  ? "bg-emerald-500 text-zinc-950 font-semibold"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((service) => (
          <Link
            key={service.slug}
            href={`/service/${service.slug}`}
            className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/60 transition flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="text-xs text-emerald-400 mb-1">{service.category}</div>
              <h2 className="text-lg font-bold text-white">{service.name}</h2>
              <div className="text-xs text-zinc-400 mt-1">Обычная цена: {service.priceInfo}</div>
            </div>
            <div className="text-sm font-medium text-emerald-400">
              Перейти к отмене →
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full text-center py-10 text-zinc-400">
            Сервис по вашему запросу не найден. Попробуйте ввести другое название.
          </div>
        )}
      </section>

      <section id="faq" className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 space-y-4 text-sm text-zinc-400">
        <h2 className="text-lg font-semibold text-zinc-200">Зачем нужен навигатор Отписка.Про и как им пользоваться</h2>
        <div className="space-y-3">
          <div>
            <h3 className="font-medium text-zinc-200">1. Прямая ссылка вместо поиска по настройкам</h3>
            <p>Многие сервисы прячут кнопку отключения автопродления глубоко в личном кабинете. Мы собрали прямые ссылки на разделы управления подписками.</p>
          </div>
          <div>
            <h3 className="font-medium text-zinc-200">2. Напоминание о конце пробного периода</h3>
            <p>На странице любого сервиса можно выбрать дату следующего списания и в 1 клик добавить напоминание в Google Календарь или перейти в Telegram-бота.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
