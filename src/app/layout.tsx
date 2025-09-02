export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <nav>Poll App</nav>
        {children}
      </body>
    </html>
  )
}