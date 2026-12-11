'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import {
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  KeyRound,
  Mail,
  MapPin,
  Radio,
  Rss,
  Send,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  CONNECT_LINKS,
  SKILL_RADAR_DATA,
  SYSTEM_ENV_SPECS,
  TIMELINE_NODES,
} from '@/data/garden-extended';

function ConnectIcon({ id }: { id: string }) {
  switch (id) {
    case 'github':
      return <Github className="h-4 w-4 text-cyber-cyan" />;
    case 'telegram':
      return <Send className="h-4 w-4 text-cyber-sky" />;
    case 'rss':
      return <Rss className="h-4 w-4 text-cyber-amber" />;
    case 'pgp':
      return <KeyRound className="h-4 w-4 text-cyber-purple" />;
    default:
      return <Mail className="h-4 w-4 text-cyber-emerald" />;
  }
}

export function AboutDossier() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyber-emerald">
          06 // OPERATOR PROFILE &amp; LIVE STATUS
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-ink mt-0.5">关于与近期状态</h1>
      </div>

      {/* 3-Column Personal Dossier Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Avatar + Bio + Skill Radar + NOW */}
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-4 space-y-5"
        >
          {/* Holographic Identity Card */}
          <div className="garden-card garden-card-hover rounded-2xl p-5 space-y-5">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-3">
                <div className="h-24 w-24 rounded-full p-[2px] bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-cyber-emerald shadow-cyber-glow">
                  <div className="h-full w-full rounded-full bg-[#090D12] flex items-center justify-center">
                    <Terminal className="h-10 w-10 text-[#00F0FF]" />
                  </div>
                </div>
                <span
                  className="absolute bottom-1 right-1 h-4 w-4 rounded-full bg-cyber-emerald border-2 border-[var(--bg-base)] shadow-[0_0_10px_var(--accent-emerald)]"
                  title="Online"
                />
              </div>

              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyber-cyan">
                DIGITAL CREATOR // EXCALIBUR
              </div>
              <h2 className="mt-1 text-lg font-bold text-ink">KingPenguinMan</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted max-w-xs">
                数字花园园丁 · 热爱计算机网络、网络安全、逆向调试与自动化工作流。信奉 “Try to be not perfect”，持续构建属于自己的常青知识网络。
              </p>
            </div>

            {/* Skill Radar Chart */}
            <div className="border-t border-[var(--card-border)] pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                  SKILL DOSSIER
                </span>
                <span className="font-mono text-[10px] text-cyber-cyan">能力雷达图</span>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="72%" data={SKILL_RADAR_DATA}>
                    <PolarGrid stroke="rgba(148, 163, 184, 0.22)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(9, 13, 18, 0.92)',
                        border: '1px solid rgba(0, 240, 255, 0.35)',
                        borderRadius: '10px',
                        fontSize: '11px',
                        fontFamily: 'monospace',
                        color: '#E2E8F0',
                      }}
                    />
                    <Radar
                      name="能力指数"
                      dataKey="score"
                      stroke="#00F0FF"
                      strokeWidth={2}
                      fill="#00F0FF"
                      fillOpacity={0.22}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* NOW // Current Focus Card */}
          <div className="garden-card garden-card-hover rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-cyber-emerald animate-pulse" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  NOW // 近期专注
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
                <MapPin className="h-3 w-3 text-cyber-cyan" />
                China · UTC+8
              </span>
            </div>

            <ul className="space-y-2 text-xs text-ink/90">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-cyan" />
                <span>深度打磨 DIGITAL GARDEN 双链知识库与可视化图谱体验</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-purple" />
                <span>系统复盘计算机网络底层协议、网络安全攻防与边缘无服务器架构</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-emerald" />
                <span>探索 AI Agent 辅助知识沉淀与低摩擦写作工作流</span>
              </li>
            </ul>
          </div>
        </motion.aside>

        {/* MIDDLE COLUMN: TIMELINE // 轨迹与节点 */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06 }}
          className="lg:col-span-4"
        >
          <div className="garden-card rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-cyber-cyan" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  TIMELINE // 轨迹与节点
                </h2>
              </div>
              <span className="font-mono text-[10px] text-muted">CHRONICLE</span>
            </div>

            <div className="relative space-y-5 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-cyber-cyan via-cyber-purple/50 to-transparent">
              {TIMELINE_NODES.map((node, idx) => (
                <div key={node.date} className="relative pl-7 group">
                  <span
                    className={`absolute left-[4px] top-1.5 h-3 w-3 rounded-full ring-4 ring-[var(--bg-base)] ${
                      idx === 0
                        ? 'bg-cyber-cyan shadow-[0_0_12px_var(--accent-cyan-glow)]'
                        : 'bg-cyber-purple/80 shadow-[0_0_8px_var(--accent-purple-glow)]'
                    }`}
                  />
                  <div className="rounded-xl border border-[var(--card-border)] bg-surface/45 p-3.5 transition-colors group-hover:border-cyber-cyan/45">
                    <div className="flex items-center justify-between gap-2 mb-1.5 font-mono text-[10px]">
                      <span className="text-cyber-cyan font-semibold">{node.date}</span>
                      <span className="rounded border border-cyber-purple/30 bg-cyber-purple/10 px-1.5 py-0.5 text-[9px] text-cyber-purple">
                        {node.tag}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-ink leading-snug">{node.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{node.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* RIGHT COLUMN: RSS & CONNECT + SYSTEM ENVIRONMENT */}
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.12 }}
          className="lg:col-span-4 space-y-5"
        >
          {/* RSS & CONNECT */}
          <div className="garden-card garden-card-hover rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                RSS &amp; CONNECT
              </h2>
              <span className="font-mono text-[10px] text-muted">一键复制 / 外部节点</span>
            </div>

            <div className="space-y-2.5">
              {CONNECT_LINKS.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--card-border)] bg-surface/45 px-3.5 py-2.5 hover:border-cyber-cyan/45 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--card-border)] bg-surface/70">
                        <ConnectIcon id={item.id} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-ink">{item.label}</div>
                        <div className="truncate font-mono text-[10px] text-muted">{item.value}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.copyValue)}
                        className="flex h-7 items-center gap-1 rounded-lg border border-[var(--card-border)] px-2 font-mono text-[10px] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
                        title={`复制 ${item.label}`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3 text-cyber-emerald" />
                            <span className="text-cyber-emerald">已复制</span>
                          </>
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--card-border)] text-muted hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors"
                          aria-label={`访问 ${item.label}`}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SYSTEM ENVIRONMENT */}
          <div className="garden-card garden-card-hover rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-cyber-purple" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  SYSTEM ENVIRONMENT
                </h2>
              </div>
              <span className="font-mono text-[10px] text-cyber-emerald">WORKFLOW</span>
            </div>

            <div className="space-y-2">
              {SYSTEM_ENV_SPECS.map((spec) => (
                <div
                  key={spec.key}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--card-border)] bg-surface/40 px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-cyber-cyan shrink-0">{spec.key}</span>
                  <span className="text-ink/90 text-right truncate">{spec.val}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
