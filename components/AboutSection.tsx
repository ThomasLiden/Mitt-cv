'use client'

import { motion } from 'framer-motion'
import { content } from '@/lib/content'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center"
        >
          Om mig
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="prose prose-lg dark:prose-invert max-w-none"
        >
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            {content.personal.bio}
          </p>

          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Jag är utbildad på Högskolan Dalarna inom digitala tjänster och systemutveckling, 
            där jag har fått en bred grund inom modern webbutveckling, användarupplevelse och 
            systemdesign. Min utbildning har gett mig förståelse för både tekniska aspekter 
            och användarens behov, vilket är centralt i mitt arbetssätt.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

