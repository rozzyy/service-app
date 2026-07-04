import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  return (
    <div className="jg-scroll-progress" aria-hidden data-testid="scroll-progress">
      <motion.span style={{ scaleX }} />
    </div>
  );
}
