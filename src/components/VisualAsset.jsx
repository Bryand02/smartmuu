import { motion } from "framer-motion";

export default function VisualAsset({ icon: Icon, palette, label, className = "", large = false }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${palette} ${className}`}>
      <div className="absolute inset-0 farm-pattern opacity-60" />
      <motion.div
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/40 blur-xl"
        animate={{ scale: [1, 1.14, 1], x: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="relative flex h-full min-h-[190px] items-center justify-center"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="grid place-items-center rounded-full bg-white/65 p-8 shadow-soft backdrop-blur">
          <Icon className={large ? "h-24 w-24 text-moss" : "h-16 w-16 text-moss"} strokeWidth={1.7} />
        </div>
      </motion.div>
      <div className="absolute bottom-4 left-4 rounded-full bg-moss/85 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-cream">
        {label}
      </div>
    </div>
  );
}
