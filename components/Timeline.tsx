'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Code2 } from 'lucide-react'
import { content } from '@/lib/content'

const iconMap = {
  education: GraduationCap,
  experience: Briefcase,
  project: Code2,
}

const colorMap = {
  education: 'text-blue-600 dark:text-blue-400',
  experience: 'text-green-600 dark:text-green-400',
  project: 'text-purple-600 dark:text-purple-400',
}

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center"
        >
          Utbildning & Erfarenhet
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {content.timeline.map((item, index) => {
              const Icon = iconMap[item.type]
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className={`relative flex items-start md:items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-10">
                    <div className="w-4 h-4 bg-white dark:bg-gray-900 rounded-full border-4 border-blue-600 dark:border-blue-400" />
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-16 md:ml-0 md:w-5/12 ${
                      isEven ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                    }`}
                  >
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <Icon
                          className={`w-6 h-6 ${colorMap[item.type]}`}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                          {item.type === 'education'
                            ? 'Utbildning'
                            : item.type === 'experience'
                            ? 'Erfarenhet'
                            : 'Projekt'}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-2">
                        {item.organization}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        {item.period}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

