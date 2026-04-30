import { Resend } from 'resend'
import { EmailTemplate, EmailTemplateProps } from '@/components/email-template'

export const sendEmail = async (reqData: EmailTemplateProps) => {
  const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY)
  try {
    const { data, error } = await resend?.emails.send({
      from: `Acme <${process?.env?.NEXT_PUBLIC_RESEND_FROM_EMAIL}>`,
      to: [process?.env?.NEXT_PUBLIC_RECPIENT_EMAIL!],
      subject: 'Hello world',
      react: EmailTemplate(reqData),
    })

    if (error) {
      console.log(error)
      return
    }
  } catch (err) {
    console.log('err', err)
    return
  }
}
