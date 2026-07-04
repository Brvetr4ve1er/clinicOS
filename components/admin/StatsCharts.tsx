"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import type {
  FunnelStage,
  PatientGrowthPoint,
  ServiceBreakdown,
  WeeklyStat,
} from "@/lib/admin/types";
import { fmtInt, fmtPct } from "@/lib/admin/format";

// Token-aware palette — readable on brand background
const PALETTE = [
  "hsl(167, 61%, 26%)",
  "hsl(159, 56%, 40%)",
  "hsl(190, 60%, 45%)",
  "hsl(220, 60%, 55%)",
  "hsl(265, 50%, 60%)",
  "hsl(30, 80%, 55%)",
  "hsl(0, 70%, 60%)",
  "hsl(45, 75%, 55%)",
];

const TOOLTIP_STYLE: React.CSSProperties = {
  background: "hsl(0, 0%, 100%)",
  border: "1px solid hsl(150, 14%, 90%)",
  borderRadius: 12,
  padding: "8px 10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
  fontSize: 12,
};

const LABEL_STYLE: React.CSSProperties = {
  color: "hsl(225, 35%, 14%)",
  fontWeight: 600,
  marginBottom: 4,
};

const AXIS_STYLE = { fill: "hsl(218, 17%, 35%)", fontSize: 11 };

// ---------- Chart card wrapper ----------
function ChartCard({
  title,
  description,
  meta,
  className,
  children,
}: {
  title: string;
  description?: string;
  meta?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-2xl border border-border bg-card p-4 shadow-sm",
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h2 className="font-display text-base text-foreground leading-tight">{title}</h2>
          {description ? (
            <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
          ) : null}
        </div>
        {meta ? <div className="text-xs text-muted-foreground">{meta}</div> : null}
      </div>
      <div className="flex-1 min-h-[240px]">{children}</div>
    </section>
  );
}

// ---------- Weekly RDV line ----------
export function WeeklyRdvChart({ data }: { data: WeeklyStat[] }) {
  const total = data.reduce((s, w) => s + w.count, 0);
  return (
    <ChartCard
      title="RDV par semaine"
      description="12 dernières semaines"
      meta={
        <span>
          Total <span className="text-foreground font-medium">{fmtInt(total)}</span>
        </span>
      }
    >
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data} margin={{ top: 10, right: 14, left: -14, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(150, 14%, 90%)" />
          <XAxis dataKey="weekLabel" tick={AXIS_STYLE} tickLine={false} axisLine={false} />
          <YAxis tick={AXIS_STYLE} tickLine={false} axisLine={false} width={36} />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            labelStyle={LABEL_STYLE}
            formatter={(v: number) => [`${v} RDV`, ""]}
            labelFormatter={(label) => `Semaine ${label}`}
          />
          <Line
            type="monotone"
            dataKey="count"
            stroke="hsl(167, 61%, 26%)"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "hsl(167, 61%, 26%)", strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

// ---------- Service donut ----------
export function ServiceDonutChart({ data }: { data: ServiceBreakdown[] }) {
  const total = data.reduce((s, d) => s + d.count, 0);
  return (
    <ChartCard
      title="Répartition par service"
      description="Sur toute la période"
      meta={
        <span>
          {fmtInt(total)} RDV répartis sur {data.filter((d) => d.count > 0).length} services
        </span>
      }
    >
      <div className="flex flex-col md:flex-row items-center gap-4 h-full">
        <ResponsiveContainer width="100%" height={220} className="flex-1">
          <PieChart>
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              labelStyle={LABEL_STYLE}
              formatter={(v: number, _: string, props) => [
                `${v} RDV (${fmtPct(((v as number) / Math.max(1, total)) * 100)})`,
                (props as { payload?: { labelFr: string } })?.payload?.labelFr ?? "",
              ]}
            />
            <Pie
              data={data.filter((d) => d.count > 0)}
              dataKey="count"
              nameKey="labelFr"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              stroke="hsl(0, 0%, 100%)"
              strokeWidth={2}
            >
              {data
                .filter((d) => d.count > 0)
                .map((_, i) => (
                  <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <ul className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-1.5 text-xs">
          {data.map((d, i) => (
            <li key={d.service} className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 min-w-0">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ background: PALETTE[i % PALETTE.length] }}
                  aria-hidden="true"
                />
                <span className="truncate text-foreground/80">{d.labelFr}</span>
              </span>
              <span className="text-muted-foreground tabular-nums">{fmtPct(d.share)}</span>
            </li>
          ))}
        </ul>
      </div>
    </ChartCard>
  );
}

// ---------- Conversion funnel ----------
export function FunnelChart({ data }: { data: FunnelStage[] }) {
  const first = data[0]?.count ?? 1;
  const enriched = data.map((d) => ({
    ...d,
    conversionPct: Math.round((d.count / first) * 100),
  }));

  return (
    <ChartCard
      title="Tunnel de conversion"
      description="Du visiteur au RDV WhatsApp envoyé"
      meta={
        <span>
          {fmtPct(((data[data.length - 1]?.count ?? 0) / first) * 100)} taux final
        </span>
      }
    >
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          layout="vertical"
          data={enriched}
          margin={{ top: 5, right: 24, left: 8, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(150, 14%, 90%)" horizontal={false} />
          <XAxis type="number" tick={AXIS_STYLE} tickLine={false} axisLine={false} />
          <YAxis
            type="category"
            dataKey="labelFr"
            tick={AXIS_STYLE}
            tickLine={false}
            axisLine={false}
            width={130}
          />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            labelStyle={LABEL_STYLE}
            formatter={(v: number, _: string, props) => {
              const payload = (props as { payload?: { conversionPct: number } })?.payload;
              return [`${fmtInt(v)} (${payload?.conversionPct ?? 0}% du haut)`, "Volume"];
            }}
          />
          <Bar dataKey="count" radius={[0, 6, 6, 0]}>
            {enriched.map((_, i) => (
              <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

// ---------- Patient growth area ----------
export function PatientGrowthChart({ data }: { data: PatientGrowthPoint[] }) {
  const last = data[data.length - 1]?.total ?? 0;
  const first = data[0]?.total ?? 0;
  const delta = last - first;

  return (
    <ChartCard
      title="Croissance patients"
      description="Cumul sur 6 mois"
      meta={
        <span>
          <span className="text-foreground font-medium">{fmtInt(last)}</span> au total ·{" "}
          <span className="text-emerald-700">+{delta}</span>
        </span>
      }
    >
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 10, right: 14, left: -14, bottom: 0 }}>
          <defs>
            <linearGradient id="patientGrowthFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(167, 61%, 26%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(167, 61%, 26%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(150, 14%, 90%)" />
          <XAxis dataKey="monthLabel" tick={AXIS_STYLE} tickLine={false} axisLine={false} />
          <YAxis tick={AXIS_STYLE} tickLine={false} axisLine={false} width={36} />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            labelStyle={LABEL_STYLE}
            formatter={(v: number, name: string) => [
              fmtInt(v),
              name === "total" ? "Total" : "Nouveaux",
            ]}
          />
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: 11, paddingTop: 6 }}
            formatter={(v) => (v === "total" ? "Total patients" : "Nouveaux")}
          />
          <Area
            type="monotone"
            dataKey="total"
            stroke="hsl(167, 61%, 26%)"
            strokeWidth={2}
            fill="url(#patientGrowthFill)"
          />
          <Line type="monotone" dataKey="new" stroke="hsl(159, 56%, 40%)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
