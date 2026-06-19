import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

export function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded bg-primary text-white">
            <CricketBall />
          </span>
          <span className="font-display text-xl font-bold tracking-wide text-foreground">
            JUSTCRIC
          </span>
        </Link>

        {/* Center nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Home</Link>
          {user ? (
            <>
              <Link to="/matches" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Matches</Link>
              <Link to="/teams" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Teams</Link>
              <Link to="/tournaments" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Tournaments</Link>
              <Link to="/rankings" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Rankings</Link>
            </>
          ) : (
            <>
              <Link to="/" hash="features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</Link>
              <Link to="/" hash="pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</Link>
            </>
          )}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link
                to="/search"
                className="hidden rounded px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors sm:inline-flex"
              >
                Search
              </Link>
              <Link
                to="/profile"
                className="hidden rounded px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors sm:inline-flex"
              >
                Profile
              </Link>
              <Link
                to="/dashboard"
                className="rounded border border-primary/30 bg-primary/8 px-3.5 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white active:scale-95"
              >
                Dashboard
              </Link>
              <button
                onClick={signOut}
                className="rounded px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/auth"
                search={{ mode: "login" }}
                className="hidden rounded px-3.5 py-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors sm:inline-flex"
              >
                Sign in
              </Link>
              <Link
                to="/auth"
                search={{ mode: "register" }}
                className="rounded bg-primary px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-primary/90 active:scale-95 glow-primary"
              >
                Start Scoring
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function CricketBall() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="currentColor" />
      <path d="M5 9c4 1 10 1 14 0M5 15c4-1 10-1 14 0" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
