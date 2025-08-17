import { motion } from "framer-motion";

export function NeonButton({ children, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: "0 0 16px #00ffff" }}
      className="bg-neon-blue text-black px-6 py-3 rounded-lg font-cyber shadow-neon-pink"
      {...props}
    >
      {children}
    </motion.button>
  );
}
