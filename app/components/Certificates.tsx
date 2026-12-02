'use client'

import { GraduationCap, FileText, Languages, ExternalLink, BadgeCheck } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { useLanguage } from './LanguageProvider'

export default function Certificates() {
  const { theme } = useTheme()
  const { t } = useLanguage()
  const isDark = theme === 'dark'

  const featured = {
    title: t('certificates.items.ef_set.title'),
    issuer: t('certificates.items.ef_set.issuer'),
    level: t('certificates.items.ef_set.level'),
    description: t('certificates.items.ef_set.description'),
    file: '/certificates/ef-set-english-level-16-upper-advanced.pdf',
  }

  const documents = [
    {
      key: 'advanced_diploma',
      icon: GraduationCap,
      file: '/diplomas/advanced-diploma-in-information-technology.pdf',
    },
    {
      key: 'secondary_diploma',
      icon: GraduationCap,
      file: '/diplomas/secondary-diploma-in-software-development.pdf',
    },
    {
      key: 'transcript',
      icon: FileText,
      file: '/diplomas/transcript-in-information-technology.pdf',
    },
  ]

  return (
    <section id="certificates" className={`py-20 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t('certificates.title')} <span className="text-gradient">{t('certificates.title_highlight')}</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-700 mx-auto rounded-full mb-4" />
          <p className={`max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('certificates.subtitle')}
          </p>
        </div>

        {/* Featured Certificate */}
        <div className={`relative overflow-hidden rounded-2xl border p-8 mb-12 ${isDark ? 'bg-dark-800 border-dark-700' : 'bg-white border-gray-200 shadow-lg'}`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="relative flex flex-col sm:flex-row sm:items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
              <Languages className="w-8 h-8 text-primary-400" />
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-500 text-white text-xs font-bold mb-3">
                <BadgeCheck className="w-3.5 h-3.5" />
                {t('certificates.featured_badge')}
              </div>
              <h3 className={`text-xl sm:text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {featured.title}
              </h3>
              <p className={`text-sm font-medium mb-3 ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                {featured.issuer} · {featured.level}
              </p>
              <p className={`leading-relaxed mb-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {featured.description}
              </p>
              <a
                href={featured.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-500 hover:bg-primary-600 text-white font-medium transition-colors duration-200 shadow-lg shadow-primary-500/25"
              >
                <FileText className="w-4 h-4" />
                {t('certificates.view')}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Academic Documents */}
        <h3 className={`text-2xl font-bold mb-8 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {t('certificates.documents_title')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc) => {
            const Icon = doc.icon
            return (
              <div
                key={doc.key}
                className={`group flex flex-col rounded-2xl border p-6 transition-all duration-300 ${isDark ? 'bg-dark-800 border-dark-700 hover:border-primary-500/50' : 'bg-white border-gray-200 hover:border-primary-500/50 shadow-sm'}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary-400" />
                </div>
                <h4 className={`font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {t(`certificates.items.${doc.key}.title`)}
                </h4>
                <p className={`text-xs font-medium mb-3 ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                  {t(`certificates.items.${doc.key}.issuer`)} · {t(`certificates.items.${doc.key}.meta`)}
                </p>
                <p className={`text-sm leading-relaxed mb-5 flex-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t(`certificates.items.${doc.key}.description`)}
                </p>
                <a
                  href={doc.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-colors duration-200 ${isDark ? 'bg-dark-700 hover:bg-primary-500/20 text-primary-400 hover:text-primary-300' : 'bg-gray-100 hover:bg-primary-100 text-primary-600 hover:text-primary-700'}`}
                >
                  <FileText className="w-4 h-4" />
                  {t('certificates.view')}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
