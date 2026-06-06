# IT-Outsourcing — Корпоративный сайт

Современный адаптивный корпоративный сайт для IT-компании с административной панелью, SEO-оптимизацией и CMS-функционалом.

## Технологии

- **Frontend:** Next.js 16, TypeScript, Tailwind CSS 4, Framer Motion
- **UI:** Shadcn-style компоненты, Lucide Icons
- **Backend:** Next.js API Routes
- **БД:** PostgreSQL + Prisma ORM
- **Auth:** NextAuth.js v5 (Credentials)
- **Тема:** Светлая / тёмная (@wrksz/themes)

## Структура проекта

```
src/
├── app/
│   ├── (public)/          # Публичные страницы
│   │   ├── page.tsx       # Главная
│   │   ├── about/         # О компании
│   │   ├── services/      # Услуги (+ [slug])
│   │   ├── programs/      # Программы
│   │   ├── reviews/       # Отзывы
│   │   ├── contacts/      # Контакты
│   │   ├── privacy/       # Политика конфиденциальности
│   │   └── terms/         # Пользовательское соглашение
│   ├── admin/             # Админ-панель
│   │   ├── login/         # Авторизация
│   │   └── (dashboard)/   # Dashboard, CRUD разделы
│   └── api/               # API маршруты
├── components/            # React компоненты
├── lib/                   # Утилиты, auth, prisma, seo
└── types/                 # TypeScript типы
prisma/
├── schema.prisma          # Схема БД
├── migrations/            # SQL миграции
└── seed.ts                # Начальные данные
```

## Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка окружения

```bash
cp .env.example .env
```

Отредактируйте `.env`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/it_outsourcing?schema=public"
AUTH_SECRET="your-secure-random-string-min-32-chars"
AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
ADMIN_EMAIL="admin@it-outsourcing.ru"
ADMIN_PASSWORD="admin123"
```

Сгенерировать `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

### 3. База данных

Убедитесь, что PostgreSQL запущен, затем:

```bash
# Применить миграции
npm run db:migrate

# Заполнить начальными данными
npm run db:seed
```

Альтернатива без миграций (для разработки):

```bash
npm run db:push
npm run db:seed
```

### 4. Запуск

```bash
# Режим разработки
npm run dev

# Production сборка
npm run build
npm start
```

Сайт: [http://localhost:3000](http://localhost:3000)  
Админ-панель: [http://localhost:3000/admin](http://localhost:3000/admin)

**Логин по умолчанию:** `admin@it-outsourcing.ru` / `admin123`

## Функционал

### Публичный сайт

- Главная с Hero, преимуществами, услугами, отзывами, CTA
- Страница «О компании» с историей, миссией, статистикой, командой
- Каталог услуг с детальными страницами (SEO-friendly URL)
- Раздел программ и полезных сервисов
- Отзывы клиентов (только одобренные)
- Контакты с картой и формой обратной связи
- Модальное окно «Обратный звонок»
- Cookie-уведомление
- Тёмная / светлая тема
- Анимации Framer Motion

### Админ-панель (`/admin`)

| Раздел | Функции |
|--------|---------|
| Dashboard | Статистика заявок, отзывов, программ, посещений |
| Страницы | Редактирование главной, «О компании», контактов |
| Услуги | CRUD услуг с ценами и преимуществами |
| Программы | CRUD программ + полезные ссылки |
| Отзывы | Модерация (На модерации / Одобрен / Отклонён) |
| Заявки | Просмотр, поиск, фильтрация, смена статуса |
| SEO | Meta Title, Description, OG, Canonical |
| Настройки | Контакты, карта, мессенджеры |

### SEO

- SSR/SSG через Next.js App Router
- `robots.txt` и `sitemap.xml` (динамические)
- Meta Title, Description, Open Graph, Canonical URL
- Schema.org (Organization, BreadcrumbList, Service)
- Хлебные крошки с микроразметкой
- Редактирование SEO через админ-панель

## API маршруты

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/requests/contact` | Форма обратной связи |
| POST | `/api/requests/callback` | Обратный звонок |
| POST | `/api/analytics/visit` | Трекинг посещений |
| GET/POST | `/api/admin/services` | CRUD услуг |
| GET/POST | `/api/admin/programs` | CRUD программ |
| GET/POST | `/api/admin/reviews` | CRUD отзывов |
| GET | `/api/admin/requests` | Список заявок |
| GET/POST | `/api/admin/seo` | SEO метаданные |
| GET/PUT | `/api/admin/settings` | Настройки сайта |

## Скрипты

```bash
npm run dev          # Разработка
npm run build        # Production сборка
npm run start        # Запуск production
npm run lint         # ESLint
npm run format       # Prettier
npm run db:migrate   # Миграции
npm run db:seed      # Seed данные
npm run db:studio    # Prisma Studio
```

## Деплой

1. Создайте PostgreSQL базу (Supabase, Neon, Railway и т.д.)
2. Установите переменные окружения на хостинге
3. Выполните `npx prisma migrate deploy && npx prisma db seed`
4. Деплой на Vercel / VPS

## Безопасность

- Honeypot-защита форм от спама
- JWT-сессии NextAuth
- Middleware-защита `/admin` и `/api/admin`
- `robots.txt` блокирует индексацию админки
- Пароли хешируются bcrypt (12 rounds)

## Лицензия

Private — IT-Outsourcing © 2026
