"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  { value: "32g", label: "超轻镜架", desc: "钛合金框架" },
  { value: "AI", label: "实时助手", desc: "本地 + 云端混合" },
  { value: "AR", label: "空间音频", desc: "定向声场技术" },
  { value: "私密", label: "本地处理", desc: "数据不离设备" },
];

const tags = [
  { text: "32g 超轻镜架", pos: "top-[15%] left-[2%]", dir: "right" },
  { text: "实时 AI 助手", pos: "top-[15%] right-[2%]", dir: "left" },
  { text: "空间定向音频", pos: "bottom-[18%] left-[2%]", dir: "right" },
  { text: "本地隐私处理", pos: "bottom-[18%] right-[2%]", dir: "left" },
];

export default function ProductShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="product" ref={ref} className="relative py-32 overflow-hidden">
      {/* Subtle background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span
            className="inline-block mb-4 text-xs tracking-widest uppercase font-medium"
            style={{ color: "rgba(139,92,246,0.8)" }}
          >
            产品展示
          </span>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
            设计为隐形，
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #60a5fa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              生来为理解。
            </span>
          </h2>
          <p className="mt-6 text-white/40 text-base lg:text-lg max-w-xl mx-auto leading-relaxed">
            每一个细节都为极致体验而生，轻薄到你忘记它的存在，
            智能到让世界为你重新诠释。
          </p>
        </motion.div>

        {/* Product visual + tags */}
        <div className="relative flex items-center justify-center mb-20">
          {/* Central product illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative z-10"
          >
            <ProductModel />
          </motion.div>

          {/* Floating tag labels */}
          {tags.map((tag, i) => (
            <motion.div
              key={tag.text}
              initial={{ opacity: 0, x: tag.dir === "right" ? -20 : 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.12 }}
              className={`absolute ${tag.pos} hidden lg:flex items-center gap-2`}
            >
              {tag.dir === "right" && (
                <div
                  className="h-px flex-1 min-w-[40px]"
                  style={{
                    background: "linear-gradient(to right, transparent, rgba(139,92,246,0.4))",
                  }}
                />
              )}
              <div
                className="px-4 py-2 rounded-full text-xs font-medium text-white/70 whitespace-nowrap"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(16px)",
                }}
              >
                {tag.text}
              </div>
              {tag.dir === "left" && (
                <div
                  className="h-px flex-1 min-w-[40px]"
                  style={{
                    background: "linear-gradient(to left, transparent, rgba(59,130,246,0.4))",
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Highlights grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
              whileHover={{ y: -4, borderColor: "rgba(139,92,246,0.3)" }}
              className="p-6 rounded-2xl text-center transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                className="text-3xl font-bold mb-2"
                style={{
                  background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {item.value}
              </div>
              <div className="text-sm font-medium text-white/70 mb-1">{item.label}</div>
              <div className="text-xs text-white/30">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductModel() {
  return (
    <div className="relative w-[320px] sm:w-[440px] lg:w-[520px]">
      {/* Glow underneath */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-20 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(139,92,246,0.3) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Main glasses illustration */}
      <svg
        viewBox="0 0 480 160"
        className="w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left lens frame */}
        <rect
          x="10"
          y="30"
          width="190"
          height="100"
          rx="24"
          stroke="url(#prodGrad1)"
          strokeWidth="1.5"
          fill="rgba(139,92,246,0.035)"
        />
        {/* Left lens highlight */}
        <path
          d="M30 42 Q80 34 190 50"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          fill="none"
        />

        {/* Right lens frame */}
        <rect
          x="280"
          y="30"
          width="190"
          height="100"
          rx="24"
          stroke="url(#prodGrad2)"
          strokeWidth="1.5"
          fill="rgba(59,130,246,0.035)"
        />
        {/* Right lens highlight */}
        <path
          d="M300 42 Q350 34 460 50"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          fill="none"
        />

        {/* Bridge */}
        <path
          d="M200 80 Q240 62 280 80"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Left arm */}
        <path
          d="M10 70 L-10 75"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Right arm */}
        <path
          d="M470 70 L490 75"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Left lens: AR UI elements */}
        <rect x="30" y="55" width="60" height="1" fill="rgba(6,182,212,0.5)" rx="0.5" />
        <rect x="30" y="63" width="45" height="1" fill="rgba(6,182,212,0.3)" rx="0.5" />
        <rect x="30" y="71" width="52" height="1" fill="rgba(6,182,212,0.4)" rx="0.5" />
        <rect x="30" y="79" width="38" height="1" fill="rgba(6,182,212,0.2)" rx="0.5" />
        <circle cx="110" cy="67" r="5" fill="none" stroke="rgba(6,182,212,0.6)" strokeWidth="0.8" />
        <circle cx="110" cy="67" r="2" fill="rgba(6,182,212,0.4)" />

        {/* Right lens: navigation/info elements */}
        <circle cx="380" cy="80" r="30" fill="none" stroke="rgba(139,92,246,0.2)" strokeWidth="0.8" />
        <circle cx="380" cy="80" r="20" fill="none" stroke="rgba(139,92,246,0.3)" strokeWidth="0.8" />
        <circle cx="380" cy="80" r="4" fill="rgba(139,92,246,0.6)" />
        <line x1="380" y1="50" x2="380" y2="56" stroke="rgba(139,92,246,0.5)" strokeWidth="1" />
        <line x1="380" y1="104" x2="380" y2="110" stroke="rgba(139,92,246,0.5)" strokeWidth="1" />
        <line x1="350" y1="80" x2="356" y2="80" stroke="rgba(139,92,246,0.5)" strokeWidth="1" />
        <line x1="404" y1="80" x2="410" y2="80" stroke="rgba(139,92,246,0.5)" strokeWidth="1" />

        {/* Sensor dot on bridge */}
        <circle cx="240" cy="73" r="2.5" fill="rgba(255,255,255,0.15)" />
        <circle cx="240" cy="73" r="1" fill="rgba(255,255,255,0.4)" />

        <defs>
          <linearGradient id="prodGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(139,92,246,0.9)" />
            <stop offset="100%" stopColor="rgba(59,130,246,0.5)" />
          </linearGradient>
          <linearGradient id="prodGrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(59,130,246,0.9)" />
            <stop offset="100%" stopColor="rgba(139,92,246,0.5)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
