'use client'

import { useEffect, useRef, useState } from 'react'
import { Briefcase, GraduationCap, MapPin, Building2 } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const experiences = [
    // Work Experience
    {
      type: 'work',
      title: t('experience.items.qonics.title'),
      company: t('experience.items.qonics.company'),
      location: t('experience.items.qonics.location'),
      period: t('experience.items.qonics.period'),
      description: t('experience.items.qonics.description'),
      skills: [
        t('experience.skill_tags.golang'),
        t('experience.skill_tags.microservices'),
        t('experience.skill_tags.rest_api'),
        t('experience.skill_tags.krakend'),
        t('experience.skill_tags.api_gateway'),
        t('experience.skill_tags.docker'),
        t('experience.skill_tags.postgresql'),
        t('experience.skill_tags.redis'),
      ],
    },

    // Teaching Experience
    {
      type: 'education',
      title: t('experience.items.muhura_teach.title'),
      company: t('experience.items.muhura_teach.company'),
      location: t('experience.items.muhura_teach.location'),
      period: t('experience.items.muhura_teach.period'),
      description: t('experience.items.muhura_teach.description'),
      skills: [t('experience.skill_tags.teaching'), t('experience.skill_tags.networking'), t('experience.skill_tags.programming_basics')],
    },
    {
      type: 'education',
      title: t('experience.items.bright.title'),
      company: t('experience.items.bright.company'),
      location: t('experience.items.bright.location'),
      period: t('experience.items.bright.period'),
      description: t('experience.items.bright.description'),
      skills: [t('experience.skill_tags.education'), t('experience.skill_tags.networking'), t('experience.skill_tags.code_teaching')],
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 sm:py-32 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t('experience.title')}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            {t('experience.subtitle')}
          </p>
        </div>

        {/* Work & Teaching */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`glass rounded-xl p-5 sm:p-6 hover:bg-dark-700/50 transition-all duration-700 h-full flex flex-col ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center">
                  {exp.type === 'work' ? (
                    <Briefcase className="w-4 h-4 text-primary-400" />
                  ) : (
                    <GraduationCap className="w-4 h-4 text-primary-400" />
                  )}
                </div>
                <span className="text-sm font-medium text-primary-400 uppercase tracking-wider">
                  {exp.type === 'work' ? t('experience.types.work') : t('experience.types.teaching')}
                </span>
              </div>

              {/* Title */}
              <h4 className="text-lg font-semibold text-white mb-2">{exp.title}</h4>

              {/* Company/Institution */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400 mb-3">
                <span className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  {exp.company}
                </span>
                {exp.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </span>
                )}
                {exp.period && (
                  <span className="px-2 py-1 text-xs rounded-full bg-primary-500/20 text-primary-300">
                    {exp.period}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs rounded-full bg-primary-500/10 text-primary-300 border border-primary-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
