"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Globe,
  Eye,
  FileText,
  Navigation,
  Bell,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "实时翻译",
    desc: "支持 40+ 种语言即时翻译，出行、会议、社交场景无缝切换，语言不再是边界。",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "#60a5fa",
    glowColor: "rgba(59,130,246,0.15)",
  },
  {
    icon: Eye,
    title: "视觉理解",
    desc: "通过内置摄像头识别物体、扫描文字、分析场景，AI 为你看见更多。",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "#a78bfa",
    glowColor: "rgba(139,92,246,0.15)",
  },
  {
    icon: FileText,
    title: "会议记录",
    desc: "自动识别语音内容，结构化整理会议要点，让你专注当下，遗忘不再发生。",
    color: "from-indigo-500/20 to-blue-500/20",
    iconColor: "#818cf8",
    glowColor: "rgba(99,102,241,0.15)",
  },
  {
    icon: Navigation,
    title: "导航提示",
    desc: "AR 路线投影直接叠加在你的视野中，步行、驾车、旅行，路标不再迷失。",
    color: "from-teal-500/20 to-cyan-500/20",
    iconColor: "#2dd4bf",
    glowColor: "rgba(20,184,166,0.15)",
  },
  {
    icon: Bell,
    title: "场景通知",
    desc: "根据你的位置、日程和行为，智能过滤无效信息，只推送真正重要的内容。",
    color: "from-amber-500/20 to-orange-500/20",
    iconColor: "#fbbf24",
    glowColor: "rgba(245,158,11,0.15)",
  },
  {
    icon: ShieldCheck,
    title: "隐私优先",
    desc: "所有 AI 推理本地完成，物理隐私指示灯实时告知，你的数据只属于你。",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "#34d399",
    glowColor: "rgba(52,211,153,0.15)",
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(139,92,246,0.06) 0%, transparent 70%)",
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
            核心功能
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            为你而生的
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #60a5fa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              六大智能能力
            </span>
          </h2>
          <p className="mt-5 text-white/40 text-base max-w-lg mx-auto leading-relaxed">
            从语言到视觉，从记忆到导航，
            NeuraLens 让 AI 的力量在你最需要的时刻静静呈现。
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
  inView,
}: {
  feature: (typeof features)[0];
  index: number;
  inView: boolean;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1 + index * 0.08 }}
      whileHover={{ y: -6, borderColor: `rgba(255,255,255,0.12)` }}
      className="group relative p-7 rounded-2xl transition-all duration-400 cursor-default overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${feature.glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Icon */}
      <div
        className="relative w-11 h-11 rounded-xl flex items-center justify-center mb-5"
        style={{
          background: `linear-gradient(135deg, ${feature.glowColor.replace("0.15", "0.2")} 0%, rgba(255,255,255,0.03) 100%)`,
          border: `1px solid ${feature.glowColor.replace("0.15", "0.25")}`,
        }}
      >
        <Icon size={20} style={{ color: feature.iconColor }} />
      </div>

      {/* Content */}
      <h3 className="text-base font-semibold text-white mb-3 relative">{feature.title}</h3>
      <p className="text-sm text-white/40 leading-relaxed relative">{feature.desc}</p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{
          background: `linear-gradient(to right, transparent, ${feature.iconColor}60, transparent)`,
        }}
      />
    </motion.div>
  );
}
