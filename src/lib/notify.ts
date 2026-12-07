import { after } from "next/server";

/**
 * Уведомление о новой заявке/отзыве в Telegram.
 * Работает, только если заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.
 * Отправка идёт после ответа клиенту; сбой Telegram не влияет на заявку (она уже в базе).
 */
export function notifyTelegram(lines: (string | null | undefined | false)[]) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const text = lines.filter(Boolean).join("\n").slice(0, 4000);

  after(async () => {
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) console.error("Telegram notify failed:", res.status, await res.text());
    } catch (error) {
      console.error("Telegram notify error:", error);
    }
  });
}
