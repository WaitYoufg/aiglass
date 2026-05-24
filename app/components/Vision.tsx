"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "98%", label: "免手动交互", desc: "全程语音与视觉驱动" },
  { value: "40+", label: "支持语言数", desc: "打破语言边界" },
  { value: "12h", label: "日常续航", desc: "全天候陪伴不离身" },
];

export default function Vision() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="vision" ref={ref} className="relative py-32 overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradient overlay at edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(59,130,246,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: big headline */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="inline-block mb-5 text-xs tracking-widest uppercase font-medium"
              style={{ color: "rgba(139,92,246,0.8)" }}
            >
              品牌愿景
            </span>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">
              <span className="text-white">AI 静静活在</span>
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 60%, #60a5fa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                你的视野之中。
              </span>
            </h2>

            {/* Decorative line */}
            <div
              className="mt-8 w-20 h-px"
              style={{
                background: "linear-gradient(to right, rgba(139,92,246,0.6), transparent)",
              }}
            />
          </motion.div>

          {/* Right: text + stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-10"
          >
            <p className="text-white/45 text-lg leading-relaxed">
              NeuraLens 为一个未来而生 ——
              在那里，智能不再被锁在手机或电脑里。
              它随你移动，它看见你所看见的，
              在你需要时倾听，在你不需要时悄然隐去。
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.12 }}
                  className="p-5 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div
                    className="text-3xl font-bold mb-1"
                    style={{
                      background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-white/70 mb-1">{stat.label}</div>
                  <div className="text-xs text-white/30">{stat.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Full-width mission statement */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 relative"
        >
          <div
            className="relative p-10 lg:p-14 rounded-3xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.06) 0%, rgba(59,130,246,0.06) 100%)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {/* Decorative corner glows */}
            <div
              className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top right, rgba(139,92,246,0.15) 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute bottom-0 left-0 w-40 h-40 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at bottom left, rgba(59,130,246,0.12) 0%, transparent 70%)",
              }}
            />

            <blockquote className="relative text-2xl lg:text-3xl xl:text-4xl font-bold text-white/80 leading-relaxed text-center max-w-3xl mx-auto">
              "让 AI 成为你眼前的
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                第二大脑。
              </span>
              "
            </blockquote>

            <p className="mt-6 text-center text-sm text-white/30 tracking-widest uppercase">
              NeuraLens 核心使命
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
