export default defineAppConfig({
  global: {
    meetingLink: 'mailto:your.email@example.com',
    email: 'your.email@example.com',
    available: true
  },
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'neutral'
    },
    pageHero: {
      slots: {
        container: 'py-18 sm:py-24 lg:py-32',
        title: 'mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl',
        description: 'mt-2 text-md mx-auto max-w-2xl text-pretty sm:text-md text-muted'
      }
    }
  },
  footer: {
    credits: `Built with Nuxt UI • © ${new Date().getFullYear()}`,
    colorMode: false,
    links: [{
      'icon': 'i-lucide-mail',
      'to': 'mailto:your.email@example.com',
      'aria-label': 'Email Pemphero'
    }, {
      'icon': 'i-simple-icons-github',
      'to': '#',
      'target': '_blank',
      'aria-label': 'GitHub profile placeholder'
    }, {
      'icon': 'i-simple-icons-linkedin',
      'to': '#',
      'target': '_blank',
      'aria-label': 'LinkedIn profile placeholder'
    }]
  }
})
