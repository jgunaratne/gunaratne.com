import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { ArrowLeft } from '../components/Icons'

export default function PageReaderPrivacy() {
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
              src="/page-reader-icon.png"
              alt="Page Reader icon"
              className="w-14 h-14 rounded-2xl shadow-sm"
            />
            <h1 className="text-3xl font-bold">Page Reader — Privacy Policy</h1>
          </div>
          <p className="text-gray-500 mb-8 italic text-sm">Last Updated: December 24, 2026</p>

          <div className="space-y-6 leading-relaxed text-gray-700">
            <p>
              Page Reader has no accounts, ads, analytics or tracking. The developer doesn’t
              receive your photos, text, questions or voice.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">On Your iPhone</h2>
            <p>
              Photos you take, the text found on them, your settings and reading statistics are
              stored on this iPhone, and may be part of your own iPhone backup. Delete them in
              the Library or in Settings, or by deleting the app.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Camera, Microphone and Speech</h2>
            <p>
              The camera photographs pages. The microphone is used only while you ask a question
              aloud. In Local mode, speech is recognized on your iPhone.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Downloads</h2>
            <p>
              The optional natural voice is downloaded from Hugging Face, which sees your IP
              address as any website does. iOS may download speech files from Apple. Nothing
              you’ve scanned is sent.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Gemini (Optional)</h2>
            <p>
              Gemini is off unless you turn it on and enter your own API key. While it’s on, the
              text of your pages, your questions and your voice when you ask aloud are sent to
              Google to proofread, read aloud and answer. Photos are not sent. Google handles
              this data under the Gemini API terms and its privacy policy, and depending on your
              plan may use it to improve its products. Switch to Local in Settings to stop. The
              key is kept in this iPhone’s Keychain.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Children</h2>
            <p>The app doesn’t knowingly collect information from children.</p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Contact</h2>
            <p>
              For questions, visit our{' '}
              <Link to="/support" className="text-blue-600 hover:underline">
                Support page
              </Link>{' '}
              or{' '}
              <Link to="/contact" className="text-blue-600 hover:underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
