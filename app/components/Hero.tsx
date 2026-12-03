'use client'

import { Github, Linkedin, Mail, ChevronDown, Terminal, X, Facebook, Instagram, MessageCircle, Download, Eye } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { useLanguage } from './LanguageProvider'

export default function Hero() {
  const { theme } = useTheme()
  const { t } = useLanguage()
  const isDark = theme === 'dark'
  const scrollToAbout = () => {
    const element = document.querySelector('#about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center relative overflow-hidden pt-20 ${isDark ? '' : 'bg-gray-50'}`}
    >
      {/* Background Pattern */}
      <div className={`absolute inset-0 transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
        <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] ${isDark ? 'from-primary-900/20 via-dark-900 to-dark-900' : 'from-primary-100/50 via-gray-50 to-gray-50'}`} />
        <div className="absolute inset-0 dot-pattern" style={{
          backgroundImage: isDark 
            ? `radial-gradient(circle at 1px 1px, rgba(74, 222, 128, 0.15) 1px, transparent 0)`
            : `radial-gradient(circle at 1px 1px, rgba(22, 163, 74, 0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-in ${isDark ? 'glass' : 'bg-white border border-gray-200 shadow-sm'}`}>
              <Terminal className={`w-4 h-4 ${isDark ? 'text-primary-400' : 'text-primary-600'}`} />
              <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{t('hero.badge')}</span>
            </div>

            {/* Name */}
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 animate-slide-up">
              <span className={isDark ? 'text-white' : 'text-gray-900'}>{t('hero.greeting')}</span>
              <span className="text-gradient">{t('hero.surname')}</span>
            </h1>

            {/* Description */}
            <p className={`text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl lg:max-w-none animate-slide-up px-2 sm:px-0 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} style={{ animationDelay: '0.2s' }}>
              {t('hero.description')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 sm:gap-4 mb-8 sm:mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              {/* CTA Button - Same style in both modes: primary-500 bg, white text */}
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.querySelector('#about')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-6 sm:px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-all duration-200 hover:scale-105 w-full sm:w-auto text-center shadow-lg shadow-primary-500/25"
              >
                {t('hero.cta')}
              </a>

              {/* Download Resume - saves the PDF in place */}
              <a
                href="/resume.pdf"
                download="KWIZERISEZERANO-Resume.pdf"
                className={`flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105 w-full sm:w-auto text-center ${
                  isDark
                    ? 'glass text-white hover:border-primary-500/50'
                    : 'bg-white border border-gray-200 text-gray-900 hover:border-primary-500/50 shadow-sm'
                }`}
              >
                <Download className="w-4 h-4" />
                {t('hero.download_resume')}
              </a>

              {/* View Resume - opens the PDF in a new tab */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105 w-full sm:w-auto text-center ${
                  isDark
                    ? 'glass text-white hover:border-primary-500/50'
                    : 'bg-white border border-gray-200 text-gray-900 hover:border-primary-500/50 shadow-sm'
                }`}
              >
                <Eye className="w-4 h-4" />
                {t('hero.view_resume')}
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 sm:gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              {[
                { icon: Github, href: 'https://github.com/kwizerisezerano/', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/kwizerisezerano-xxx-127163363/', label: 'LinkedIn' },
                { icon: X, href: 'https://x.com/Kwizerisezeran1', label: 'X (Twitter)' },
                { icon: Facebook, href: 'https://www.facebook.com/kwizerisezerano.tabitha', label: 'Facebook' },
                { icon: Instagram, href: 'https://www.instagram.com/tabithakwizerisezerano/', label: 'Instagram' },
                { icon: Mail, href: 'mailto:tabitakwizerisezerano@gmail.com', label: 'Email' },
                { icon: MessageCircle, href: 'https://wa.me/250790989830?text=Hi%20KWIZERISEZERANO%2C%20I%20visited%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you.', label: 'WhatsApp' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                    isDark 
                      ? 'bg-dark-700/50 hover:bg-primary-500/30 text-primary-400 hover:text-primary-300' 
                      : 'bg-white border border-gray-200 hover:border-primary-500/50 text-primary-600 hover:text-primary-700 shadow-sm'
                  }`}
                  aria-label={social.label}
                 >
                   <social.icon className="w-4 h-4" />
                 </a>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="flex justify-center lg:justify-end order-first lg:order-last mb-8 lg:mb-0">
            <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-3xl scale-110" />
              {/* Image Container */}
              <div className="relative w-48 h-48 xs:w-56 xs:h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden glass border-2 border-primary-500/20">
                {/* Profile Image */}
                <img 
                  src="/profile.png" 
                  alt={`${t('navigation.home_name')} Profile`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-primary-400 transition-colors duration-200 animate-pulse-slow"
        aria-label={t('hero.scroll')}
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  )
}
