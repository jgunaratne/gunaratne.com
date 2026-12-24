import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { ArrowLeft } from '../components/Icons'

export default function PodPalPrivacy() {
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen">
      <nav className="sticky top-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold tracking-tight text-slate-800">
            Gunaratne
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition">
            <ArrowLeft />Back to Home
          </Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-2">
            <img
              src="/podpal-icon.webp"
              alt="PodPal icon"
              className="w-14 h-14 rounded-2xl shadow-sm"
            />
            <h1 className="text-3xl font-bold">PodPal — Privacy Policy</h1>
          </div>
          <p className="text-gray-500 mb-8 italic text-sm">Last Updated: December 23, 2026</p>

          <div className="space-y-6 leading-relaxed text-gray-700">
            <p>
              PodPal is built with privacy as a core principle. We never sell your data and we
              never use advertising or third-party tracking SDKs. There are no accounts, and we
              have no server that stores your data: your favorites, transcripts, and settings stay
              on your device. Optional AI features run on your own Gemini API key.
            </p>
            <p>
              This policy covers PodPal 2.0 and later. If you use an older version, see Earlier
              Versions below.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">On-Device Transcription</h2>
            <p>
              Episode transcription runs entirely on your device using Apple's Speech framework.
              The audio isn't uploaded to make a transcript.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">AI Features</h2>
            <p>
              When you use chat, quizzes, shorter episodes, or Talk, the relevant episode
              transcript text and your questions (and your voice, in Talk) are sent directly from
              your device to Google, and are governed by Google's privacy policy. Before the first
              call about an episode, about a minute of the episode's audio is also sent, to choose
              one of Google's voices that sounds like the host. On Google's free tier, Google may
              use this content to improve its products.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Your API Key</h2>
            <p>
              Your Gemini API key is stored securely on your device and is only sent to Google. We
              never receive it.
            </p>
            <p>
              Apple's app reviewers can enter a review code instead of a key. PodPal sends the code
              to our server, which lends the app a key and logs the time and IP address. If you
              use your own key, PodPal never contacts our server.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Podcast Directory</h2>
            <p>
              Podcast search, charts, and artwork come from Apple, and episodes come from each
              podcast's own host. Like any website, they can see your IP address when your device
              connects to them.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">No Advertising or Tracking</h2>
            <p>
              We do not use advertising frameworks or third-party tracking tools, and we do not
              sell your personal data.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Deleting Your Data</h2>
            <p>
              Deleting PodPal removes your favorites, transcripts, and downloads. To remove your
              API key as well, clear it in Settings first.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Earlier Versions</h2>
            <p>
              Versions before 2.0 offered optional sign-in and a subscription, PodPal Pro. If you
              signed in, those versions used Google Firebase to store your account identifier,
              your email and name when shared, basic usage counts, and your subscription status.
              Transcripts and AI-generated content could also be stored there and reused for other
              people viewing the same episode. Apple handled all payments.
            </p>
            <p>
              If you created an account and want its data deleted,{' '}
              <Link to="/contact" className="text-blue-600 hover:underline">contact us</Link>.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Third-Party Services</h2>
            <p>
              If you add an API key, PodPal uses Google's Gemini models. Google's handling of data
              is governed by its privacy policy.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Children</h2>
            <p>
              PodPal is not directed to children under 13, and we do not knowingly collect
              personal information from children.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Changes to This Policy</h2>
            <p>
              We may update this policy from time to time. Changes will be reflected in the app
              and on this page.
            </p>

            <hr className="my-8 border-gray-200" />

            <p className="text-sm text-gray-500">
              Questions?{' '}
              <Link to="/contact" className="text-blue-600 hover:underline">
                Contact us
              </Link>
              {' · '}
              <Link to="/privacy" className="text-blue-600 hover:underline">
                Full privacy policy (all apps)
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
