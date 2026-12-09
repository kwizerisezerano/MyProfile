'use client'

import { useEffect, useRef, useState } from 'react'
import { GraduationCap, MapPin, Building2, FileText, ExternalLink } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

export default function Education() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const studies = [
    {
      title: t('experience.items.ukigali.title'),
      company: t('experience.items.ukigali.company'),
      location: t('experience.items.ukigali.location'),
      period: t('experience.items.ukigali.period'),
      description: t('experience.items.ukigali.description'),
      skills: [t('experience.skill_tags.software_engineering'), t('experience.skill_tags.database_systems'), t('experience.skill_tags.network_security')],
    },
    {
      title: t('experience.items.tumba.title'),
      company: t('experience.items.tumba.company'),
      location: t('experience.items.tumba.location'),
      period: t('experience.items.tumba.period'),
      description: t('experience.items.tumba.description'),
      skills: [t('experience.skill_tags.programming'), t('experience.skill_tags.it_systems'), t('experience.skill_tags.database_management'), t('experience.skill_tags.networking')],
    },
    {
      title: t('experience.items.muhura_study.title'),
      company: t('experience.items.muhura_study.company'),
      location: t('experience.items.muhura_study.location'),
      period: t('experience.items.muhura_study.period'),
      description: t('experience.items.muhura_study.description'),
      skills: [t('experience.skill_tags.software_development'), t('experience.skill_tags.networking'), t('experience.skill_tags.database'), t('experience.skill_tags.teamwork')],
    },
  ]

  const documents = [
    { key: 'advanced_diploma', file: '/view/diplomas/advanced-diploma-in-information-technology.pdf' },
    { key: 'secondary_diploma', file: '/view/diplomas/secondary-diploma-in-software-development.pdf' },
    { key: 'transcript', file: '/view/diplomas/transcript-in-information-technology.pdf' },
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
      id="education"
      ref={sectionRef}
      className="py-20 sm:py-32 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t('education.title')} <span className="text-gradient">{t('education.title_highlight')}</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            {t('education.subtitle')}
          </p>
        </div>

        {/* Education entries */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studies.map((exp, index) => (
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
                  <GraduationCap className="w-4 h-4 text-primary-400" />
                </div>
                <span className="text-sm font-medium text-primary-400 uppercase tracking-wider">
                  {t('experience.types.study')}
                </span>
              </div>

              {/* Title */}
              <h4 className="text-lg font-semibold text-white mb-2">{exp.title}</h4>

              {/* Institution */}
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

        {/* Diplomas & Documents */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary-400" />
            {t('experience.documents.title')}
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc, index) => (
              <a
                key={doc.key}
                href={doc.file}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass rounded-xl p-4 flex items-center gap-4 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-primary-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">
                    {t(`experience.documents.items.${doc.key}.title`)}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {t(`experience.documents.items.${doc.key}.issuer`)} · {t(`experience.documents.items.${doc.key}.meta`)}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
