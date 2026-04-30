import * as React from 'react'

export interface EmailTemplateProps {
  fullName: string
  email: string
  subject: string
  message: string
}

export function EmailTemplate({ fullName, email, subject, message }: EmailTemplateProps) {
  return (
    <div>
      <h1>Welcome, {fullName}!</h1>
      <h2> from @{email} </h2>

      <h3>{subject}</h3>

      <pre>{message}</pre>
    </div>
  )
}
