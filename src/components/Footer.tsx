import Link from 'next/link'
import Image from 'next/image'
import { LockKeyhole } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1C1B1F] px-5 py-8 sm:px-6 sm:py-9">
      <div className="mx-auto grid max-w-4xl grid-cols-1 justify-items-center gap-y-6 text-center md:grid-cols-2 md:justify-items-stretch md:gap-x-8 md:text-left lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:items-center lg:gap-x-8">
          <div className="flex min-w-0 items-center gap-3 md:justify-self-start">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C1694F]">
              <span className="font-serif text-white font-bold text-sm">OL</span>
            </div>
            <div className="min-w-0">
              <p className="font-serif font-bold text-white text-sm">OL-art</p>
              <p className="max-w-[240px] text-[#79747E] text-[10px] leading-4 tracking-wider uppercase">Арт-мастерская • одежда и искусство</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-self-end lg:justify-self-start">
            {[
              { name: 'Instagram', href: 'https://instagram.com' },
              { name: 'Telegram', href: 'https://t.me/ninoberidze_art' },
              { name: 'Эл. почта', href: 'mailto:nino@beridze.art' },
            ].map((item) => (
              <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-[#79747E] text-xs transition-colors hover:text-[#C1694F]">
                {item.name}
              </a>
            ))}
          </div>

          <a
            href="https://t.me/Sanchoezzz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-white/5 py-2 pl-2 pr-5 transition-colors hover:bg-white/10 md:justify-self-start lg:justify-self-auto"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C1694F]/20 text-[#D98A72]">
              <Image width={40} height={40} alt="Логотип" className="w-full h-full rounded-full object-cover" src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSB5XrtG-gqfQyXTQADZCRbpOloOXLVUXaYRyyf1DRoqXst3oSK"></Image>
            </span>
            <span className="text-left">
              <span className="block text-[10px] uppercase tracking-wider text-[#79747E]">Разработчик</span>
              <span className="block text-xs font-medium text-white">Khilkevich Александр</span>
            </span>
          </a>

          <Link
            href="/login"
            aria-label="Открыть панель администратора"
            title="Панель администратора"
            className="rounded-full p-2 text-[#C1694F]/60 transition-colors hover:bg-[#C1694F]/10 hover:text-[#C1694F] md:justify-self-end"
          >
            <LockKeyhole size={16} aria-hidden="true" />
          </Link>
      </div>
    </footer>
  )
}