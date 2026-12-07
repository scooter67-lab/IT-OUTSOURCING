import { PrismaClient, ProgramCategory } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import "dotenv/config";
import { DEFAULT_ABOUT_CONTENT } from "../src/lib/default-data";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const services = [
  {
    slug: "it-autsorsing",
    title: "IT-аутсорсинг",
    shortDesc: "Полное IT-обслуживание вашей компании на аутсорсе",
    description: "Передавайте IT-инфраструктуру профессионалам. Мы берём на себя обслуживание рабочих станций, серверов, сетей и программного обеспечения по фиксированной ежемесячной стоимости.",
    benefits: ["Фиксированная стоимость", "SLA-гарантии", "Выделенный инженер", "Отчётность"],
    price: "от 15 000 ₸/мес",
    icon: "server",
    order: 1,
  },
  {
    slug: "obsluzhivanie-kompyuterov",
    title: "Обслуживание компьютеров",
    shortDesc: "Техническая поддержка и ремонт рабочих станций",
    description: "Диагностика, ремонт и профилактическое обслуживание компьютеров и ноутбуков. Установка и настройка ПО, удаление вирусов, оптимизация производительности.",
    benefits: ["Выезд специалиста", "Удалённая поддержка", "Замена комплектующих", "Настройка ПО"],
    price: "от 3 000 ₸/мес",
    icon: "monitor",
    order: 2,
  },
  {
    slug: "obsluzhivanie-serverov",
    title: "Обслуживание серверов",
    shortDesc: "Администрирование и мониторинг серверного оборудования",
    description: "Круглосуточный мониторинг, обновление, резервное копирование и оптимизация серверов Windows и Linux.",
    benefits: ["24/7 мониторинг", "Проактивное обслуживание", "Резервное копирование", "Отчёты"],
    price: "от 10 000 ₸/мес",
    icon: "server",
    order: 3,
  },
  {
    slug: "nastroyka-setevogo-oborudovaniya",
    title: "Настройка сетевого оборудования",
    shortDesc: "Конфигурация маршрутизаторов, коммутаторов и файрволов",
    description: "Проектирование, настройка и обслуживание сетевой инфраструктуры. VLAN, VPN, QoS, безопасность периметра.",
    benefits: ["Cisco, MikroTik, Ubiquiti", "Документация сети", "Оптимизация трафика", "Безопасность"],
    price: "от 5 000 ₸",
    icon: "network",
    order: 4,
  },
  {
    slug: "nastroyka-wi-fi",
    title: "Настройка Wi-Fi",
    shortDesc: "Проектирование и настройка беспроводных сетей",
    description: "Планирование покрытия, настройка точек доступа, роуминг, гостевые сети и контроль доступа.",
    benefits: ["Радиообследование", "Бесшовный роуминг", "Гостевой доступ", "Мониторинг"],
    price: "от 3 000 ₸",
    icon: "wifi",
    order: 5,
  },
  {
    slug: "administrirovanie-windows-server",
    title: "Администрирование Windows Server",
    shortDesc: "Управление серверами Windows Server и Active Directory",
    description: "Развёртывание, настройка и сопровождение Windows Server, AD, DNS, DHCP, GPO, RDS и Exchange.",
    benefits: ["Active Directory", "Групповые политики", "Терминальный сервер", "Обновления"],
    price: "от 8 000 ₸/мес",
    icon: "windows",
    order: 6,
  },
  {
    slug: "administrirovanie-linux",
    title: "Администрирование Linux",
    shortDesc: "Управление Linux-серверами и контейнерами",
    description: "Настройка и обслуживание серверов Ubuntu, Debian, CentOS. Docker, Nginx, PostgreSQL, мониторинг.",
    benefits: ["Веб-серверы", "Базы данных", "Docker/Kubernetes", "Автоматизация"],
    price: "от 8 000 ₸/мес",
    icon: "linux",
    order: 7,
  },
  {
    slug: "rezervnoe-kopirovanie",
    title: "Резервное копирование",
    shortDesc: "Настройка и мониторинг систем резервного копирования",
    description: "Внедрение решений резервного копирования с проверкой восстановления. Локальные и облачные копии.",
    benefits: ["Автоматизация", "Проверка восстановления", "Шифрование", "Облачное хранение"],
    price: "от 5 000 ₸/мес",
    icon: "backup",
    order: 8,
  },
  {
    slug: "videonablyudenie",
    title: "Видеонаблюдение",
    shortDesc: "Установка и обслуживание систем видеонаблюдения",
    description: "Проектирование, монтаж и настройка IP-камер, видеорегистраторов и систем аналитики.",
    benefits: ["IP-камеры", "Удалённый доступ", "Архивирование", "Техобслуживание"],
    price: "от 10 000 ₸",
    icon: "video",
    order: 9,
  },
  {
    slug: "ip-telefoniya",
    title: "IP-телефония",
    shortDesc: "Настройка IP-АТС и телефонных систем",
    description: "Внедрение и обслуживание IP-телефонии: Asterisk, 3CX, интеграция с CRM, запись разговоров.",
    benefits: ["IP-АТС", "SIP-транки", "Интеграция CRM", "Запись звонков"],
    price: "от 7 000 ₸",
    icon: "phone",
    order: 10,
  },
  {
    slug: "oblachnye-servisy",
    title: "Облачные сервисы",
    shortDesc: "Внедрение и миграция в облачные решения",
    description: "Миграция в Microsoft 365, Google Workspace, Azure, AWS. Настройка и сопровождение облачной инфраструктуры.",
    benefits: ["Microsoft 365", "Google Workspace", "Azure/AWS", "Миграция данных"],
    price: "По запросу",
    icon: "cloud",
    order: 11,
  },
  {
    slug: "informacionnaya-bezopasnost",
    title: "Информационная безопасность",
    shortDesc: "Защита IT-инфраструктуры и данных",
    description: "Аудит безопасности, настройка файрволов, антивирусная защита, политики доступа и обучение сотрудников.",
    benefits: ["Аудит ИБ", "Антивирус", "DLP", "Обучение"],
    price: "от 12 000 ₸/мес",
    icon: "shield",
    order: 12,
  },
  {
    slug: "udalennaya-tehnicheskaya-podderzhka",
    title: "Удалённая техническая поддержка",
    shortDesc: "Быстрая помощь пользователям через удалённое подключение",
    description: "Оперативное решение проблем пользователей через TeamViewer, AnyDesk или RustDesk без выезда специалиста.",
    benefits: ["Быстрый отклик", "HelpDesk", "База знаний", "Эскалация"],
    price: "от 2 000 ₸/мес",
    icon: "remote",
    order: 13,
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@itsupport24.kz";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    create: { email: adminEmail, passwordHash, name: "Администратор", role: "SUPER_ADMIN" },
    update: { passwordHash },
  });

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      companyName: "ITSupport24",
      phone: "+7 (701) 027-52-86",
      email: "info@itsupport24.kz",
      address: "г. Алматы, мкр. Коктем-1, д. 15",
      whatsapp: "+77010275286",
      telegram: "@itsupport24",
      workSchedule: "Пн-Пт: 9:00 - 18:00, Сб-Вс: по договорённости",
      mapLatitude: 43.2294452,
      mapLongitude: 76.9252649,
    },
    update: {
      phone: "+7 (701) 027-52-86",
      whatsapp: "+77010275286",
    },
  });

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      create: service,
      update: service,
    });
  }

  const programs = [
    { name: "AnyDesk", description: "Программа для удалённого подключения к компьютеру", version: "8.0", category: "REMOTE_ACCESS" as ProgramCategory, icon: "remote", downloadUrl: "https://anydesk.com/ru/downloads", officialUrl: "https://anydesk.com" },
    { name: "TeamViewer", description: "Удалённый доступ и поддержка", version: "15", category: "REMOTE_ACCESS" as ProgramCategory, icon: "remote", downloadUrl: "https://www.teamviewer.com/ru/download/", officialUrl: "https://www.teamviewer.com" },
    { name: "RustDesk", description: "Open-source решение для удалённого доступа", version: "1.2", category: "REMOTE_ACCESS" as ProgramCategory, icon: "remote", downloadUrl: "https://rustdesk.com/", officialUrl: "https://rustdesk.com" },
    { name: "CPU-Z", description: "Диагностика процессора и материнской платы", version: "2.09", category: "DIAGNOSTICS" as ProgramCategory, icon: "wrench", downloadUrl: "https://www.cpuid.com/softwares/cpu-z.html", officialUrl: "https://www.cpuid.com" },
    { name: "CrystalDiskInfo", description: "Мониторинг состояния жёстких дисков", version: "9.2", category: "DIAGNOSTICS" as ProgramCategory, icon: "wrench", officialUrl: "https://crystalmark.info/en/software/crystaldiskinfo/" },
    { name: "Kaspersky", description: "Антивирусная защита для бизнеса", category: "ANTIVIRUS" as ProgramCategory, icon: "shield", officialUrl: "https://www.kaspersky.ru" },
    { name: "Wireshark", description: "Анализатор сетевого трафика", version: "4.2", category: "NETWORK" as ProgramCategory, icon: "network", officialUrl: "https://www.wireshark.org" },
    { name: "Google Chrome", description: "Браузер Google Chrome", version: "120", category: "BROWSER" as ProgramCategory, icon: "package", downloadUrl: "https://www.google.com/chrome/", officialUrl: "https://www.google.com/chrome/" },
    { name: "LibreOffice", description: "Бесплатный офисный пакет", version: "7.6", category: "OFFICE" as ProgramCategory, icon: "package", officialUrl: "https://www.libreoffice.org" },
    { name: "7-Zip", description: "Архиватор файлов", version: "23.01", category: "OTHER" as ProgramCategory, icon: "package", downloadUrl: "https://www.7-zip.org/", officialUrl: "https://www.7-zip.org/" },
    { name: "WinRAR", description: "Архиватор WinRAR", version: "7.0", category: "OTHER" as ProgramCategory, icon: "package", officialUrl: "https://www.win-rar.com" },
  ];

  await prisma.program.deleteMany();
  for (let i = 0; i < programs.length; i++) {
    await prisma.program.create({ data: { ...programs[i], order: i } });
  }

  const usefulLinks = [
    { name: "Speedtest", description: "Проверка скорости интернета", url: "https://www.speedtest.net/", icon: "network", order: 1 },
    { name: "2IP", description: "Определение IP и провайдера", url: "https://2ip.ru/", icon: "network", order: 2 },
    { name: "AnyDesk", description: "Удалённое подключение", url: "https://anydesk.com/", icon: "remote", order: 3 },
    { name: "TeamViewer", description: "Удалённая поддержка", url: "https://www.teamviewer.com/", icon: "remote", order: 4 },
    { name: "RustDesk", description: "Open-source RDP", url: "https://rustdesk.com/", icon: "remote", order: 5 },
    { name: "WinRAR", description: "Архиватор", url: "https://www.win-rar.com/", icon: "package", order: 6 },
    { name: "7-Zip", description: "Архиватор", url: "https://www.7-zip.org/", icon: "package", order: 7 },
    { name: "Google Chrome", description: "Браузер", url: "https://www.google.com/chrome/", icon: "package", order: 8 },
  ];

  await prisma.usefulLink.deleteMany();
  for (const link of usefulLinks) {
    await prisma.usefulLink.create({ data: link });
  }

  const reviews = [
    { clientName: "Игорь Смирнов", company: "ООО «ТехноПром»", text: "Сотрудничаем с ITSupport24 уже 3 года. Быстрое реагирование, профессиональный подход. Рекомендую!", rating: 5, status: "APPROVED" as const },
    { clientName: "Анна Волкова", company: "ИП Волкова", text: "Отличная команда! Настроили всю IT-инфраструктуру офиса за несколько дней. Всё работает стабильно.", rating: 5, status: "APPROVED" as const },
    { clientName: "Сергей Козлов", company: "ООО «СтройМастер»", text: "Перешли на аутсорсинг IT и сократили расходы на 40%. При этом качество обслуживания только выросло.", rating: 5, status: "APPROVED" as const },
    { clientName: "Елена Морозова", company: "Клиника «Здоровье+»", text: "Надёжный партнёр для медицинской организации. Соблюдают все требования по защите данных.", rating: 4, status: "APPROVED" as const },
  ];

  await prisma.review.deleteMany();
  for (const review of reviews) {
    await prisma.review.create({ data: review });
  }

  const seoPages = [
    { path: "/", title: "IT-аутсорсинг и обслуживание компьютеров в Алматы | ITSupport24", description: "IT-аутсорсинг для бизнеса и компьютерная помощь для дома в Алматы: обслуживание ПК, серверов и сетей, выезд специалиста, договор и гарантия. Более 10 лет опыта." },
    { path: "/about", title: "О компании ITSupport24 — IT-аутсорсинг в Алматы с 2014 года", description: "ITSupport24 — IT-партнёр компаний и частных клиентов в Алматы с 2014 года. Более 100 клиентов и 500+ обслуживаемых устройств, работа по договору с гарантией." },
    { path: "/services", title: "IT-услуги для бизнеса и частных клиентов в Алматы | ITSupport24", description: "IT-услуги в Алматы: аутсорсинг, обслуживание компьютеров и серверов, сети и Wi-Fi, видеонаблюдение, IP-телефония. Выезд специалиста и удалённая помощь." },
    { path: "/buyback", title: "Выкуп б/у компьютерной техники в Алматы", description: "Оценим и выкупим б/у ноутбуки, компьютеры, мониторы, серверы и оргтехнику. Бесплатная оценка, оплата в день сделки, вывоз по Алматы." },
    { path: "/programs", title: "Полезные программы и утилиты | ITSupport24", description: "Скачайте программы для удалённого подключения, диагностики и обслуживания компьютеров: AnyDesk, RustDesk, TeamViewer, утилиты для проверки сети и железа." },
    { path: "/reviews", title: "Отзывы клиентов об ITSupport24 — IT-поддержка в Алматы", description: "Отзывы компаний и частных клиентов о работе ITSupport24: IT-аутсорсинг, обслуживание компьютеров и серверов в Алматы. Оставьте свой отзыв о нашей работе." },
    { path: "/contacts", title: "Контакты ITSupport24 — IT-поддержка в Алматы", description: "ITSupport24 в Алматы: мкр. Коктем-1, д. 15. Телефон, WhatsApp, Telegram, email, график работы, карта проезда и форма обратной связи." },
    { path: "/privacy", title: "Политика конфиденциальности | ITSupport24", description: "Политика ITSupport24 в отношении персональных данных: какие данные собираются через формы сайта, цели обработки, защита данных и использование cookies." },
    { path: "/terms", title: "Пользовательское соглашение | ITSupport24", description: "Пользовательское соглашение сайта ITSupport24: предмет соглашения, правила использования сайта, интеллектуальная собственность и ограничение ответственности." },
  ];

  for (const seo of seoPages) {
    await prisma.seoMeta.upsert({
      where: { path: seo.path },
      create: seo,
      update: seo,
    });
  }

  await prisma.pageContent.upsert({
    where: { pageKey: "ABOUT" },
    create: { pageKey: "ABOUT", content: DEFAULT_ABOUT_CONTENT },
    update: { content: DEFAULT_ABOUT_CONTENT },
  });

  console.log("Seed completed successfully");
  console.log(`Admin: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
