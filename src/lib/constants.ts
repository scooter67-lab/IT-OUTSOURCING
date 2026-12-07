export const PROGRAM_CATEGORIES = {
  REMOTE_ACCESS: "Удаленное подключение",
  DIAGNOSTICS: "Диагностика",
  ANTIVIRUS: "Антивирусы",
  NETWORK: "Сетевые утилиты",
  BROWSER: "Браузеры",
  OFFICE: "Офисные программы",
  DRIVERS: "Драйверы",
  OTHER: "Прочее",
} as const;

export const REQUEST_STATUS_LABELS = {
  NEW: "Новая",
  IN_PROGRESS: "В работе",
  COMPLETED: "Выполнена",
} as const;

export const REVIEW_STATUS_LABELS = {
  PENDING: "На модерации",
  APPROVED: "Одобрен",
  REJECTED: "Отклонен",
} as const;

export const BUYBACK_DEVICE_TYPES = [
  "Ноутбук",
  "Системный блок / ПК",
  "Моноблок",
  "Монитор",
  "Сервер / СХД",
  "Сетевое оборудование",
  "Принтер / МФУ",
  "Комплектующие",
  "Другое",
] as const;

export const BUYBACK_CONDITIONS = [
  "Отличное — как новое",
  "Хорошее — следы использования",
  "Удовлетворительное — есть дефекты",
  "Неисправное / на запчасти",
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/services", label: "Услуги" },
  { href: "/buyback", label: "Выкуп техники" },
  { href: "/programs", label: "Программы" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/contacts", label: "Контакты" },
] as const;

export const ADVANTAGES = [
  { icon: "award", title: "Более 10 лет опыта", description: "Сотни решённых задач для компаний и людей" },
  { icon: "zap", title: "Быстрое реагирование", description: "Берём заявку в работу без промедления" },
  { icon: "file-text", title: "Договор и гарантия", description: "Прозрачные условия для каждого клиента" },
  { icon: "monitor", title: "Удалённая помощь", description: "Многие вопросы решаем за минуты онлайн" },
  { icon: "truck", title: "Выезд специалиста", description: "В офис или на дом по Алматы" },
  { icon: "shield", title: "Круглосуточный мониторинг", description: "Контроль инфраструктуры 24/7" },
] as const;

export const WHY_US = [
  {
    title: "Бизнесу — IT-отдел под ключ",
    description:
      "Берём на себя всю инфраструктуру компании: рабочие места, серверы, сети и безопасность. Регулярно отчитываемся о проделанной работе.",
  },
  {
    title: "Частным клиентам — без сложностей",
    description:
      "Настроим компьютер или ноутбук, наладим домашний Wi-Fi, установим видеонаблюдение. Объясняем понятно, без технического жаргона.",
  },
  {
    title: "Квалифицированные специалисты",
    description:
      "Сертифицированные инженеры с многолетним опытом одинаково внимательно относятся к серверной офиса и к домашнему ноутбуку.",
  },
  {
    title: "Честные и гибкие цены",
    description:
      "Стоимость согласуем до начала работ. Для компаний — пакеты обслуживания, для частных клиентов — разовая помощь без абонентской платы.",
  },
] as const;
