import { useState } from 'react'

export default function IdCheckScreen({ gu, dong, onConfirm }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-5 py-8 gap-6">
      <div className="text-center animate-fadeIn">
        <div className="text-4xl mb-3">🪪</div>
        <h2 className="text-xl font-bold text-gray-800">신분증 확인</h2>
        <p className="text-gray-500 text-sm mt-1">{gu} {dong} 투표소</p>
      </div>

      <div className="w-72 cursor-pointer" style={{ perspective: 800 }}
        onClick={() => setFlipped(!flipped)}>
        <div className="relative transition-transform duration-700"
          style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)', height: 180 }}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#003876] to-[#1a5fb4] rounded-2xl shadow-xl p-5 flex flex-col justify-between"
            style={{ backfaceVisibility: 'hidden' }}>
            <div className="flex justify-between items-start">
              <span className="text-white/60 text-xs">대한민국</span>
              <span className="text-white text-xs bg-white/20 px-2 py-0.5 rounded-full">주민등록증</span>
            </div>
            <div>
              <p className="text-white text-lg font-bold">홍 길 동</p>
              <p className="text-white/70 text-xs mt-1">000101 - 1○○○○○○</p>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-white/50 text-xs">{gu} {dong} 거주</span>
              <span className="text-white/50 text-xs">← 뒤집기</span>
            </div>
          </div>
          <div className="absolute inset-0 bg-gray-100 rounded-2xl shadow-xl p-5 flex flex-col items-center justify-center"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-3xl mb-2">👤</div>
            <p className="text-green-600 font-semibold text-sm">✓ 본인 확인</p>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-3 text-sm text-amber-800 max-w-sm text-center">
        신분증 확인 후 선거인 명부에 서명합니다.
      </div>

      <button onClick={onConfirm}
        className="w-full max-w-sm py-4 bg-[#003876] text-white font-bold rounded-2xl shadow-lg hover:bg-[#00296b] active:scale-95 transition-all">
        확인 완료 — 투표용지 수령
      </button>
    </div>
  )
}
