'use client';

import React, { useMemo, useState } from 'react';
import { Activity } from 'lucide-react';
import type { RealHeatmapDay } from '@/lib/posts';

const LEVEL_STYLES: Record<RealHeatmapDay['level'], string> = {
  0: 'bg-[var(--heat-0)] border-transparent',
  1: 'bg-[var(--heat-1)] border-cyber-emerald/25',
  2: 'bg-[var(--heat-2)] border-cyber-emerald/40',
  3: 'bg-[var(--heat-3)] border-cyber-emerald/60',
  4: 'bg-[var(--heat-4)] border-cyber-emerald shadow-[0_0_8px_rgba(16,185,129,0.65)]',
};

const WEEK_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'];
const MONTH_LABELS = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function GrowthHeatmap({ data }: { data: RealHeatmapDay[] }) {
  const [hovered, setHovered] = useState<RealHeatmapDay | null>(null);

  const weeks = useMemo(() => {
    const cols: RealHeatmapDay[][] = [];
    for (let i = 0; i < data.length; i += 7) {
      cols.push(data.slice(i, i + 7));
    }
    return cols;
  }, [data]);

  const totalPosts = useMemo(
    () => data.reduce((acc, d) => acc + d.count, 0),
    [data]
  );

  const activeDaysCount = useMemo(
    () => data.filter((d) => d.count > 0).length,
    [data]
  );

  return (
    <div className="garden-card garden-card-hover rounded-2xl p-5 flex flex-col justify-between h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyber-emerald" />
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            PUBLISHING HEATMAP
          </h2>
          <span className="text-xs text-muted">// 真实发布热力图</span>
        </div>

        <div className="font-mono text-[11px] text-muted min-h-[18px] truncate max-w-full">
          {hovered ? (
            hovered.count > 0 ? (
              <span className="text-cyber-emerald">
                {hovered.date} · 发布 {hovered.count} 篇（{hovered.titles[0]}）
              </span>
            ) : (
              <span>{hovered.date} · 无发布记录</span>
            )
          ) : (
            <span>
              2026 年共 <strong className="text-ink">{activeDaysCount}</strong> 个发布日 ·{' '}
              <strong className="text-cyber-emerald">{totalPosts}</strong> 篇真实文章
            </span>
          )}
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[560px]">
          <div className="flex justify-between pl-8 pr-1 mb-1.5 font-mono text-[10px] text-muted">
            {MONTH_LABELS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          <div className="flex gap-1 items-start">
            <div className="grid grid-rows-7 gap-1 pr-1.5 font-mono text-[9px] text-muted leading-none">
              {WEEK_LABELS.map((label, idx) => (
                <span key={idx} className="h-2.5 flex items-center">
                  {label}
                </span>
              ))}
            </div>

            <div
              className="flex-1 grid grid-flow-col gap-1"
              style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-1">
                  {week.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(day)}
                      onBlur={() => setHovered(null)}
                      aria-label={
                        day.count > 0
                          ? `${day.date}: ${day.titles.join(', ')}`
                          : `${day.date}: 无记录`
                      }
                      className={`h-2.5 w-full rounded-[2px] border transition-transform duration-150 hover:scale-150 focus:outline-none ${LEVEL_STYLES[day.level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--card-border)] pt-3 font-mono text-[10px] text-muted">
        <span>DATA SOURCE: <strong className="text-cyber-emerald">SOURCE/_POSTS</strong></span>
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
