import "./globals.css"
import { NotificationProvider } from "./components/NotificationProvider";
import AuthSessionProvider from "./components/AuthProvider";
import NavBar from "./components/NavBar";
import Notification from "./components/Notification";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <AuthSessionProvider>
          <NotificationProvider>
            <NavBar/>
            <Notification/>
            {children}
          </NotificationProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
