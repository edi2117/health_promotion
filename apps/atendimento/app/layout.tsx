export const metadata = {
  title: "Toda Saúde — Atendimento",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: "sans-serif", margin: 0, minHeight: "100vh", background: "#f8fafc", color: "#0f172a" }}>
        <div style={{ margin: 24, maxWidth: 640 }}>
        {children}
        </div>
      </body>
    </html>
  );
}
