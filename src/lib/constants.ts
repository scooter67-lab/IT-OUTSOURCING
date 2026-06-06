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

export const NAV_LINKS = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/services", label: "Услуги" },
  { href: "/programs", label: "Программы" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/contacts", label: "Контакты" },
] as const;

export const ADVANTAGES = [
  { icon: "award", title: "Более 10 лет опыта", description: "Надёжный партнёр в IT-сфере" },
  { icon: "zap", title: "Быстрое реагирование", description: "Решаем проблемы в кратчайшие сроки" },
  { icon: "file-text", title: "Работа по договору", description: "Прозрачные условия сотрудничества" },
  { icon: "monitor", title: "Удалённая поддержка", description: "Помощь без выезда специалиста" },
  { icon: "truck", title: "Выезд специалиста", description: "Оперативный выезд на объект" },
  { icon: "shield", title: "Круглосуточный мониторинг", description: "Контроль инфраструктуры 24/7" },
] as const;

export const WHY_US = [
  {
    title: "Комплексный подход",
    description: "Берём на себя всю IT-инфраструктуру: от рабочих станций до серверов и сетей.",
  },
  {
    title: "Прозрачная отчётность",
    description: "Регулярные отчёты о выполненных работах и состоянии вашей IT-системы.",
  },
  {
    title: "Квалифицированные специалисты",
    description: "Сертифицированные инженеры с опытом работы в корпоративном секторе.",
  },
  {
    title: "Гибкие тарифы",
    description: "Индивидуальные пакеты обслуживания под потребности вашего бизнеса.",
  },
] as const;
