import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requestKeyboard, telegramApi } from "@/lib/notify";

interface CallbackQuery {
  id: string;
  data?: string;
  from: { first_name: string; last_name?: string; username?: string };
  message?: { message_id: number; chat: { id: number }; text?: string };
}

/**
 * Webhook Telegram-бота: обрабатывает кнопки «Взять в работу» / «Завершить»
 * под уведомлениями о заявках в закрытой группе.
 * Telegram подписывает запросы заголовком X-Telegram-Bot-Api-Secret-Token.
 */
export async function POST(request: Request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  const given = Buffer.from(request.headers.get("x-telegram-bot-api-secret-token") ?? "");
  if (!secret || given.length !== Buffer.byteLength(secret) || !timingSafeEqual(given, Buffer.from(secret))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const update = await request.json().catch(() => null);
  const cb: CallbackQuery | undefined = update?.callback_query;
  // Остальные апдейты (сообщения в группе и т.п.) игнорируем, но отвечаем 200, чтобы Telegram не повторял их
  if (!cb?.data || !cb.message) return NextResponse.json({ ok: true });

  const answer = (text: string) => telegramApi("answerCallbackQuery", { callback_query_id: cb.id, text });

  if (String(cb.message.chat.id) !== process.env.TELEGRAM_CHAT_ID) {
    await answer("Нет доступа");
    return NextResponse.json({ ok: true });
  }

  const [action, id] = cb.data.split(":");
  const who = cb.from.username ? `@${cb.from.username}` : [cb.from.first_name, cb.from.last_name].filter(Boolean).join(" ");

  try {
    // updateMany с условием по статусу: если двое нажали одновременно, заявку получит только первый
    if (action === "take") {
      const { count } = await prisma.request.updateMany({
        where: { id, status: "NEW" },
        data: { status: "IN_PROGRESS", assignedTo: who },
      });
      if (count === 0) {
        const current = await prisma.request.findUnique({ where: { id } });
        await answer(current?.assignedTo ? `Уже в работе у ${current.assignedTo}` : "Заявка уже не новая");
        return NextResponse.json({ ok: true });
      }
      await telegramApi("editMessageText", {
        chat_id: cb.message.chat.id,
        message_id: cb.message.message_id,
        text: `${cb.message.text ?? ""}\n\n🔧 В работе: ${who}`,
        disable_web_page_preview: true,
        reply_markup: requestKeyboard(id, "IN_PROGRESS"),
      });
      await answer("Заявка ваша, свяжитесь с клиентом");
    } else if (action === "done") {
      const { count } = await prisma.request.updateMany({
        where: { id, status: "IN_PROGRESS" },
        data: { status: "COMPLETED" },
      });
      if (count === 0) {
        await answer("Статус заявки уже изменён");
        return NextResponse.json({ ok: true });
      }
      await telegramApi("editMessageText", {
        chat_id: cb.message.chat.id,
        message_id: cb.message.message_id,
        text: `${cb.message.text ?? ""}\n✔️ Завершена: ${who}`,
        disable_web_page_preview: true,
        reply_markup: requestKeyboard(id, "COMPLETED"),
      });
      await answer("Заявка завершена");
    } else {
      await answer("Неизвестное действие");
    }
  } catch (error) {
    console.error("Telegram webhook error:", error);
    await answer("Ошибка, попробуйте ещё раз").catch(() => {});
  }

  return NextResponse.json({ ok: true });
}
