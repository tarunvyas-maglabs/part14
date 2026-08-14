import AuthSessionProvider from "./components/AuthProvider";
import NavBar from "./components/NavBar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <NavBar/>
          {children}
        </AuthSessionProvider>
      </body>
    </html>
  );
}
