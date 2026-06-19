import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Users } from "lucide-react";

export const Route = createFileRoute("/_authenticated/teams/")({
  component: TeamsList,
});

type Team = {
  id: string;
  name: string;
  short_name: string | null;
  city: string | null;
  jersey_color: string | null;
};

function TeamsList() {
  const [teams, setTeams] = useState<Team[] | null>(null);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return;
      const { data } = await supabase
        .from("teams")
        .select("id, name, short_name, city, jersey_color")
        .eq("created_by", u.user.id)
        .order("created_at", { ascending: false });
      setTeams((data as Team[]) ?? []);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-4xl tracking-wide sm:text-5xl">
              Your <span className="text-primary">Teams</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Build your squad — players, jerseys, roles.
            </p>
          </div>
          <Link
            to="/teams/new"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition active:scale-95 hover:brightness-110"
          >
            <Plus className="h-4 w-4" /> New team
          </Link>
        </div>

        {teams === null ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-32 animate-pulse rounded-xl border border-border bg-card" />
            ))}
          </div>
        ) : teams.length === 0 ? (
          <div className="mt-12 rounded-xl border border-dashed border-border p-10 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-secondary text-3xl">
              🏏
            </div>
            <h2 className="font-display text-2xl">No teams yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Create your first team to start scoring matches.
            </p>
            <Link
              to="/teams/new"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition active:scale-95"
            >
              <Plus className="h-4 w-4" /> Create a team
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teams.map((t) => (
              <Link
                key={t.id}
                to="/teams/$teamId"
                params={{ teamId: t.id }}
                className="group rounded-xl border border-border bg-card p-5 transition hover:border-primary/40"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-lg font-display text-xl text-black"
                    style={{ backgroundColor: t.jersey_color || "#A8E63D" }}
                  >
                    {(t.short_name || t.name).slice(0, 3).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-display text-xl tracking-wide">{t.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {t.city || "—"}
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5" /> View squad
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
