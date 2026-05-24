"use client";

import { motion } from "framer-motion";

function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Background radial glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(ellipse, rgba(139,92,246,0.5) 0%, rgba(59,130,246,0.3) 40%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-10 animate-float-slow"
          style={{
            background: "radial-gradient(ellipse, rgba(6,182,212,0.6) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full opacity-10 animate-float"
          style={{
            background: "radial-gradient(ellipse, rgba(59,130,246,0.6) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
        {/* Left: text */}
        <div className="flex-1 text-center lg:text-left max-w-2xl">
          {/* Tag */}
          <FadeUp delay={0.1} className="inline-flex items-center gap-2 mb-8">
            <span
              className="px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
              style={{
                background: "rgba(139,92,246,0.12)",
                border: "1px solid rgba(139,92,246,0.25)",
                color: "#a78bfa",
              }}
            >
              AI 驱动智能眼镜
            </span>
          </FadeUp>

          {/* Main headline */}
          <FadeUp delay={0.2}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight mb-6">
              <span className="block text-white">看见世界，</span>
              <span
                className="block"
                style={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #60a5fa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                以 AI 思考。
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.35}>
            <p className="text-base lg:text-lg text-white/45 leading-relaxed mb-10 max-w-xl">
              NeuraLens 将人工智能、空间感知与可穿戴设计融为一体，
              打造一款几乎感觉不到存在的智能眼镜，
              让 AI 真正成为你眼前的第二大脑。
            </p>
          </FadeUp>

          {/* Buttons */}
          <FadeUp delay={0.5}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.a
                href="#product"
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(139,92,246,0.4)" }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3.5 rounded-full text-sm font-medium text-white"
                style={{
                  background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                  boxShadow: "0 0 20px rgba(139,92,246,0.25)",
                }}
              >
                探索产品
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{
                  scale: 1.03,
                  borderColor: "rgba(139,92,246,0.6)",
                  background: "rgba(139,92,246,0.08)",
                }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3.5 rounded-full text-sm font-medium text-white/70 hover:text-white transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.12)" }}
              >
                预约演示
              </motion.a>
            </div>
          </FadeUp>

          {/* Stats row */}
          <FadeUp delay={0.65}>
            <div className="mt-14 flex gap-10 justify-center lg:justify-start">
              {[
                { value: "32g", label: "超轻镜框" },
                { value: "12h", label: "续航时长" },
                { value: "40+", label: "支持语言" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div
                    className="text-2xl font-bold"
                    style={{
                      background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/35 mt-1 tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Right: abstract glasses visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="flex-1 flex items-center justify-center relative"
        >
          <GlassesVisual />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/25 tracking-widest uppercase">向下滚动</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10"
          style={{
            background: "linear-gradient(to bottom, rgba(139,92,246,0.6), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}

function GlassesVisual() {
  return (
    <div className="relative w-full max-w-[520px] aspect-square">
      {/* Outer glow ring */}
      <div
        className="absolute inset-0 rounded-full animate-pulse-glow"
        style={{
          background:
            "radial-gradient(ellipse, rgba(139,92,246,0.15) 0%, rgba(59,130,246,0.08) 50%, transparent 70%)",
        }}
      />

      {/* Rotating orbit rings */}
      <div
        className="absolute inset-8 rounded-full animate-spin-slow"
        style={{
          border: "1px solid rgba(139,92,246,0.2)",
          borderTopColor: "rgba(139,92,246,0.6)",
        }}
      />
      <div
        className="absolute inset-16 rounded-full"
        style={{
          border: "1px solid rgba(59,130,246,0.15)",
          borderRightColor: "rgba(59,130,246,0.5)",
          animation: "spin-slow 15s linear infinite reverse",
        }}
      />

      {/* Central glasses frame */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative animate-float" style={{ animationDuration: "8s" }}>
          <svg
            viewBox="0 0 360 120"
            className="w-72 lg:w-80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left lens */}
            <rect
              x="8" y="20" width="140" height="80" rx="20"
              stroke="url(#glassGrad1)" strokeWidth="1.5"
              fill="rgba(139,92,246,0.04)"
            />
            <rect x="16" y="28" width="124" height="64" rx="16"
              fill="url(#lensGrad)" opacity="0.5"
            />
            {/* Right lens */}
            <rect
              x="212" y="20" width="140" height="80" rx="20"
              stroke="url(#glassGrad2)" strokeWidth="1.5"
              fill="rgba(59,130,246,0.04)"
            />
            <rect x="220" y="28" width="124" height="64" rx="16"
              fill="url(#lensGrad2)" opacity="0.5"
            />
            {/* Bridge */}
            <path d="M148 60 Q180 45 212 60"
              stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none"
            />
            {/* Arms */}
            <line x1="8" y1="50" x2="-20" y2="55" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <line x1="352" y1="50" x2="380" y2="55" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            {/* Left lens AR lines */}
            <line x1="40" y1="48" x2="116" y2="48" stroke="rgba(6,182,212,0.4)" strokeWidth="0.5" />
            <line x1="40" y1="56" x2="90" y2="56" stroke="rgba(6,182,212,0.25)" strokeWidth="0.5" />
            <line x1="40" y1="64" x2="100" y2="64" stroke="rgba(6,182,212,0.3)" strokeWidth="0.5" />
            <circle cx="125" cy="56" r="4" fill="rgba(6,182,212,0.5)" />
            {/* Right lens AR elements */}
            <line x1="244" y1="48" x2="320" y2="48" stroke="rgba(139,92,246,0.4)" strokeWidth="0.5" />
            <line x1="244" y1="56" x2="310" y2="56" stroke="rgba(139,92,246,0.25)" strokeWidth="0.5" />
            <line x1="244" y1="64" x2="290" y2="64" stroke="rgba(139,92,246,0.3)" strokeWidth="0.5" />
            <circle cx="232" cy="56" r="4" fill="rgba(139,92,246,0.5)" />
            <defs>
              <linearGradient id="glassGrad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(139,92,246,0.8)" />
                <stop offset="100%" stopColor="rgba(59,130,246,0.4)" />
              </linearGradient>
              <linearGradient id="glassGrad2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(59,130,246,0.8)" />
                <stop offset="100%" stopColor="rgba(139,92,246,0.4)" />
              </linearGradient>
              <linearGradient id="lensGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(139,92,246,0.1)" />
                <stop offset="100%" stopColor="rgba(6,182,212,0.05)" />
              </linearGradient>
              <linearGradient id="lensGrad2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(59,130,246,0.1)" />
                <stop offset="100%" stopColor="rgba(139,92,246,0.05)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Floating labels */}
          <FloatingLabel text="实时翻译" position="top-[-32px] left-[10%]" delay={0} />
          <FloatingLabel text="视觉感知" position="bottom-[-32px] right-[10%]" delay={0.5} />
        </div>
      </div>

      {/* Floating data pills */}
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[8%]"
      >
        <div
          className="px-3 py-1.5 rounded-lg text-xs text-white/70 whitespace-nowrap"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="text-[10px] text-purple-400/80 mb-0.5">AI 处理</div>
          <div className="font-medium">本地加速</div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[22%] left-[6%]"
      >
        <div
          className="px-3 py-1.5 rounded-lg text-xs text-white/70 whitespace-nowrap"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="text-[10px] text-cyan-400/80 mb-0.5">续航</div>
          <div className="font-medium">12 小时</div>
        </div>
      </motion.div>
    </div>
  );
}

function FloatingLabel({
  text,
  position,
  delay,
}: {
  text: string;
  position: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 + delay, duration: 0.6 }}
      className={`absolute ${position} flex items-center gap-1.5`}
    >
      <div className="w-1 h-1 rounded-full bg-purple-400" />
      <span className="text-[11px] text-white/50 tracking-wide">{text}</span>
    </motion.div>
  );
}
