import Link from "next/link";
import { LogoutButton } from "@/components/logout-button";
import { UserSession } from "@/lib/types";

type SiteHeaderProps = {
  session: UserSession | null;
};

export function SiteHeader({ session }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[var(--surface)]/80 shadow-2xl shadow-black/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-0 md:px-16" style={{height:"80px"}}>
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center">
            <div className="flex items-center justify-center h-12 px-2 rounded-lg hover:bg-white/5 transition-all">
              <img 
                src="/logo-mcd-white.png" 
                alt="MCD Academy" 
                className="h-10 object-contain"
              />
            </div>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/academia" className="text-sm font-semibold tracking-wide text-[var(--on-surface-variant)] transition-colors hover:text-[var(--secondary)]">
              Cursos
            </Link>
            <Link href="/suscripcion" className="text-sm font-semibold tracking-wide text-[var(--on-surface-variant)] transition-colors hover:text-[var(--secondary)]">
              Planes
            </Link>
            {session?.role === "admin" && (
              <Link href="/admin" className="text-sm font-semibold tracking-wide text-[var(--on-surface-variant)] transition-colors hover:text-[var(--secondary)]">
                Admin
              </Link>
            )}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {session ? (
            <>
              <span className="hidden text-sm font-semibold text-[var(--secondary)] md:inline">
                {session.name}
              </span>
              <Link href="/dashboard" className="px-4 py-2 text-sm font-semibold text-[var(--on-surface-variant)] transition-colors hover:text-[var(--secondary)]">
                Dashboard
              </Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="px-4 py-2 text-sm font-semibold text-[var(--on-surface-variant)] transition-colors hover:text-[var(--secondary)]">
                Ingresar
              </Link>
              <Link
                href="/login"
                className="rounded-lg bg-[var(--secondary)] px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-95"
              >
                Comenzar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
