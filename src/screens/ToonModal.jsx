import React from 'react';

const TONES = [
  'Vriendelijk en troostend',
  'Gefocust en Therapeutisch',
  'Motiverend',
  'Neutraal en professioneel'
];

export default function ToonModal({ current, onSelect, onClose }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-3xl mx-4 p-6 shadow-xl w-full max-w-sm animate-fadeUp">
        <h3 className="font-lora text-xl text-[#1A1A1A]">Kies Noah's toon</h3>
        <p className="text-sm text-[#888888] mt-1 mb-4">
          Hoe wil je dat ons gesprek aanvoelt?
        </p>

        <div className="flex flex-col gap-3">
          {TONES.map((t) => {
            const selected = t.toLowerCase() === (current || '').toLowerCase();
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  onSelect(t);
                  onClose();
                }}
                className={
                  'w-full rounded-2xl p-4 text-left flex items-center justify-between transition-all ' +
                  (selected
                    ? 'bg-[#FFF3EA] border-2 border-[#FF6B00] text-[#FF6B00] font-semibold'
                    : 'bg-[#FAFAFA] border-2 border-transparent text-[#1A1A1A]')
                }
              >
                <span className="text-base">{t}</span>
                {selected && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="#FF6B00"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
