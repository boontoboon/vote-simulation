import { partyColors } from '../data/electionData'
import { BALLOT_META } from './BallotPaper'

const BALLOT_ORDER = ['edu', 'gov', 'dc', 'pl', 'la', 'pp', 'lp']
const TYPE_ICONS = { edu:'📗', gov:'📄', dc:'📒', pl:'📋', la:'📃', pp:'📘', lp:'📜' }

export default function ResultPage({ votes, gu, dong, laSeongeoku, plSeongeoku, onRestart }) {
  const totalVoted = BALLOT_ORDER.filter(t => votes[t] != null && votes[t] !== undefined).length

  return (
    <div className="flex-1 flex flex-col items-center px-5 py-8 gap-6 bg-gradient-to-b from-[#003876] via-[#1a5fb4] to-[#0369a1] min-h-dvh">
      {/* 완료 */}
      <div className="text-center text-white mt-4 animate-slideUp">
        <div className="text-5xl mb-4">🎊</div>
        <h2 className="text-2xl font-black">투표 완료!</h2>
        <p className="text-blue-200 text-sm mt-2">{gu} {dong} · 총 {totalVoted}/7표</p>
        {laSeongeoku && (
          <p className="text-blue-300/70 text-xs mt-1">
            기초의원 {laSeongeoku} · 광역의원 {plSeongeoku || '미확인'}
          </p>
        )}
      </div>

      {/* 결과 카드 */}
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
        <div className="bg-[#003876] px-5 py-3">
          <h3 className="text-white font-bold text-sm">내 투표 내역</h3>
        </div>

        <div className="divide-y divide-gray-100">
          {BALLOT_ORDER.map((type) => {
            const meta = BALLOT_META[type]
            const vote = votes[type]
            const partyStyle = vote?.party ? (partyColors[vote.party] || partyColors['무소속']) : null

            return (
              <div key={type} className="flex items-center gap-3 px-4 py-3.5"
                style={{ backgroundColor: `${meta.color}99` }}>
                <span className="text-xl shrink-0">{TYPE_ICONS[type]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 leading-tight">{meta.label}</p>
                  {vote === null ? (
                    <span className="text-amber-600 text-sm font-semibold">🏆 무투표당선 선거구</span>
                  ) : vote ? (
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      {vote.name && <span className="font-bold text-gray-900 text-sm">{vote.name}</span>}
                      {vote.party && partyStyle && (
                        <span className="text-white text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{ backgroundColor: partyStyle.bg }}>
                          {vote.party}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-gray-400 text-sm">기권</span>
                  )}
                </div>
                <span className="text-lg shrink-0">{vote === null ? '🏆' : vote ? '✅' : '⬜'}</span>
              </div>
            )
          })}
        </div>

        <div className="px-5 py-3 bg-gray-50 text-center space-y-0.5">
          <p className="text-xs text-gray-500 font-medium">본 결과는 모의투표 기록이며 실제 선거와 무관합니다.</p>
          <p className="text-xs text-gray-400">기표 내용은 저장·수집되지 않으며 어떠한 조사에도 활용되지 않습니다.</p>
        </div>
      </div>

      {/* 선거 정보 */}
      <div className="w-full max-w-lg bg-white/10 border border-white/20 rounded-2xl p-4 text-white text-sm">
        <p className="font-bold mb-1">📅 제9회 전국동시지방선거</p>
        <p className="text-blue-200 text-xs">2026년 6월 4일 (수) · 오전 6시 ~ 오후 8시</p>
        <p className="text-blue-200 text-xs mt-1">사전투표: 5월 29일(금) ~ 5월 30일(토)</p>
      </div>

      {/* 재투표 */}
      <div className="flex gap-3 w-full max-w-lg">
        <button onClick={onRestart}
          className="flex-1 py-4 bg-white text-[#003876] font-bold rounded-2xl shadow-lg hover:bg-blue-50 active:scale-95 transition-all">
          처음부터 다시 투표
        </button>
        <button onClick={() => navigator.share?.({ title:'제9회 전국동시지방선거 모의투표', url: location.href })}
          className="px-5 py-4 bg-white/20 text-white font-bold rounded-2xl hover:bg-white/30 active:scale-95 transition-all">
          공유
        </button>
      </div>
    </div>
  )
}
