import { Globe, MonitorSmartphone, MousePointerClick } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import {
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
import type { ShortLinkStats } from "@/data/shortlinks";

const PIE_COLORS = ["#E07856", "#3C82AB", "#5A9B6E", "#C89A3E", "#8B5CF6"];
const tooltipStyle = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: 8,
};

export function ShortLinkAnalytics({
  stats,
  fallbackClicks,
}: {
  stats?: ShortLinkStats | null;
  fallbackClicks: number;
}) {
  const byDay = (stats?.byDay ?? []).map((item) => ({ day: item.day.slice(5), value: item.total }));
  const byDevice = (stats?.byDevice ?? []).map((item) => ({
    name: item.device,
    value: item.total,
  }));
  const byCountry = (stats?.byCountry ?? []).map((item) => ({
    name: item.country,
    value: item.total,
  }));
  const byCity = (stats?.byCity ?? []).map((item) => ({ name: item.city, value: item.total }));
  const byBrowser = (stats?.byBrowser ?? []).map((item) => ({
    name: item.browser,
    value: item.total,
  }));
  const history = stats?.history ?? [];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard
          icon={<MousePointerClick className="h-5 w-5 text-primary" />}
          label="Total clics"
          value={stats?.totalClicks ?? fallbackClicks}
        />
        <SummaryCard
          icon={<Globe className="h-5 w-5 text-primary" />}
          label="Pays différents"
          value={byCountry.length}
        />
        <SummaryCard
          icon={<MonitorSmartphone className="h-5 w-5 text-primary" />}
          label="Appareils"
          value={byDevice.length}
        />
      </div>
      <ChartCard title="Clics par jour">
        <LineChart data={byDay}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} />
          <YAxis stroke="var(--muted-foreground)" fontSize={11} />
          <Tooltip contentStyle={tooltipStyle} />
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--primary)"
            strokeWidth={2}
            dot={{ r: 2 }}
          />
        </LineChart>
      </ChartCard>
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Par appareil">
          <PieChart>
            <Pie
              data={byDevice}
              dataKey="value"
              nameKey="name"
              innerRadius={40}
              outerRadius={75}
              paddingAngle={2}
            >
              {byDevice.map((_, index) => (
                <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: 12 }}
            />
          </PieChart>
        </ChartCard>
        <ChartCard title="Par navigateur">
          <BarChart data={byBrowser}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
            <YAxis stroke="var(--muted-foreground)" fontSize={11} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="value" fill="#5A9B6E" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartCard>
        <ChartCard title="Par pays">
          <BarChart data={byCountry}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
            <YAxis stroke="var(--muted-foreground)" fontSize={11} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="value" fill="#3C82AB" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartCard>
        <ChartCard title="Top villes" height="h-56">
          <BarChart data={byCity} layout="vertical" margin={{ left: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis type="number" stroke="var(--muted-foreground)" fontSize={11} />
            <YAxis
              type="category"
              dataKey="name"
              stroke="var(--muted-foreground)"
              fontSize={11}
              width={100}
            />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="value" fill="#C89A3E" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ChartCard>
      </div>
      <section className="rounded-2xl border bg-card p-6">
        <h2 className="mb-4 font-display text-lg font-semibold">Historique des clics</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                {["Date", "Pays", "Ville", "Device", "Navigateur", "Referer"].map((heading) => (
                  <th key={heading} className="px-3 py-2 text-left">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-muted-foreground">
                    Aucun clic pour le moment.
                  </td>
                </tr>
              ) : (
                history.map((click, index) => (
                  <tr key={`${click.clicked_at}-${index}`} className="border-t">
                    <td className="px-3 py-2 text-xs">
                      {new Date(click.clicked_at.replace("Z", "")).toLocaleString("fr-FR", {
                        dateStyle: "short",
                        timeStyle: "medium",
                      })}
                    </td>
                    <td className="px-3 py-2">{click.country ?? "-"}</td>
                    <td className="px-3 py-2">{click.city ?? "-"}</td>
                    <td className="px-3 py-2">{click.device}</td>
                    <td className="px-3 py-2">{click.browser}</td>
                    <td className="px-3 py-2 text-xs text-muted-foreground">
                      {click.referer ?? "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({ icon, label, value }: { icon: ReactNode; label: string; value: number }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card p-4">
      {icon}
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-xl font-bold">{value}</div>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  children,
  height = "h-64",
}: {
  title: string;
  children: ReactElement;
  height?: string;
}) {
  return (
    <section className="rounded-2xl border bg-card p-6">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <div className={`mt-4 ${height}`}>
        <ResponsiveContainer>{children}</ResponsiveContainer>
      </div>
    </section>
  );
}
