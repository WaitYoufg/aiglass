"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Weight, Battery, Monitor, Volume2, Cpu, Wifi, ShieldCheck } from "lucide-react";

const specs = [
  {
    icon: Weight,
    label: "重量",
    value: "32g",
    detail: "钛合金超轻镜架",
    color: "#60a5fa",
  },
  {
    icon: Battery,
    label: "续航",
    value: "12 小时",
    detail: "持续使用电池寿命",
    color: "#34d399",
  },
  {
    icon: Monitor,
    label: "显示",
    value: "微型 AR 镜片",
    detail: "高分辨率光波导显示",
    color: "#a78bfa",
  },
  {
    icon: Volume2,
    label: "音频",
    value: "空间音频",
    detail: "定向声场扬声器",
    color: "#2dd4bf",
  },
  {
    icon: Cpu,
    label: "AI 引擎",
    value: "本地 + 云端",
    detail: "混合推理架构",
    color: "#f472b6",
  },
  {
    icon: Wifi,
    label: "连接",
    value: "Wi-Fi / 蓝牙",
    detail: "Wi-Fi 6 · BT 5.3",
    color: "#fb923c",
  },
  {
    icon: ShieldCheck,
    label: "隐私",
    value: "物理指示灯",
    detail: "AI 捕获实时提示",
    color: "#fbbf24",
  },
];

export default function Specs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="specs" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(139,92,246,0.3), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block mb-4 text-xs tracking-widest uppercase font-medium"
            style={{ color: "rgba(139,92,246,0.8)" }}
          >
            产品规格
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            精工之下的
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #60a5fa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              技术参数
            </span>
          </h2>
          <p className="mt-5 text-white/40 text-base max-w-md mx-auto">
            每一项参数都是对极致体验的承诺。
          </p>
        </motion.div>

        {/* Specs grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {specs.map((spec, i) => (
            <SpecCard key={spec.label} spec={spec} index={i} inView={inView} />
          ))}

          {/* Spanning summary card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="sm:col-span-2 lg:col-span-3 xl:col-span-1 relative p-7 rounded-2xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.08) 0%, rgba(59,130,246,0.08) 100%)",
              border: "1px solid rgba(139,92,246,0.15)",
            }}
          >
            <div
              className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top right, rgba(139,92,246,0.2) 0%, transparent 70%)",
              }}
            />
            <p className="text-xs text-white/30 uppercase tracking-widest mb-3">整体体验</p>
            <h3 className="text-xl font-bold text-white mb-4 leading-tight">
              极致轻薄，
              <br />
              全天陪伴。
            </h3>
            <p className="text-sm text-white/40 leading-relaxed">
              NeuraLens 以航空级钛合金打造，佩戴重量媲美普通太阳镜，
              续航 12 小时让你从晨到夜从不断线。
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SpecCard({
  spec,
  index,
  inView,
}: {
  spec: (typeof specs)[0];
  index: number;
  inView: boolean;
}) {
  const Icon = spec.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.07 }}
      whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.12)" }}
      className="group p-6 rounded-2xl transition-all duration-300"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Icon */}
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
        style={{
          background: `${spec.color}18`,
          border: `1px solid ${spec.color}30`,
        }}
      >
        <Icon size={16} style={{ color: spec.color }} />
      </div>

      {/* Label */}
      <div className="text-xs text-white/35 uppercase tracking-wider mb-1.5">{spec.label}</div>

      {/* Value */}
      <div className="text-lg font-bold text-white mb-1">{spec.value}</div>

      {/* Detail */}
      <div className="text-xs text-white/30">{spec.detail}</div>

      {/* Bottom accent */}
      <div
        className="mt-4 h-px w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(to right, ${spec.color}60, transparent)`,
        }}
      />
    </motion.div>
  );
}
