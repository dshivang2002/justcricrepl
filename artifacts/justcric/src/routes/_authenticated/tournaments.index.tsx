import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { Trophy, Plus } from "lucide-react";

export const Route = createFileRoute("/_authenticated/tournaments/")({
  component: TournamentsList,
});

type Tournament = {
  id: string;
  name: string;
  short_name: string | null;
  format: string;
  overs_per_match: number;
  status: string;
  start_date: string | null;
};

function TournamentsList() {
  const [items, setItems] = useState<Tournament[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return;
      const { data } = await supabase
        .from("tournaments")
        .select("id, name, short_name, format, overs_per_match, status, start_date")
        .eq("created_by", u.user.id)
        .order("created_at", { ascending: false });
      setItems((data as Tournament[]) ?? []);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-4xl tracking-wide">
              Tour<span className="text-primary">naments</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Run leagues, generate fixtures, track the table.
            </p>
          </div>
          <Link
            to="/tournaments/new"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground transition active:scale-95 hover:brightness-110"
          >
            <Plus className="h-4 w-4" /> New
          </Link>
        </div>

        {items === null ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[0, 1].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-xl border border-border bg-card" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-border p-10 text-center">
            <Trophy className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-3 font-display text-2xl">No tournaments yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Spin one up — round-robin fixtures will be generated for you.
            </p>
            <Link
              to="/tournaments/new"
              className="mt-4 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              + Create tournament
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {items.map((t) => (
              <Link
                key={t.id}
                to="/tournaments/$tournamentId"
                params={{ tournamentId: t.id }}
                className="group rounded-xl border border-border bg-card p-5 transition hover:border-primary/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl tracking-wide group-hover:text-primary">
                    {t.name}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest ${
                      t.status === "live"
                        ? "bg-destructive/15 text-destructive"
                        : t.status === "completed"
                          ? "bg-secondary text-muted-foreground"
                          : "bg-primary/15 text-primary"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {t.format.toUpperCase()} · {t.overs_per_match} overs
                  {t.start_date ? ` · ${t.start_date}` : ""}
                </p>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
