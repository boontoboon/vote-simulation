import { useState } from 'react'
import { plCandidatesBySeongeoku, laCandidatesBySeongeoku } from '../data/electionData'

const ROUND1_INFO = [
  { type: 'edu', color: '#d1fae5', label: '교육감선거',         icon: '📗' },
  { type: 'gov', color: '#f8fafc', label: '서울특별시장선거',   icon: '📄' },
  { type: 'dc',  color: '#fef9c3', label: '자치구청장선거',     icon: '📒' },
]

const ROUND2_INFO = [
  { type: 'pl', color: '#fce7f3', label: '지역구 시·도의원선거',   icon: '📋' },
  { type: 'la', color: '#e2e8f0', label: '지역구 구·군의원선거',   icon: '📃' },
  { type: 'pp', color: '#e0f2fe', label: '비례대표 시·도의원선거', icon: '📘' },
  { type: 'lp', color: '#faf5eb', label: '비례대표 구·군의원선거', icon: '📜' },
]

export default function BallotReceiveScreen({ round, gu, plSeongeoku, laSeongeoku, onDone }) {
  const [received, setReceived] = useState(false)
  const ballots = round === 1 ? ROUND1_INFO : ROUND2_INFO

  // 무투표당선 선거구 확인 (2차 투표)
  const uncontestedList = []
  if (round === 2) {
    if (plSeongeoku) {
      const d = plCandidatesBySeongeoku[`${gu}_${plSeongeoku}`]
      if (d?.uncontested) uncontestedList.push({ label: '지역구 시·도의원선거', seongeoku: plSeongeoku })
    }
    if (laSeongeoku) {
      const d = laCandidatesBySeongeoku[`${gu}_${laSeongeoku}`]
      if (d?.uncontested) uncontestedList.push({ label: '지역구 구·군의원선거', seongeoku: laSeongeoku })
    }
  }

  return (
    <div className="flex-1 flex flex-col items-center px-5 py-8 gap-5">
      <div className="text-center animate-fadeIn">
        <div className="text-4xl mb-3">{round === 1 ? '📦' : '📫'}</div>
        <h2 className="text-xl font-bold text-gray-800">
          {round}차 투표용지 {ballots.length}장 수령
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          {round === 1 ? '교육감·시도지사·구청장' : '지역구·비례 시도의원 / 구군의원'} 선거
        </p>
      </div>

      {/* 무투표당선 안내 배너 */}
      {uncontestedList.length > 0 && (
        <div className="w-full max-w-sm bg-amber-50 border-2 border-amber-400 rounded-2xl px-4 py-4 animate-fadeIn">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🏆</span>
            <p className="font-bold text-amber-800 text-sm">무투표당선 선거구 안내</p>
          </div>
          <ul className="space-y-1.5">
            {uncontestedList.map(u => (
              <li key={u.label} className="flex items-start gap-2 text-xs text-amber-700">
                <span className="mt-0.5 shrink-0">•</span>
                <span>
                  <b>{u.label}</b> ({u.seongeoku})은 후보자 수가 정원 이하로<br/>
                  <b>투표 없이 당선이 확정</b>된 선거구입니다.<br/>
                  해당 투표용지는 <b>기표 없이 자동으로 넘어갑니다.</b>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 투표용지 카드 스택 */}
      <div className="w-full max-w-sm flex flex-col gap-3">
        {ballots.map((b, i) => {
          const isUncontested = uncontestedList.some(u => u.label === b.label)
          return (
            <div
              key={b.type}
              className="flex items-center gap-3 rounded-2xl p-4 shadow-sm border animate-slideUp"
              style={{
                backgroundColor: isUncontested ? '#fef9c3' : b.color,
                borderColor: isUncontested ? '#fde047' : '#e5e7eb',
                animationDelay: `${i * 80}ms`,
                animationFillMode: 'backwards',
              }}
            >
              <span className="text-2xl">{isUncontested ? '🏆' : b.icon}</span>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{b.label}</p>
                {b.type === 'dc' || b.type === 'la' || b.type === 'lp'
                  ? <p className="text-xs text-gray-500 mt-0.5">{gu}</p>
                  : <p className="text-xs text-gray-500 mt-0.5">서울특별시 전역</p>
                }
              </div>
              {isUncontested ? (
                <span className="text-xs bg-amber-100 border border-amber-300 text-amber-700 px-2 py-0.5 rounded-full font-semibold shrink-0">
                  무투표당선
                </span>
              ) : (
                <span className="text-xs bg-white/60 px-2 py-0.5 rounded-full text-gray-600 shrink-0">
                  {i + 1}번
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* 기표 안내 */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm text-blue-800 max-w-sm w-full">
        <p className="font-semibold mb-1">📌 기표 안내</p>
        <ul className="text-xs space-y-1 text-blue-700">
          <li>• 기표는 기표용구(도장)로만 해주세요</li>
          <li>• 한 칸에 한 명만 기표 가능합니다</li>
          <li>• 투표용지를 접어서 투표함에 넣으세요</li>
        </ul>
      </div>

      <button
        onClick={() => { setReceived(true); onDone() }}
        className="w-full max-w-sm py-4 bg-[#003876] text-white font-bold rounded-2xl shadow-lg hover:bg-[#00296b] active:scale-95 transition-all"
      >
        투표용지 받기 — 기표소 입장
      </button>
    </div>
  )
}
