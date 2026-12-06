import { Paintbrush, X } from 'lucide-react'

export default function ModelSelector({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
      <div className="bg-white rounded-lg shadow-xl w-[480px] max-w-[90vw] relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          aria-label="Close model selector"
        >
          <X size={20} />
        </button>
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-6">Select Shoe Model</h3>
          <div className="space-y-4">
            <div className="border rounded-lg p-4 hover:border-gray-400 transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="w-24 h-24 bg-gray-100 rounded-md flex items-center justify-center">
                  <Paintbrush size={40} className="text-gray-400" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">AD Low Cut Sneakers</h4>
                  <p className="text-sm text-gray-500 mt-1">Classic design with a low cut</p>
                </div>
                <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                  Current
                </div>
              </div>
            </div>
            <div className="border rounded-lg p-4 opacity-50 cursor-not-allowed">
              <div className="flex items-center space-x-4">
                <div className="w-24 h-24 bg-gray-100 rounded-md flex items-center justify-center">
                  <Paintbrush size={40} className="text-gray-400" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">Coming Soon</h4>
                  <p className="text-sm text-gray-500 mt-1">More models in development</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Have a specific model in mind? Let us know in the feedback section!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
