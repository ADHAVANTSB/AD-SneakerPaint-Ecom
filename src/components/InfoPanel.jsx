import { useState } from 'react'
import { Github, History, Info, MessageSquare, X } from 'lucide-react'

function FeedbackModal({ onClose }) {
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const body = encodeURIComponent(`${message}\n\n---\nSent from ADHAVAN Sneaker Painter`)
    window.open(
      `https://github.com/ADHAVANTSB/AD-SneakerPaint-Ecom/issues/new?title=${encodeURIComponent(
        'Sneaker Painter feedback',
      )}&body=${body}`,
      '_blank',
      'noopener,noreferrer',
    )
    setSent(true)
    setMessage('')
    window.setTimeout(onClose, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-96 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          aria-label="Close suggestion modal"
        >
          <X size={20} />
        </button>
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Leave a Message</h3>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Enter your message..."
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400"
            >
              Submit Message
            </button>
            {sent && (
              <p className="text-green-600 text-sm text-center">
                Opening GitHub Issues so you can send your message.
              </p>
            )}
            <div className="text-center">
              <a
                href="https://github.com/ADHAVANTSB/AD-SneakerPaint-Ecom/issues/new"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Feedback not working?
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function InfoPanel({ isOpen, onToggle }) {
  const [changelogOpen, setChangelogOpen] = useState(true)
  const [feedbackOpen, setFeedbackOpen] = useState(false)

  return (
    <>
      <div
        className={`info-panel fixed top-0 left-0 h-full bg-white shadow-lg transition-all duration-300 flex ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isOpen ? 'w-80' : 'w-12'} z-10`}
      >
        <button
          onClick={onToggle}
          className="panel-toggle absolute -right-10 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-r-md shadow-md"
          aria-label={isOpen ? 'Close info panel' : 'Open info panel'}
        >
          {isOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        </button>

        {isOpen && (
          <div className="p-6 w-full overflow-y-auto">
            <div className="flex items-center space-x-2 mb-6">
              <Info size={24} />
              <h2 className="text-xl font-bold">Information</h2>
            </div>

            <div className="space-y-8">
              <section>
                <button
                  onClick={() => setChangelogOpen((open) => !open)}
                  className="w-full flex items-center space-x-2 mb-4 hover:text-gray-700 transition-colors"
                >
                  <History size={20} />
                  <h3 className="text-lg font-semibold">Changelog</h3>
                  <span className="ml-auto">
                    {changelogOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
                  </span>
                </button>
                {changelogOpen && (
                  <div className="space-y-4 text-sm text-gray-600 pl-8 border-l-2 border-gray-200">
                    <div>
                      <p className="font-medium text-gray-800">Version 1.1.0</p>
                      <p className="font-medium text-gray-800 text-xs">6 December 2026</p>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Organised shoe parts into dropdown sections</li>
                        <li>You can now delete custom colors that you've saved</li>
                        <li>Optimised for mobile devices and viewing on smaller screens</li>
                        <li>Added theatre mode for better viewing of the shoe</li>
                        <li>Added functionality to select different shoe models</li>
                      </ul>
                      <br />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Version 1.0.0</p>
                      <p className="font-medium text-gray-800 text-xs">6 December 2026</p>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Initial release with 3D shoe customization</li>
                        <li>Color customization for all shoe parts</li>
                        <li>Interactive 3D viewer with rotation and zoom</li>
                        <li>Color preset saving and loading</li>
                      </ul>
                      <br />
                      <p className="text-gray-800">Known Bugs</p>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Occasional lag spikes on lower-end devices</li>
                      </ul>
                    </div>
                  </div>
                )}
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-4">About</h3>
                <div className="space-y-4 text-sm text-gray-600">
                  <p>
                    ADHAVAN Sneaker Painter is a 3D visualisation tool that allows you to visualise
                    your dream sneakers, before painting them yourself.
                    <br />
                    <br />
                    Enjoy more extensive customisation for individual parts of the shoe compared to
                    other tools!
                  </p>
                  <div className="mt-4 space-y-2">
                    <button
                      onClick={() => setFeedbackOpen(true)}
                      className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors flex items-center space-x-2"
                      aria-label="Suggest a shoe model"
                    >
                      <MessageSquare size={16} />
                      <span className="font-bold">Feedback</span>
                    </button>
                    <p className="text-sm text-gray-500">
                      Have a shoe model you want to see or any other suggestions? Leave a message
                      here!
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-4">Author</h3>
                <div className="space-y-4 text-sm text-gray-600">
                  <p className="font-medium text-gray-800">Adhavan T S B</p>
                  <p>
                    Designed and developed by Adhavan as an independent project exploring 3D model
                    processing, real-time rendering and interactive product design.
                  </p>
                  <a
                    href="https://github.com/ADHAVANTSB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                  >
                    <Github size={18} />
                    <span>View on GitHub</span>
                  </a>
                  <p className="text-xs text-gray-400">
                    Interface inspired by Sneaker Painter by Jasper Ang, MIT licensed.
                  </p>
                </div>
              </section>
            </div>
          </div>
        )}
      </div>

      {feedbackOpen && <FeedbackModal onClose={() => setFeedbackOpen(false)} />}
    </>
  )
}

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

function ChevronUpIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m18 15-6-6-6 6" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
