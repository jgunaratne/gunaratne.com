import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const BADGE = 'https://tools.applemediaservices.com/api/badges/download-on-the-app-store'

const apps = [
  {
    name: 'Recall Tutor',
    icon: '/recall-tutor-icon.webp',
    screenshot: '/recall-tutor.webp',
    screenshotAlt: 'Recall Tutor showing lecture notes on chiaroscuro',
    appStore: 'https://apps.apple.com/us/app/recall-tutor/id6789984919',
    privacy: '/recall-tutor/privacy',
    description:
      'Pick any topic and get a bite-sized AI lecture with visual cards, a recall quiz, and a live voice tutor who explains it out loud — at your reading level, from Elementary to University.',
  },
  {
    name: 'PodPal',
    icon: '/podpal-icon.webp',
    screenshot: '/podpal.webp',
    screenshotAlt: 'PodPal playing an episode of Money for Couples',
    appStore: 'https://apps.apple.com/us/app/podpal/id6775019893',
    privacy: '/podpal/privacy',
    description:
      'The AI podcast player that respects your time. Transcribe and summarize any episode, chat with episodes using your voice, and get the highlights without listening to everything.',
  },
  {
    name: 'Hanzi Match',
    icon: '/hanzi-match-icon.webp',
    screenshot: '/hanzi-match.webp',
    screenshotAlt: 'Hanzi Match quizzing the character for huà',
    appStore: 'https://apps.apple.com/us/app/hanzi-match-learn-chinese/id6761600791',
    privacy: '/hanzi-match/privacy',
    description:
      'Master Chinese characters through an engaging matching game. Flip cards to match hanzi with their pinyin and meaning. Perfect for beginners and intermediate learners.',
  },
  {
    name: 'Zoneborough',
    icon: '/zoneborough-icon.webp',
    screenshot: '/zoneborough.webp',
    screenshotAlt: 'Zoneborough showing a harbor city at sunset',
    appStore: 'https://apps.apple.com/us/app/zoneborough-city-builder/id6851439009',
    privacy: '/zoneborough/privacy',
    description:
      'A calm city builder for iPhone and iPad. Lay streets, zone neighborhoods, dig a subway, and grow a small harbor town into a skyline.',
  },
  {
    name: 'Page Reader',
    icon: '/page-reader-icon.webp',
    screenshot: '/page-reader.jpg',
    screenshotAlt: 'Page Reader scanning and reading a book page aloud on iPhone',
    appStore: 'https://apps.apple.com/us/app/page-reader-read-books-aloud/id6851890981',
    privacy: '/page-reader/privacy',
    description:
      'Take a photo of any page and hear it read aloud. Ask questions about what you’ve read with your voice, and keep your pages in a library on your iPhone.',
  },
  {
    name: 'LoomPlay',
    icon: '/loomplay-icon.jpg',
    screenshot: '/loomplay-now-playing.jpg',
    screenshotAlt: 'LoomPlay playing Coldplay - A Head Full of Dreams on iPhone',
    appStore: 'https://apps.apple.com/us/app/loomplay/id6852868470',
    privacy: '/privacy',
    description:
      'A clean, native music player for iPhone, iPad, and CarPlay. Stream directly from your Plex server or play local MP3, FLAC, M4A, OGG, and WAV files from your own audio library.',
  },
]

function AppStoreBadge({ href, name }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block hover:opacity-80 transition"
    >
      <picture>
        <source media="(prefers-color-scheme: dark)" srcSet={`${BADGE}/white/en-us?size=250x83`} />
        <img
          src={`${BADGE}/black/en-us?size=250x83`}
          alt={`Download ${name} on the App Store`}
          className="h-11"
          width="132"
          height="44"
        />
      </picture>
    </a>
  )
}

function AppRow({ app, index }) {
  const icon = (
    <img
      src={app.icon}
      alt=""
      width="80"
      height="80"
      className="w-20 h-20 rounded-[1.25rem] shadow-md ring-1 ring-black/5"
    />
  )

  return (
    <article className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <div>
        {app.appStore ? (
          <a
            href={app.appStore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block hover:opacity-80 transition"
            aria-label={`${app.name} on the App Store`}
          >
            {icon}
          </a>
        ) : (
          icon
        )}
        <h3 className="mt-8 mb-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
          {app.name}
        </h3>
        <p className="mb-8 max-w-lg text-lg text-gray-500 leading-relaxed">{app.description}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-4 items-center">
          {app.appStore && <AppStoreBadge href={app.appStore} name={app.name} />}
          <div className="flex gap-5 text-sm font-medium">
            <a href={app.privacy} className="text-blue-600 hover:underline">Privacy</a>
            <a href="/support" className="text-blue-600 hover:underline">Support</a>
          </div>
        </div>
      </div>

      {app.screenshot && (
        <div className="flex justify-center">
          <img
            src={app.screenshot}
            alt={app.screenshotAlt}
            loading={index === 0 ? 'eager' : 'lazy'}
            width="750"
            height="1631"
            className="w-60 md:w-72 h-auto rounded-[2.5rem] shadow-2xl shadow-black/20 ring-1 ring-black/5"
          />
        </div>
      )}
    </article>
  )
}

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <header className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-24 md:py-32">
        <div className="max-w-3xl lg:max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-semibold mb-8 tracking-[-0.025em] leading-[1.05] text-balance text-slate-900">
            Apps to <span className="text-orange-600">learn</span>,{' '}
            <span className="text-sky-600">listen</span>, and{' '}
            <span className="text-teal-600">play</span>.
          </h1>
          <p className="text-xl md:text-2xl font-normal text-gray-500 leading-relaxed">
            Calm, carefully crafted iPhone and iPad apps that help you learn
            something new, get more from what you hear and read, and unwind, made
            with respect for your time and attention.
          </p>
        </div>
      </header>

      {/* Apps Section */}
      <section id="apps" className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-12 scroll-mt-20">
        <h2 className="mb-16 text-sm font-semibold uppercase tracking-widest text-gray-500">
          Featured Apps
        </h2>
        <div className="space-y-28 md:space-y-36">
          {apps.map((app, i) => (
            <AppRow key={app.name} app={app} index={i} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
