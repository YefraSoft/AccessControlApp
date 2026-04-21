import { AuthProvider } from "@/src/components/providers/AuthProvider";
import { getUserCookie } from "@/src/libs/cookiesServer";
import { PageTransition } from "@/src/components/TransicionComponent";
import { User } from "@/src/libs/types";
import "./globals.css";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieUser = await getUserCookie();
  const initialUser: User = {
    name: cookieUser.name?.value ?? "Invitado",
    role: (cookieUser.role?.value as User["role"]) ?? "USER",
  };

  return (
    <html lang="en">
      <body className="antialiased bg-background">
        <AuthProvider initialUser={initialUser}>
          <main className="overflow-hidden">
            <PageTransition>{children}</PageTransition>
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
