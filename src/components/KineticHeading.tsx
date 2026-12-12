import { motion } from 'framer-motion';

interface KineticHeadingProps {
  lines: { text: string; muted?: boolean }[];
  as?: 'h1' | 'h2' | 'h3';
  immediate?: boolean;
  className?: string;
}

const lineVariants = {
  hidden: {
    y: '100%',
    rotateX: -42,
    opacity: 0,
  },
  visible: (idx: number) => ({
    y: '0%',
    rotateX: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      delay: idx * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

/**
 * 3D perspective line reveal inspired by XimiTech's .rise-mask typography.
 * Attaches IntersectionObserver to the unshifted outer wrapper so masked text never stays hidden.
 */
export function KineticHeading({
  lines,
  as = 'h2',
  immediate = false,
  className = '',
}: KineticHeadingProps) {
  const Tag = as;

  return (
    <Tag className={`font-display display-tight ${className}`}>
      {lines.map((line, idx) => (
        <motion.span
          key={line.text}
          initial="hidden"
          animate={immediate ? 'visible' : undefined}
          whileInView={immediate ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.1 }}
          className="rise-mask block"
        >
          <motion.span
            custom={idx}
            variants={lineVariants}
            style={{
              transformPerspective: 700,
              transformOrigin: '50% 100%',
            }}
            className={`inline-block ${line.muted ? 'font-medium text-[#71717A]' : ''}`}
          >
            {line.text}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}
