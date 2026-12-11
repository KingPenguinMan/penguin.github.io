'use client';

import React, { useMemo, useState } from 'react';
import { Activity } from 'lucide-react';
import type { RealHeatmapDay } from '@/lib/posts';

const LEVEL_STYLES: Record<RealHeatmapDay['level'], string> = {
  0: 'bg-[var(--heat-0)] border-transparent',
  1: 'bg-[var(--heat-1)] border-cyber-emerald/20',
  2: 'bg-[var(--heat-2)] border-cyber-emerald/35',
  3: 'bg-[var(--heat-3)] border-cyber-emerald/55',
  4: 'bg-[var(--heat-4)] border-cyber-emerald shadow-[0_0_8px_rgba(16,185,129,0.55)]',
};

const WEEK_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'];
const MONTH_LABELS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function GrowthHeatmap({ data }: { data: RealHeatmapDay[] }) {
  const [hovered, setHovered] = useState<RealHeatmapDay | null>(null);

  const weeks = useMemo(() => {
    const cols: RealHeatmapDay[][] = [];
    for (let i = 0; i < data.length; i += 7) {
      cols.push(data.slice(i, i + 7));
    }
    return cols;
  }, [data]);

  const totalWrites = useMemo(
    () => data.reduce((acc, d) => acc + d.count, 0),
    [data]
  );

  return (
    <div className="garden-card garden-card-hover rounded-2xl p-5 flex flex-col justify-between h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyber-emerald" />
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            GROWTH HEATMAP
          </h2>
          <span className="text-xs text-muted">// 知识活跃度</span>
        </div>

        <div className="font-mono text-[11px] text-muted min-h-[18px]">
          {hovered ? (
            <span className="text-cyber-emerald">
              {hovered.date} · {hovered.count > 0 ? `${hovered.count} 次生长记录` : '静默沉淀'}
            </span>
          ) : (
            <span>近 22 周累计 <strong className="text-ink">{totalWrites}</strong> 次写入与思考</span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[420px]">
          <div className="flex justify-between pl-8 pr-1 mb-1.5 font-mono text-[10px] text-muted">
            {MONTH_LABELS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          <div className="flex gap-1.5 items-start">
            <div className="grid grid-rows-7 gap-1.5 pr-1.5 font-mono text-[9px] text-muted leading-none">
              {WEEK_LABELS.map((label, idx) => (
                <span key={idx} className="h-3 flex items-center">
                  {label}
                </span>
              ))}
            </div>

            <div
              className="flex-1 grid grid-flow-col gap-1.5"
              style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-1.5">
                  {week.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(day)}
                      onBlur={() => setHovered(null)}
                      aria-label={`${day.date}: ${day.count} 次记录`}
                      className={`h-3 w-full rounded-[3px] border transition-transform duration-150 hover:scale-125 focus:outline-none ${LEVEL_STYLES[day.level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--card-border)] pt-3 font-mono text-[10px] text-muted">
        <span>NODE: <strong className="text-cyber-emerald">128374.XYZ</strong></span>
        <div className="flex items-center gap-1.5">
          <span>LESS</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`h-2.5 w-2.5 rounded-[2px] border ${LEVEL_STYLES[lvl]}`}
            />
          ))}
          <span>MORE</span>
        </div>
      </div>
    </div>
  );
}
