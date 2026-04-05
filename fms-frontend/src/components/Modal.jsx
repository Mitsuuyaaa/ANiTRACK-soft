import { X } from 'lucide-react'

export default function Modal({ title, onClose, children, footer }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] p-4 animate-[fadeIn_0.15s_ease]"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto animate-[slideUp_0.2s_ease]">
        {/* Header */}
        <div className="flex items-center justify-between px-7 pt-6 pb-0">
          <h2 className="font-display text-xl font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-1.5 rounded-lg transition-all"
          >
            <X size={18} />
          </button>
        </div>
        {/* Body */}
        <div className="px-7 py-5">
          {children}
          {footer && (
            <div className="flex gap-2.5 justify-end mt-5 pt-4 border-t border-gray-100">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}