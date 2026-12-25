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
