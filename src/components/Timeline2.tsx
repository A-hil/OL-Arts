"use client"

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";

const ITEMS = [
  {
    year: "2023",
    title: "Начало пути",
    description: "Первые работы и поиск собственного стиля.",
    color: "bg-amber-200",
  },
  {
    year: "2024",
    title: "Новые техники",
    description: "Эксперименты с фактурой и многослойностью.",
    color: "bg-emerald-200",
  },
  {
    year: "2025",
    title: "Выставки и серии",
    description: "Формирование полноценных коллекций.",
    color: "bg-sky-200",
  },
];

export default function Timeline2() {
  // 1. Ссылка на весь блок, внутри которого считается прогресс скролла
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // 2. Отслеживаем прогресс прокрутки containerRef от 0 до 1
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 3. Превращаем прогресс 0..1 в высоту полоски индикатора (0% -> 100%)
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // 4. Вычисляем активный индекс только при смене шага
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const step = 1 / ITEMS.length;
    const nextIndex = Math.min(
      ITEMS.length - 1,
      Math.floor(latest / step)
    );
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  });

  return (
    <section ref={containerRef} className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        
        {/* ЛЕВАЯ КОЛОНКА: закрепляется через sticky */}
        <div className="md:sticky md:top-28 md:h-[420px]">
          <div className="relative flex h-full w-full items-center justify-center rounded-2xl border p-8 shadow-sm transition-colors duration-500">
            {/* Сюда подставляется картинка или контент активного шага */}
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className={`flex h-full w-full flex-col justify-between rounded-xl p-6 ${ITEMS[activeIndex].color}`}
            >
              <span className="text-sm font-medium uppercase tracking-wider opacity-70">
                Этап {activeIndex + 1} / {ITEMS.length}
              </span>
              <div>
                <div className="text-4xl font-bold">{ITEMS[activeIndex].year}</div>
                <div className="mt-2 text-xl font-semibold">
                  {ITEMS[activeIndex].title}
                </div>
              </div>
            </motion.div>

            {/* Вертикальная полоска прогресса сбоку */}
            <div className="absolute -right-4 top-0 h-full w-1 overflow-hidden rounded-full bg-neutral-200">
              <motion.div
                style={{ height: progressHeight }}
                className="w-full bg-neutral-900"
              />
            </div>
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА: длинный скролл, который двигает прогресс */}
        <div className="flex flex-col gap-32 py-12">
          {ITEMS.map((item, idx) => (
            <div
              key={item.year}
              className={`min-h-[50vh] transition-opacity duration-300 ${
                idx === activeIndex ? "opacity-100" : "opacity-40"
              }`}
            >
              <span className="text-sm font-semibold text-neutral-500">
                {item.year}
              </span>
              <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
              <p className="mt-4 text-neutral-600">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}