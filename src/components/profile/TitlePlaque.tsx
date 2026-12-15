import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award } from '../../utils/awards';

/**
 * The learner's title as a small lacquered plaque with gold lettering, like the
 * name boards (匾额) over old Chinese halls. A slow light passes over the gold.
 */
export const TitlePlaque: React.FC<{
  award: Award;
  size?: 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}> = ({ award, size = 'md', onClick, className = '' }) => {
  const reduce = useReducedMotion();
  const lg = size === 'lg';
  const Tag = onClick ? motion.button : motion.span;

  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      key={award.id}
      initial={reduce ? false : { opacity: 0, y: 6, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
      whileHover={onClick && !reduce ? { y: -1 } : undefined}
      className={`plaque group relative inline-flex items-center overflow-hidden rounded-[10px] ${
        lg ? 'gap-3 pl-3.5 pr-4 h-12' : 'gap-2 pl-2.5 pr-3 h-9'
      } ${className}`}
      aria-label={`Title: ${award.title} (${award.hanzi})`}
    >
      <span lang="zh-CN" className={`plaque-gold font-hanzi font-black tracking-[0.12em] leading-none ${lg ? 'text-[22px]' : 'text-[16px]'}`}>
        {award.hanzi}
      </span>
      <span aria-hidden className={`w-px self-stretch my-2 bg-[#e5c260]/35`} />
      <span className={`plaque-gold font-bold uppercase leading-none ${lg ? 'text-[13px] tracking-[0.14em]' : 'text-[10.5px] tracking-[0.14em]'}`}>
        {award.title}
      </span>
      {!reduce && <span aria-hidden className="plaque-shine" />}
    </Tag>
  );
};
