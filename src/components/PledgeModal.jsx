import { useEffect } from 'react'
import { partyColors } from '../data/mockData'

export default function PledgeModal({ candidate, onClose }) {
  // ESC 키로 닫기
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const partyStyle = partyColors[candidate.party] || partyColors['무소속']

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-slideUp"
        onClick={(e) => e.stopPropagation()}
        style={{ maxHeight: '85dvh' }}
      >
        {/* 상단 핸들 */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>

        {/* 헤더 */}
        <div className="px-5 pt-2 pb-4 border-b border-gray-100">
          <div className="flex items-start gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-lg font-bold shrink-0"
              style={{ backgroundColor: partyStyle.bg }}
            >
              {candidate.kibo}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-black text-gray-900">{candidate.name}</h3>
              {candidate.party && (
                <span
                  className="inline-block text-xs text-white px-2 py-0.5 rounded-full mt-1"
                  style={{ backgroundColor: partyStyle.bg }}
                >
                  {candidate.party}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl font-bold p-1"
            >
              ✕
            </button>
          </div>
        </div>

        {/* 공약 목록 */}
        <div className="overflow-y-auto px-5 py-4" style={{ maxHeight: 'calc(85dvh - 140px)' }}>
          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">주요 공약</h4>
          {candidate.pledges && candidate.pledges.length > 0 ? (
            <ul className="space-y-2.5">
              {candidate.pledges.map((pledge, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="shrink-0 w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold mt-0.5"
                    style={{ backgroundColor: partyStyle.bg }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-gray-700 text-sm leading-relaxed">{pledge}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400 text-sm text-center py-6">공약 정보 없음</p>
          )}

          <div className="mt-6 p-3 bg-gray-50 rounded-xl text-xs text-gray-400 text-center">
            본 공약은 시뮬레이션용 목 데이터입니다.<br />
            실제 후보자 공약과 다를 수 있습니다.
          </div>
        </div>
      </div>
    </div>
  )
}
