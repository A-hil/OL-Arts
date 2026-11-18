import { PrismaClient } from '../../../../generated/prisma/client';
import { PrismaNeon } from '@prisma/adapter-neon';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL не задана');
}

const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({adapter});

async function getGalleryData() {
  await prisma.gallery.createMany({
    data: [
      {
        title: 'Sora — (handmade) панно из многослойной хлопковой бумаги',
        category: 'Бумажная пластика',
        description: 'Воздушная композиция из вручную сформованных бумажных волн в оттенках топлёного молока.',
        price: 12800,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=800&q=80',
        year: 2026,
      },
      {
        title: 'Ame — (handmade) каскад лепестков из дизайнерской бумаги',
        category: 'Бумажная пластика',
        description: 'Многослойные бумажные лепестки создают мягкую игру света и деликатную глубину.',
        price: 16200,
        status: ['Зарезервировано'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
        year: 2025,
      },
      {
        title: 'Kumo — квиллинг-скульптура «Облака»',
        category: 'Бумажная пластика',
        description: 'Тонкие бумажные ленты собраны в скульптурную композицию с плавным ритмом завитков.',
        price: 8900,
        status: ['Продано'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=800&q=80',
        year: 2024,
      },
      {
        title: 'Shiro — многослойная бумажная композиция «Тишина»',
        category: 'Бумажная пластика',
        description: 'Минималистичные складки из плотной хлопковой бумаги собраны вручную в рельефное панно.',
        price: 14500,
        status: ['В наличии'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=80',
        year: 2026,
      },
      {
        title: 'Kuro — объёмный барельеф горной сосны',
        category: 'Ботанический барельеф',
        description: 'Графичная сосна-бонсай с вручную проработанной кроной на тёплом фактурном основании.',
        price: 22500,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
        year: 2026,
      },
      {
        title: 'Sakura — (handmade) рельефная ветвь цветущей сакуры',
        category: 'Ботанический барельеф',
        description: 'Тонкие ветви и бумажные соцветия создают камерный настенный рельеф в природной палитре.',
        price: 18900,
        status: ['Зарезервировано'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=800&q=80',
        year: 2025,
      },
      {
        title: 'Mori — барельеф с ритмом лесных листьев',
        category: 'Ботанический барельеф',
        description: 'Объёмные листья с разной глубиной рельефа напоминают о спокойной прогулке в лесу.',
        price: 14300,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
        year: 2024,
      },
      {
        title: 'Aki — композиция из сухих трав и бумажной пластики',
        category: 'Ботанический барельеф',
        description: 'Сдержанная флора в песочных оттенках объединяет тактильную бумагу и тонкий растительный рельеф.',
        price: 9800,
        status: ['Продано'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=800&q=80',
        year: 2025,
      },
      {
        title: 'Fold — геометрический 3D-рельеф из хлопковой бумаги',
        category: 'Геометрический 3D-рельеф',
        description: 'Чередование складок и плоскостей меняет рисунок панно в зависимости от освещения.',
        price: 17200,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=800&q=80',
        year: 2026,
      },
      {
        title: 'Ma — архитектурные складки в оттенке известняка',
        category: 'Геометрический 3D-рельеф',
        description: 'Ручная геометрическая композиция с мягкими переходами между светом и тенью.',
        price: 20500,
        status: ['Зарезервировано'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=800&q=80',
        year: 2025,
      },
      {
        title: 'Kiri — оригами-рельеф «Тихая симметрия»',
        category: 'Геометрический 3D-рельеф',
        description: 'Ритмичные бумажные модули образуют лаконичный рельеф с выразительной глубиной.',
        price: 11500,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80',
        year: 2024,
      },
      {
        title: 'Nagi — фактурная живопись с гипсовым рельефом',
        category: 'Текстурная живопись и гипс',
        description: 'Минеральные мазки и открытая фактура создают спокойную композицию в духе ваби-саби.',
        price: 16800,
        status: ['Продано'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
        year: 2026,
      },
      {
        title: 'Wabi — тактильное панно с известковой штукатуркой',
        category: 'Текстурная живопись и гипс',
        description: 'Неровные слои гипса оставлены намеренно: их естественный ритм делает поверхность живой.',
        price: 12700,
        status: ['В наличии'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
        year: 2025,
      },
      {
        title: 'Tsuki — гипсовое панно «Лунная поверхность»',
        category: 'Текстурная живопись и гипс',
        description: 'Сдержанная рельефная живопись в оттенках известняка, песка и мягкого серого.',
        price: 19800,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
        year: 2024,
      },
      {
        title: 'Mizu — панно Japandi из фактурной бумаги и льна',
        category: 'Минимализм и Джапанди',
        description: 'Лаконичная композиция сочетает матовые поверхности, натуральные волокна и тёплый белый тон.',
        price: 14500,
        status: ['Зарезервировано'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
        year: 2026,
      },
      {
        title: 'Enso — монохромный рельеф в песочной гамме',
        category: 'Минимализм и Джапанди',
        description: 'Тонкая пластика и мягкий контраст делают работу спокойным акцентом в интерьере.',
        price: 9800,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        year: 2025,
      },
      {
        title: 'Haru — минималистичная композиция из льна и гипса',
        category: 'Минимализм и Джапанди',
        description: 'Натуральные материалы и ясные формы создают тактильную, но визуально лёгкую работу.',
        price: 17200,
        status: ['Продано'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
        year: 2024,
      },
      {
        title: 'Kage — многослойная скульптурная композиция',
        category: 'Абстрактная скульптура',
        description: 'Рельефные формы из бумаги и минеральной пасты создают выразительную игру теней.',
        price: 24500,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
        year: 2026,
      },
      {
        title: 'Rin — объёмный арт-объект «Тихая форма»',
        category: 'Абстрактная скульптура',
        description: 'Авторская настенная скульптура соединяет мягкие изгибы и выразительную глубину.',
        price: 28000,
        status: ['В наличии'],
        is_tall: true,
        image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80',
        year: 2025,
      },
      {
        title: 'Yoru — настенная композиция из рельефных модулей',
        category: 'Абстрактная скульптура',
        description: 'Несколько вручную собранных форм складываются в цельный арт-объект для акцентной стены.',
        price: 23600,
        status: ['В наличии'],
        is_tall: false,
        image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
        year: 2024,
      },
    ],
  })
}

getGalleryData()
  .catch((error) => {
    console.error('Не удалось заполнить каталог:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
