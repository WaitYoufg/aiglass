"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useTransition } from "react";
import { ArrowRight, Sparkles, CheckCircle, Loader2 } from "lucide-react";
import { submitEarlyAccess } from "@/app/actions/submitEmail";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("idle");
    setErrorMsg("");

    const formData = new FormData();
    formData.set("email", email);

    startTransition(async () => {
      const result = await submitEarlyAccess(formData);
      if (result.success) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg(result.error);
      }
    });
  }

  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden">
      {/* Strong gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(239,68,68,0.18) 0%, rgba(59,130,246,0.12) 40%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none animate-float-slow"
        style={{
          background: "radial-gradient(ellipse, rgba(239,68,68,0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] rounded-full pointer-events-none animate-float"
        style={{
          background: "radial-gradient(ellipse, rgba(59,130,246,0.1) 0%, transparent 70%)",
          filter: "blur(50px)",
          animationDelay: "2s",
        }}
      />

      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(239,68,68,0.4), rgba(59,130,246,0.4), transparent)",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <Sparkles size={14} className="text-red-400" />
          <span
            className="text-xs tracking-widest uppercase font-medium"
            style={{ color: "rgba(239,68,68,0.8)" }}
          >
            加入未来
          </span>
          <Sparkles size={14} className="text-red-400" />
        </motion.div>

        {/* Main headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
        >
          <span className="block text-white/90">未来不在你的</span>
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f87171 45%, #60a5fa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            屏幕上。
          </span>
          <span className="block text-white/90">它在你的视野里。</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-lg text-white/40 mb-12 leading-relaxed max-w-lg mx-auto"
        >
          加入下一代 AI 可穿戴体验的早鸟名单，
          成为最先体验 NeuraLens 的人。
        </motion.p>

        {/* Form / Success state */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          {status === "success" ? (
            /* ── Success message ── */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-6"
            >
              <CheckCircle size={36} className="text-green-400" />
              <p className="text-base font-medium text-white">
                申请成功！我们会尽快与你联系。
              </p>
              <p className="text-sm text-white/35">感谢你加入 NeuraLens 早鸟计划。</p>
            </motion.div>
          ) : (
            /* ── Email form ── */
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 justify-center items-stretch mb-3 max-w-md mx-auto"
            >
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="请输入你的邮箱"
                required
                disabled={isPending}
                className="flex-1 w-full px-5 py-3.5 rounded-full text-sm text-white placeholder-white/30 outline-none focus:ring-1 focus:ring-red-500/50 disabled:opacity-50"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: status === "error"
                    ? "1px solid rgba(239,68,68,0.5)"
                    : "1px solid rgba(255,255,255,0.1)",
                }}
              />
              <motion.button
                type="submit"
                disabled={isPending}
                whileHover={isPending ? {} : { scale: 1.04, boxShadow: "0 0 30px rgba(239,68,68,0.45)" }}
                whileTap={isPending ? {} : { scale: 0.97 }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white whitespace-nowrap disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, #3b82f6 0%, #ef4444 100%)",
                  boxShadow: "0 0 20px rgba(239,68,68,0.3)",
                }}
              >
                {isPending ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    提交中…
                  </>
                ) : (
                  <>
                    申请早鸟资格
                    <ArrowRight size={15} />
                  </>
                )}
              </motion.button>
            </form>
          )}

          {/* Error message */}
          {status === "error" && errorMsg && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-400 mt-2 mb-3"
            >
              {errorMsg}
            </motion.p>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-xs text-white/25"
        >
          不发送垃圾邮件，随时可取消订阅。
        </motion.p>
      </div>
    </section>
  );
}
