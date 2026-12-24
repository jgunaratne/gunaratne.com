import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { ArrowLeft } from '../components/Icons'

export default function RecallTutorPrivacy() {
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
              src="/recall-tutor-icon.webp"
              alt="Recall Tutor icon"
              className="w-14 h-14 rounded-2xl shadow-sm"
            />
            <h1 className="text-3xl font-bold">Recall Tutor — Privacy Policy</h1>
          </div>
          <p className="text-gray-500 mb-8 italic text-sm">Last Updated: December 24, 2026</p>

          <div className="space-y-6 leading-relaxed text-gray-700">
            <p>
              Recall Tutor has no accounts, no advertising and no third-party tracking, and we have
              no server that stores your data. Your lectures, quiz results and settings stay on your
              device. The AI features run on your own Gemini API key.
            </p>
            <p>
              This policy covers Recall Tutor 2.0 and later. If you use an older version, see Earlier
              Versions below.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">AI Features</h2>
            <p>
              When you make a lecture, take a quiz, or create an illustration or video, your topic
              and the lecture text are sent directly from your device to Google. To suggest new topics,
              the app also sends the titles of recent ones. The voice tutor also sends the lecture
              text, and your voice while Ask is on. Google's handling of this is governed by its
              privacy policy. On Google's free tier, Google may use this content to improve its
              products.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Microphone</h2>
            <p>
              The microphone is never used before you tap Ask, and nothing it picks up is sent while
              Ask is off.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Your API Key</h2>
            <p>
              Your Gemini API key is stored securely on your device and is only sent to Google. We
              never receive it.
            </p>
            <p>
              Apple's app reviewers can enter a review code instead of a key. Recall Tutor sends the
              code to our server, which lends the app a key and logs the time and IP address. If you
              use your own key, Recall Tutor never contacts our server.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Deleting Your Data</h2>
            <p>
              Deleting Recall Tutor removes your lectures, quiz results, illustrations and videos. To
              remove your API key as well, remove it in Settings first.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Earlier Versions</h2>
            <p>
              Versions before 2.0 offered optional sign-in and a subscription, Recall Tutor Pro. If
              you signed in, those versions used Google Firebase to store your account identifier,
              your email and name when shared, your subscription status, and how many free lectures
              you used. They could also send your topics and lectures to Anthropic or OpenAI, if you
              added a key from them. Apple handled all payments.
            </p>
            <p>
              If you created an account and want its data deleted,{' '}
              <Link to="/contact" className="text-blue-600 hover:underline">contact us</Link>.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Children</h2>
            <p>
              Recall Tutor is not directed to children under 13, and we do not knowingly
              collect personal information from children.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Changes to This Policy</h2>
            <p>
              We may update this policy from time to time. Changes will be posted on this page
              with an updated date.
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
