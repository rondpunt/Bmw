const TONEN = [
  'Vriendelijk en troostend',
  'Gefocust en therapeutisch',
  'Motiverend',
  'Neutraal en professioneel',
]

export default function ToonSelectorModal({ selected, onSelect, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[60] max-w-[430px] mx-auto flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-6 shadow-xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <h3 className="font-lora text-xl text-[#1A1A1A]">
          Kies Noah's toon
        </h3>
        <p className="text-sm text-[#888888] mt-1 mb-4">
          Hoe wil je dat ons gesprek aanvoelt?
        </p>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {TONEN.map((toon) => {
            const isSelected = toon === selected
            return (
              <button
                key={toon}
                onClick={() => onSelect(toon)}
                className={`flex items-center justify-between rounded-2xl p-4 text-left transition-all duration-150 active:scale-[0.98] ${
                  isSelected
                    ? 'bg-[#FFF3EA] border-2 border-[#FF6B00]'
                    : 'bg-[#FAFAFA] border-2 border-transparent'
                }`}
              >
                <span
                  className={`text-base ${
                    isSelected ? 'text-[#FF6B00] font-semibold' : 'text-[#1A1A1A]'
                  }`}
                >
                  {toon}
                </span>
                {isSelected && (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FF6B00"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            )
          })}
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="mt-5 w-full text-center text-sm text-[#888888]"
        >
          Annuleren
        </button>
      </div>
    </div>
  )
}
