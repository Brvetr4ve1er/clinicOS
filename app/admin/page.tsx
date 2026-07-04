import Link from "next/link";
import { Calendar, UserPlus, CheckCheck, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/admin/PageHeader";
import { KpiCard } from "@/components/admin/KpiCard";
import { ActivityFeed } from "@/components/admin/ActivityFeed";
import { UpcomingList } from "@/components/admin/UpcomingList";
import { QuickActions } from "@/components/admin/QuickActions";
import { getActivityFeed, getKpis, getUpcomingRdvs, TODAY } from "@/lib/admin/mock";
import { fmtLongDateFr, fmtInt } from "@/lib/admin/format";

export default function AdminDashboardPage() {
  const kpis = getKpis();
  const upcoming = getUpcomingRdvs(5);
  const activity = getActivityFeed(6);

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      <PageHeader
        eyebrow={fmtLongDateFr(TODAY)}
        title="Tableau de bord"
        description="Aperçu de l'activité du cabinet et des rendez-vous à venir."
        actions={
          <>
            <Button asChild variant="outline" size="sm">
              <Link href="/admin/agenda">
                <Calendar className="h-4 w-4" />
                Voir l'agenda
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/admin/rdv?new=1">Nouveau RDV</Link>
            </Button>
          </>
        }
      />

      {/* KPI grid */}
      <section aria-label="Indicateurs clés" className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={Calendar}
          label="RDV cette semaine"
          value={fmtInt(kpis.rdvThisWeek.value)}
          deltaPct={kpis.rdvThisWeek.deltaPct}
          deltaLabel={kpis.rdvThisWeek.label}
        />
        <KpiCard
          icon={UserPlus}
          label="Nouveaux patients (30 j)"
          value={fmtInt(kpis.newPatients30d.value)}
          deltaPct={kpis.newPatients30d.deltaPct}
          deltaLabel={kpis.newPatients30d.label}
        />
        <KpiCard
          icon={CheckCheck}
          label="Taux de confirmation"
          value={kpis.confirmationRate.value}
          suffix="%"
          deltaPct={kpis.confirmationRate.deltaPct}
          deltaLabel={kpis.confirmationRate.label}
        />
        <KpiCard
          icon={Star}
          label="Note Google"
          value={kpis.googleRating.value.toFixed(1)}
          suffix="/ 5"
          footer={
            <p className="text-[11px] text-muted-foreground">
              Basée sur {kpis.googleRating.reviews} avis · maintenue sur 12 mois
            </p>
          }
        />
      </section>

      {/* Quick actions */}
      <section aria-label="Actions rapides" className="mt-6">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
          Actions rapides
        </h2>
        <QuickActions />
      </section>

      {/* Main two-column area */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Activity feed */}
        <section
          aria-label="Activité récente"
          className="rounded-2xl border border-border bg-card p-4 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display text-base text-foreground">Activité récente</h2>
            <Link
              href="/admin/rdv"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-accent transition-colors"
            >
              Tout voir <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <ActivityFeed events={activity} />
        </section>

        {/* Upcoming RDVs */}
        <section
          aria-label="Prochains rendez-vous"
          className="rounded-2xl border border-border bg-card p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display text-base text-foreground">Prochains RDV</h2>
            <Link
              href="/admin/agenda"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-accent transition-colors"
            >
              Agenda <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <UpcomingList rdvs={upcoming} />
        </section>
      </div>
    </div>
  );
}
