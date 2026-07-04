import { Calendar, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  WeeklyRdvChart,
  ServiceDonutChart,
  FunnelChart,
  PatientGrowthChart,
} from "@/components/admin/StatsCharts";
import {
  getConversionFunnel,
  getPatientGrowth,
  getServiceBreakdown,
  getWeeklyRdvCounts,
} from "@/lib/admin/mock";

export default function StatsPage() {
  const weekly = getWeeklyRdvCounts();
  const services = getServiceBreakdown();
  const funnel = getConversionFunnel();
  const growth = getPatientGrowth();

  return (
    <div className="px-4 md:px-6 lg:px-8 pb-12">
      <PageHeader
        eyebrow="Analyse"
        title="Statistiques"
        description="Vue d'ensemble de l'activité du cabinet sur les 12 dernières semaines."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4" />
              12 semaines
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Exporter
            </Button>
          </>
        }
      />

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <WeeklyRdvChart data={weekly} />
        <ServiceDonutChart data={services} />
        <FunnelChart data={funnel} />
        <PatientGrowthChart data={growth} />
      </div>
    </div>
  );
}
