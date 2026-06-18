import { motion } from 'framer-motion';
import type { Experience } from '../../types';

interface TimelineItemProps {
  item: Experience;
  index: number;
}

export default function TimelineItem({ item, index }: TimelineItemProps) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 md:pl-0 md:flex md:items-start md:gap-8"
    >
      <div className="hidden md:flex md:w-1/2 md:justify-end md:text-right">
        <div>
          <span className="text-xs text-purple-400 font-mono">{item.period}</span>
          <h3 className="text-lg font-semibold text-white mt-1">{item.role}</h3>
          <p className="text-sm text-gray-400">{item.company}</p>
        </div>
      </div>
      <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-purple-500 border-2 border-gray-950 md:relative md:top-auto md:flex-shrink-0 md:mt-1.5" />
      <div className="md:w-1/2">
        <div className="md:hidden mb-1">
          <span className="text-xs text-purple-400 font-mono">{item.period}</span>
          <h3 className="text-base font-semibold text-white">{item.role}</h3>
          <p className="text-sm text-gray-400">{item.company}</p>
        </div>
        <p className="text-sm text-gray-400 leading-relaxed mt-2 md:mt-0">{item.description}</p>
        {item.tech && (
          <div className="flex flex-wrap gap-2 mt-3">
            {item.tech.map((t) => (
              <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
