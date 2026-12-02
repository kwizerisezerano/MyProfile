'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from './ThemeProvider'
import { useLanguage } from './LanguageProvider'

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { theme } = useTheme()
  const { t } = useLanguage()
  const isDark = theme === 'dark'

  const skillCategories = [
    {
      name: t('skills.categories.backend'),
      skills: [
        { name: t('skills.skill_names.golang'), level: 90 },
        { name: t('skills.skill_names.fiber'), level: 85 },
        { name: t('skills.skill_names.python'), level: 85 },
        { name: t('skills.skill_names.nodejs'), level: 85 },
        { name: t('skills.skill_names.php'), level: 80 },
        { name: t('skills.skill_names.java'), level: 75 },
      ],
    },
    {
      name: t('skills.categories.microservices'),
      skills: [
        { name: t('skills.skill_names.microservices'), level: 88 },
        { name: t('skills.skill_names.rest_api'), level: 90 },
        { name: t('skills.skill_names.krakend'), level: 82 },
        { name: t('skills.skill_names.api_gateway'), level: 82 },
        { name: t('skills.skill_names.integrations'), level: 85 },
      ],
    },
    {
      name: t('skills.categories.databases'),
      skills: [
        { name: t('skills.skill_names.postgresql'), level: 90 },
        { name: t('skills.skill_names.mysql'), level: 85 },
        { name: t('skills.skill_names.redis'), level: 75 },
        // { name: 'MongoDB', level: 70 },
      ],
    },
    {
      name: t('skills.categories.devops'),
      skills: [
        { name: t('skills.skill_names.docker'), level: 80 },
        { name: t('skills.skill_names.git'), level: 90 },
        { name: t('skills.skill_names.linux'), level: 75 },
        { name: t('skills.skill_names.cicd'), level: 70 },
      ],
    },
    {
      name: t('skills.categories.mobile'),
      skills: [
        { name: t('skills.skill_names.flutter'), level: 80 },
      ],
    },
  ]

  const jobTitles = t('skills.job_titles') as unknown as string[]

  const topSkillsList = t('skills.top_skills_list') as unknown as string[]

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
      id="skills"
      ref={sectionRef}
      className="py-20 sm:py-32 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t('skills.title')} <span className="text-gradient">{t('skills.title_highlight')}</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto rounded-full mb-4" />
          <p className={`max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('skills.subtitle')}
          </p>
        </div>

        {/* Job Titles */}
        <div className={`flex flex-wrap justify-center gap-3 mb-16 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {jobTitles.map((title) => (
            <span
              key={title}
              className={`px-4 py-2 rounded-full text-sm border transition-colors ${isDark ? 'glass text-primary-300 border-primary-500/20' : 'bg-primary-50 text-primary-600 border-primary-200'}`}
            >
              {title}
            </span>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.name}
              className={`rounded-2xl p-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${isDark ? 'glass' : 'bg-white border border-gray-200 shadow-sm'}`}
              style={{ transitionDelay: `${(categoryIndex + 1) * 100}ms` }}
            >
              <h3 className={`text-xl font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>{category.name}</h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{skill.name}</span>
                      <span className="text-primary-400 text-sm font-medium">{skill.level}%</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-dark-700' : 'bg-gray-200'}`}>
                      <div
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-700 rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${(categoryIndex + 1) * 100 + 200}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Top Skills */}
        <div className={`mt-16 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className={`text-center text-xl font-semibold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>{t('skills.top_skills')}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {topSkillsList.map((skill, index) => (
              <div
                key={skill}
                className={`rounded-xl p-5 text-center transition-all duration-300 group ${isDark ? 'glass hover:bg-primary-600/10' : 'bg-white border border-gray-200 hover:bg-primary-50 shadow-sm'}`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 transition-colors ${isDark ? 'bg-primary-500/20 group-hover:bg-primary-500/30' : 'bg-primary-50 group-hover:bg-primary-100'}`}>
                  <span className="text-primary-400 font-bold text-lg">{index + 1}</span>
                </div>
                <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
