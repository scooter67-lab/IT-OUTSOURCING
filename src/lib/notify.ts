import { after } from "next/server";

/** Вызов метода Telegram Bot API. Возвращает null, если бот не настроен. */
export async function telegramApi(method: string, body: Record<string, unknown>) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return null;

  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) console.error(`Telegram ${method} failed:`, res.status, await res.text());
  return res;
}

/** Кнопки под уведомлением о заявке в зависимости от её статуса. */
export function requestKeyboard(requestId: string, status: "NEW" | "IN_PROGRESS" | "COMPLETED") {
  if (status === "NEW") {
    return { inline_keyboard: [[{ text: "✅ Взять в работу", callback_data: `take:${requestId}` }]] };
  }
  if (status === "IN_PROGRESS") {
    return { inline_keyboard: [[{ text: "☑️ Завершить", callback_data: `done:${requestId}` }]] };
  }
  return { inline_keyboard: [] };
}

/**
 * Уведомление о новой заявке/отзыве в Telegram-группу.
 * Работает, только если заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.
 * Если передан requestId — под сообщением появляется кнопка «Взять в работу».
 * Отправка идёт после ответа клиенту; сбой Telegram не влияет на заявку (она уже в базе).
 */
export function notifyTelegram(lines: (string | null | undefined | false)[], requestId?: string) {
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!process.env.TELEGRAM_BOT_TOKEN || !chatId) return;

  const text = lines.filter(Boolean).join("\n").slice(0, 3800);

  after(async () => {
    try {
      await telegramApi("sendMessage", {
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
        ...(requestId ? { reply_markup: requestKeyboard(requestId, "NEW") } : {}),
      });
    } catch (error) {
      console.error("Telegram notify error:", error);
    }
  });
}
