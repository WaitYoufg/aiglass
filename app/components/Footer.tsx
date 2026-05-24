"use client";

import { motion } from "framer-motion";
import { Share2, Code2, Link2, Mail } from "lucide-react";

const navGroups = [
  {
    label: "产品",
    links: [
      { label: "产品介绍", href: "#product" },
      { label: "核心功能", href: "#features" },
      { label: "技术规格", href: "#specs" },
      { label: "使用场景", href: "#experience" },
    ],
  },
  {
    label: "公司",
    links: [
      { label: "品牌愿景", href: "#vision" },
      { label: "关于我们", href: "#" },
      { label: "加入团队", href: "#" },
      { label: "新闻资讯", href: "#" },
    ],
  },
  {
    label: "支持",
    links: [
      { label: "联系我们", href: "#contact" },
      { label: "常见问题", href: "#" },
      { label: "隐私政策", href: "#" },
      { label: "服务条款", href: "#" },
    ],
  },
];

const socials = [
  { icon: Share2, href: "#", label: "Twitter/X" },
  { icon: Code2, href: "#", label: "GitHub" },
  { icon: Link2, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "#contact", label: "邮件" },
];

export default function Footer() {
  return (
    <footer
      className="relative border-t overflow-hidden"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      {/* Top gradient line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(139,92,246,0.3), rgba(59,130,246,0.3), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#" className="inline-flex items-center gap-2 mb-5">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 opacity-80" />
                <div className="absolute inset-[3px] rounded-full bg-[#050508]" />
                <div className="absolute inset-[4px] rounded-full bg-gradient-to-br from-blue-400 to-violet-500 opacity-60" />
              </div>
              <span className="text-base font-semibold text-white">
                Neura
                <span
                  style={{
                    background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Lens
                </span>
              </span>
            </a>

            <p className="text-sm text-white/35 leading-relaxed max-w-xs mb-7">
              让 AI 成为你眼前的第二大脑。
              NeuraLens 正在重新定义人与智能的边界，
              将未来带入你的日常视野。
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    whileHover={{ scale: 1.1, borderColor: "rgba(139,92,246,0.5)" }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={s.label}
                    className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors duration-200"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <Icon size={15} className="text-white/40 hover:text-white/80 transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Nav groups */}
          {navGroups.map((group) => (
            <div key={group.label}>
              <h4 className="text-xs font-semibold text-white/60 uppercase tracking-widest mb-5">
                {group.label}
              </h4>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/35 hover:text-white/70 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-xs text-white/25">
            © 2025 NeuraLens Technologies Inc. 版权所有。
          </p>
          <div className="flex gap-6">
            {["隐私政策", "服务条款", "Cookie 设置"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-white/25 hover:text-white/50 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
