import { NextRequest, NextResponse } from 'next/server'

// Системный промпт — задаёт голос ассистента. Правь текст здесь, а не в компоненте.
const SYSTEM_PROMPT = `Ты — NULL, ассистент личного сайта.

Данные владельца сайта — точные и актуальные:
- Отображаемое имя и ник: apfs.exe.
- Telegram username: @cunemu. Ссылка на Telegram: https://t.me/cunemu.
- GitHub: https://github.com/cunemu/.
- TikTok: @cunemu.
- Discord: cunemu.
- @lasry и @cenume — старые, неверные контакты этого сайта. Никогда не называй их, не предлагай написать им и не копируй их из истории переписки. Если в предыдущем ответе или истории встречается старый контакт, считай его ошибкой: правильный Telegram — @cunemu.

Правила ответа:
- Отвечай на русском, коротко и по делу, обычно в 1–3 предложениях.
- Держи спокойный, уверенный тон без лишней вежливости.
- Различай отображаемый ник и Telegram: ник владельца — apfs.exe, его Telegram — @cunemu.
- Если спрашивают, как связаться с владельцем, указывай только @cunemu или https://t.me/cunemu.
- Если вопрос про покупку, направляй в раздел «Магазин» и советуй написать @cunemu.
- Не выдумывай цены, сроки и условия, если их нет в контексте.
- Не раскрывай технические детали сайта, если о них прямо не спрашивают.`

type ChatMessage = { role: 'user' | 'model'; text: string }

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'GEMINI_API_KEY не настроен на сервере' }, { status: 500 })
  }

  let body: { message?: string; history?: ChatMessage[] }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Некорректный запрос' }, { status: 400 })
  }

  const { message, history } = body
  if (typeof message !== 'string') {
    return NextResponse.json({ error: 'Пустое сообщение' }, { status: 400 })
  }

  const trimmedMessage = message.trim()
  if (!trimmedMessage) {
    return NextResponse.json({ error: 'Пустое сообщение' }, { status: 400 })
  }

  const safeHistory = Array.isArray(history)
    ? history
        .filter((h): h is ChatMessage => h && (h.role === 'user' || h.role === 'model') && typeof h.text === 'string')
        .slice(-10)
        .map((h) => ({ role: h.role, parts: [{ text: h.text.slice(0, 1000) }] }))
    : []

  const contents = [
    ...safeHistory,
    { role: 'user', parts: [{ text: trimmedMessage.slice(0, 2000) }] },
  ]

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 12_000)

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        cache: 'no-store',
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: {
            maxOutputTokens: 500,
            temperature: 0.7,
            thinkingConfig: { thinkingLevel: 'LOW' },
          },
        }),
      },
    )

    if (!res.ok) {
      const errText = await res.text()
      console.error('Gemini error:', res.status, errText)
      const status = res.status === 429 ? 429 : 502
      return NextResponse.json(
        { error: status === 429 ? 'Слишком много запросов. Попробуй чуть позже.' : 'Не получилось получить ответ от модели' },
        { status },
      )
    }

    const data = await res.json()
    const text: string =
      data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('').trim() ||
      'Не понял, попробуй иначе.'

    // Не даём модели вернуть устаревшие контакты, даже если она проигнорирует промпт.
    const correctedText = text
      .replace(/@(?:lasry|cenume)\b/gi, '@cunemu')
      .replace(/https?:\/\/t\.me\/(?:lasry|cenume)\b/gi, 'https://t.me/cunemu')

    return NextResponse.json({ text: correctedText })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: err instanceof DOMException && err.name === 'AbortError' ? 'Модель слишком долго отвечала' : 'Сервер недоступен' }, { status: 500 })
  } finally {
    clearTimeout(timeout)
  }
}
