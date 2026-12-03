import Link from 'next/link'
import { ArrowLeft, Inbox } from 'lucide-react'

const messages = [
  {
    name: 'Анна Смирнова',
    email: 'anna@example.com',
    theme: 'Покупка работы',
    date: '3 декабря 2026, 14:25',
    status: 'Новое',
    message: 'Здравствуйте! Подскажите, пожалуйста, доступна ли работа из галереи и возможна ли доставка?',
  },
  {
    name: 'Михаил Орлов',
    email: 'm.orlov@example.com',
    theme: 'Мастер-класс',
    date: '3 декабря 2026, 11:10',
    status: 'Новое',
    message: 'Хотел бы записаться на ближайший мастер-класс. Есть ли свободные места на выходных?',
  },
  {
    name: 'Елена Волкова',
    email: 'elena.v@example.com',
    theme: 'Индивидуальный заказ',
    date: '2 декабря 2026, 16:40',
    status: 'Прочитано',
    message: 'Интересует создание панно по индивидуальным размерам. Подскажите ориентировочные сроки.',
  },
]

export default function IncomingMessagesPage() {
  const unreadCount = messages.filter((message) => message.status === 'Новое').length

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#242522]">
      <header className="border-b border-[#e7e7e2] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="На главную">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#a65c46] font-serif text-sm font-bold text-white">N</span>
            <span className="text-sm font-semibold tracking-wide">
              OL ARTS <span className="ml-2 font-normal text-[#92938d]">/ Администрирование</span>
            </span>
          </Link>
          <Link href="/" className="text-sm text-[#62635d] transition-colors hover:text-[#a65c46]">
            Открыть сайт
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        <Link
          href="/Admin-page/services"
          className="inline-flex items-center gap-2 text-sm text-[#62635d] transition-colors hover:text-[#a65c46]"
        >
          <ArrowLeft size={16} />
          Все разделы
        </Link>

        <div className="mt-8 flex items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Входящие сообщения</h1>
          </div>
          <Inbox className="mb-1 hidden text-[#a65c46] sm:block" size={28} strokeWidth={1.6} />
        </div>

        <section aria-label="Сводка сообщений" className="mt-8 grid grid-cols-2 border-y border-[#e3e3dd] bg-white sm:grid-cols-2">
          <div className="border-r border-[#e3e3dd] px-5 py-4 sm:px-6">
            <p className="text-xs text-[#85867f]">Всего сообщений</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{messages.length}</p>
          </div>
          <div className="px-5 py-4 sm:border-r sm:border-[#e3e3dd] sm:px-6">
            <p className="text-xs text-[#85867f]">Новых</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{unreadCount}</p>
          </div>
        </section>

        <section aria-label="Список входящих сообщений" className="mt-8">
          <h2 className="mb-4 text-sm font-semibold">Последние обращения</h2>
          <div className="overflow-hidden rounded-md border border-[#e3e3dd] bg-white">
            {messages.map((message, index) => (
              <article
                key={`${message.email}-${message.date}`}
                className={`px-5 py-5 sm:px-6 ${index > 0 ? 'border-t border-[#e9e9e4]' : ''}`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold">{message.name}</h3>
                      <span className={`rounded px-2 py-1 text-xs ${message.status === 'Новое' ? 'bg-[#fbf0ec] text-[#a65c46]' : 'bg-[#f1f1ed] text-[#777871]'}`}>
                        {message.status}
                      </span>
                    </div>
                    <a href={`mailto:${message.email}`} className="mt-1 inline-block text-sm text-[#777871] hover:text-[#a65c46]">
                      {message.email}
                    </a>
                  </div>
                  <time className="text-xs text-[#85867f]">{message.date}</time>
                </div>
                <p className="mt-4 text-xs font-medium uppercase tracking-wide text-[#8b6b5e]">{message.theme}</p>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-[#4f504a]">{message.message}</p>
              </article>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#85867f]">Показаны примеры статической верстки.</p>
        </section>
      </div>
    </main>
  )
}
