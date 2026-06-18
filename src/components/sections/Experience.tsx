import { motion } from 'framer-motion';
import { experience } from '../../data/experience';
import TimelineItem from '../shared/TimelineItem';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-gray-900/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Experience</h2>
          <p className="text-gray-400 mb-12 max-w-lg">
            My professional journey so far.
          </p>
        </motion.div>

        <div className="relative space-y-12">
          <div className="absolute left-[5px] top-2 bottom-2 w-0.5 bg-white/5 md:left-1/2 md:-translate-x-px" />
          {experience.map((item, index) => (
            <TimelineItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
