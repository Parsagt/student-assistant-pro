import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

export const Card = ({
  children,
  className,
  onClick,
  hover = false,
  glass = true,
  padding = 'p-4',
  ...props
}) => {
  const Component = onClick || hover ? motion.div : 'div';
  const motionProps = onClick || hover
    ? {
        whileTap: onClick ? { scale: 0.98 } : undefined,
        whileHover: hover ? { y: -2, boxShadow: 'var(--shadow-elevated)' } : undefined,
        onClick,
        layout: true,
      }
    : {};

  return (
    <Component
      className={cn(
        glass ? 'glass-card' : 'bg-[var(--bg-secondary)] rounded-[var(--radius-card)] border border-[var(--border-color)]',
        padding,
        onClick && 'cursor-pointer',
        className
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Card;
