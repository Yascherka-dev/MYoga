import { NextRequest, NextResponse } from 'next/server'
import { resend, FROM_EMAIL } from '@/lib/resend/client'
import { contactSchema } from '@/lib/validations/contact'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const parsed = contactSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const { name, email, message } = parsed.data

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: process.env.NEXT_PUBLIC_STUDIO_EMAIL!,
    replyTo: email,
    subject: `Message de contact — ${name}`,
    text: `De: ${name} (${email})\n\n${message}`,
  })

  if (error) {
    return NextResponse.json({ error: "Erreur lors de l'envoi" }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
