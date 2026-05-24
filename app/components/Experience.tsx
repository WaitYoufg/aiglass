"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Plane, Users, BookOpen, MapPin, Lightbulb } from "lucide-react";

const scenes = [
  {
    icon: Plane,
    title: "旅行出行",
    desc: "实时翻译路牌、菜单与对话，AR 导航叠加真实路面，让异国他乡如同故土。",
    gradient: "from-blue-600/15 to-cyan-600/10",
    borderColor: "rgba(59,130,246,0.2)",
    iconColor: "#60a5fa",
    accent: "rgba(59,130,246,0.3)",
  },
  {
    icon: Users,
    title: "商务会议",
    desc: "自动记录会议要点，识别关键决策，会后即刻生成结构化摘要，专注不遗忘。",
    gradient: "from-purple-600/15 to-violet-600/10",
    borderColor: "rgba(139,92,246,0.2)",
    iconColor: "#a78bfa",
    accent: "rgba(139,92,246,0.3)",
  },
  {
    icon: BookOpen,
    title: "学习成长",
    desc: "扫描词汇即时解析，朗读内容同步字幕，将碎片时间转化为深度学习体验。",
    gradient: "from-indigo-600/15 to-blue-600/10",
    borderColor: "rgba(99,102,241,0.2)",
    iconColor: "#818cf8",
    accent: "rgba(99,102,241,0.3)",
  },
  {
    icon: MapPin,
    title: "城市探索",
    desc: "建筑识别、历史信息叠加、附近推荐实时呈现，每一个街角都成为发现之旅。",
    gradient: "from-teal-600/15 to-cyan-600/10",
    borderColor: "rgba(20,184,166,0.2)",
    iconColor: "#2dd4bf",
    accent: "rgba(20,184,166,0.3)",
  },
  {
    icon: Lightbulb,
    title: "创意工作",
    desc: "灵感闪现即刻语音备忘，视野内容秒变参考资料，创作流不再被打断。",
    gradient: "from-amber-600/15 to-orange-600/10",
    borderColor: "rgba(245,158,11,0.2)",
    iconColor: "#fbbf24",
    accent: "rgba(245,158,11,0.3)",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom center, rgba(59,130,246,0.05) 0%, transparent 60%)",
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
            使用场景
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            融入每一个
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #60a5fa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              生活与工作时刻
            </span>
          </h2>
          <p className="mt-5 text-white/40 text-base max-w-md mx-auto leading-relaxed">
            无论是旅途、职场还是探索，NeuraLens 总在你最需要的时刻，
            安静地为你打开更多可能。
          </p>
        </motion.div>

        {/* Scene cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {scenes.map((scene, i) => (
            <SceneCard key={scene.title} scene={scene} index={i} inView={inView} />
          ))}

          {/* Last card: CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <div
              className="h-full min-h-[200px] flex flex-col items-center justify-center p-8 rounded-2xl text-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(139,92,246,0.08) 0%, rgba(59,130,246,0.08) 100%)",
                border: "1px solid rgba(139,92,246,0.15)",
              }}
            >
              <div
                className="text-3xl font-bold mb-2"
                style={{
                  background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                你的场景
              </div>
              <p className="text-sm text-white/40 mb-6">NeuraLens 适应你的生活方式</p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(139,92,246,0.3)" }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-2.5 rounded-full text-sm font-medium text-white"
                style={{
                  background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
                }}
              >
                探索更多
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SceneCard({
  scene,
  index,
  inView,
}: {
  scene: (typeof scenes)[0];
  index: number;
  inView: boolean;
}) {
  const Icon = scene.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1 + index * 0.09 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="group relative p-7 rounded-2xl overflow-hidden cursor-default transition-all duration-300"
      style={{
        background: `linear-gradient(135deg, ${scene.gradient.replace("from-", "").replace("to-", "")})`,
        border: `1px solid ${scene.borderColor}`,
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Hover glow overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at top left, ${scene.accent.replace("0.3", "0.12")} 0%, transparent 60%)`,
          boxShadow: `inset 0 0 0 1px ${scene.borderColor.replace("0.2", "0.35")}`,
        }}
      />

      {/* Abstract background shape */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none opacity-30 group-hover:opacity-50 transition-opacity duration-400"
        style={{
          background: `radial-gradient(ellipse, ${scene.accent.replace("0.3", "0.4")} 0%, transparent 70%)`,
          filter: "blur(20px)",
          transform: "translate(30%, -30%)",
        }}
      />

      {/* Icon */}
      <div
        className="relative w-10 h-10 rounded-xl flex items-center justify-center mb-5"
        style={{
          background: `${scene.accent.replace("0.3", "0.12")}`,
          border: `1px solid ${scene.borderColor}`,
        }}
      >
        <Icon size={18} style={{ color: scene.iconColor }} />
      </div>

      <h3 className="text-base font-semibold text-white mb-2 relative">{scene.title}</h3>
      <p className="text-sm text-white/40 leading-relaxed relative">{scene.desc}</p>
    </motion.div>
  );
}
