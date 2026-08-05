"use client";

import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TooltipContentProps } from "recharts/types/component/Tooltip";
import type { AspekKepuasan } from "@/data/wisataPlus";
import { formatSkor } from "@/lib/format";
import type { Locale } from "@/lib/i18n";

export interface AspekKepuasanChartProps {
  aspekList: AspekKepuasan[];
  locale: Locale;
  /** Label kolom skor di tooltip, mis. "dari 5" / "of 5" */
  skorMaksLabel: string;
}

function ChartTooltip({
  active,
  payload,
  locale,
  skorMaksLabel,
}: Partial<TooltipContentProps<number, string>> & { locale: Locale; skorMaksLabel: string }) {
  if (!active || !payload?.length) return null;
  const aspek = payload[0]?.payload as AspekKepuasan | undefined;
  if (!aspek) return null;

  return (
    <div className="rounded-[4px] border border-cream-200 bg-cream-50 px-3.5 py-2.5 shadow-lg">
      <p className="text-xs font-semibold text-dark-900">{aspek.label}</p>
      <p className="mt-1 text-xs text-cream-500">
        {formatSkor(aspek.rataRata, locale)} {skorMaksLabel} · {aspek.kategori}
      </p>
    </div>
  );
}

// Bar dark-900 flat (bukan gold): gold-600 hanya kontras ~2:1 di atas
// kanvas cream (gagal ambang 3:1 untuk elemen grafis), lihat validasi
// palet lewat skill dataviz. Satu hue, tanpa legend (satu seri data).
export function AspekKepuasanChart({ aspekList, locale, skorMaksLabel }: AspekKepuasanChartProps) {
  const chartHeight = aspekList.length * 42 + 16;

  return (
    <div style={{ height: chartHeight }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={aspekList}
          layout="vertical"
          margin={{ top: 0, right: 44, bottom: 0, left: 0 }}
          barCategoryGap={10}
        >
          <XAxis type="number" domain={[0, 5]} hide />
          <YAxis
            type="category"
            dataKey="label"
            width={196}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-dark-700)", fontSize: 13 }}
          />
          <Tooltip
            content={<ChartTooltip locale={locale} skorMaksLabel={skorMaksLabel} />}
            cursor={{ fill: "var(--color-cream-200)", opacity: 0.5 }}
          />
          <Bar dataKey="rataRata" fill="var(--color-dark-900)" radius={4} maxBarSize={20}>
            <LabelList
              dataKey="rataRata"
              position="right"
              formatter={(value) => (typeof value === "number" ? formatSkor(value, locale) : value)}
              style={{ fill: "var(--color-dark-900)", fontSize: 13, fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
