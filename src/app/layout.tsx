import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Korean Legal Case Evaluator',
  description: '한국 법적 사례 평가 서비스',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
