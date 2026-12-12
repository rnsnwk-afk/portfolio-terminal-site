/**
 * Строит ссылку на ЛС в Telegram. Если передан текст — сообщение будет
 * заранее вписано в поле ввода (пользователю останется только нажать «отправить»).
 */
export function telegramDmLink(username: string, message?: string): string {
  const clean = username.replace(/^@/, '')
  return message ? `https://t.me/${clean}?text=${encodeURIComponent(message)}` : `https://t.me/${clean}`
}
