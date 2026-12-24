import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { ArrowLeft } from '../components/Icons'

export default function ZoneboroughPrivacy() {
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
              src="/zoneborough-icon.webp"
              alt="Zoneborough icon"
              className="w-14 h-14 rounded-2xl shadow-sm"
            />
            <h1 className="text-3xl font-bold">Zoneborough — Privacy Policy</h1>
          </div>
          <p className="text-gray-500 mb-8 italic text-sm">Last Updated: December 2026</p>

          <div className="space-y-6 leading-relaxed text-gray-700">
            <p>
              Zoneborough doesn’t collect any data. There are no accounts, ads or tracking, and
              the game works offline.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Your Cities</h2>
            <p>
              Your cities and settings stay on your device. They may be included in your device
              backups. Deleting the game deletes its data. Files you exported stay where you
              saved them.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Photos and Backups</h2>
            <p>
              Photos and backup files only leave the game when you share or export them. If you
              save a photo of your city, the game asks for permission to add it to your photo
              library. It can’t see your other photos.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">No Advertising or Tracking</h2>
            <p>
              We do not use advertising frameworks, third-party tracking tools, or analytics
              SDKs. We have no data about you to sell or share.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-10">Children</h2>
            <p>
              Zoneborough doesn’t collect personal information from anyone, including children.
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
