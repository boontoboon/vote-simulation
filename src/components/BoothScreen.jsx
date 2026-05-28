import { useState, useEffect } from 'react'
import BallotPaper, { BALLOT_META } from './BallotPaper'
import { plCandidatesBySeongeoku, laCandidatesBySeongeoku, partyColors } from '../data/electionData'

const UNCONTESTED_COUNTDOWN = 4 // 초

// ── 무투표당선 화면 ──────────────────────────────────────────────
function UncontestedScreen({ ballotType, gu, seongeoku, candidates, onNext }) {
  const [sec, setSec] = useState(UNCONTESTED_COUNTDOWN)
  const meta = BALLOT_META[ballotType]

  useEffect(() => {
    if (sec <= 0) { onNext(); return }
    const t = setTimeout(() => setSec(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [sec])

  return (
    <div className="flex-1 flex flex-col items-center justify-start px-5 py-6 gap-5">

      {/* 경고 배너 */}
      <div className="w-full max-w-sm bg-amber-50 border-2 border-amber-400 rounded-2xl px-5 py-5 text-center shadow-md">
        <div className="text-4xl mb-3">🏆</div>
        <p className="text-amber-800 font-black text-xl leading-tight mb-1">무투표당선 선거구</p>
        <p className="text-amber-700 text-sm mt-2 leading-snug">
          이 선거구는 등록 후보자 수가 정원 이하로<br/>
          <b>투표 없이 당선이 확정</b>되었습니다.
        </p>
        <div className="mt-3 inline-block bg-amber-100 border border-amber-300 rounded-lg px-3 py-1.5 text-xs text-amber-800 font-semibold">
          {meta.label} · {seongeoku} 선거구
        </div>
      </div>

      {/* 당선자 목록 */}
      {candidates.length > 0 && (
        <div className="w-full max-w-sm">
          <p className="text-xs text-gray-500 font-semibold mb-2 px-1">무투표 당선인</p>
          <div className="flex flex-col gap-2">
            {candidates.map(c => {
              const partyStyle = partyColors[c.party] || partyColors['무소속']
              return (
                <div key={c.id} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
                  <span className="text-lg">🏅</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 text-sm">{c.name}</p>
                    {c.party && (
                      <span className="inline-block text-white text-xs px-2 py-0.5 rounded mt-0.5"
                        style={{ backgroundColor: partyStyle.bg }}>
                        {c.party}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-amber-600 font-bold bg-amber-50 border border-amber-200 px-2 py-1 rounded-lg shrink-0">
                    당선
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* 자동이동 안내 + 버튼 */}
      <div className="w-full max-w-sm mt-auto flex flex-col items-center gap-3">
        <p className="text-sm text-gray-500">
          {sec > 0 ? <><b className="text-[#003876] text-base">{sec}초</b> 후 자동으로 다음으로 이동합니다</> : '이동 중...'}
        </p>

        {/* 카운트다운 바 */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#003876] rounded-full transition-all duration-1000"
            style={{ width: `${((UNCONTESTED_COUNTDOWN - sec) / UNCONTESTED_COUNTDOWN) * 100}%` }}
          />
        </div>

        <button onClick={onNext}
          className="w-full py-4 bg-[#003876] text-white font-bold rounded-2xl shadow-lg hover:bg-[#00296b] active:scale-95 transition-all">
          지금 바로 다음으로 →
        </button>
      </div>
    </div>
  )
}

// ── 기표소 화면 ──────────────────────────────────────────────────
export default function BoothScreen({ ballotType, gu, plSeongeoku, laSeongeoku, round, ballotNum, totalBallots, onVote }) {
  const [selectedCandidate, setSelectedCandidate] = useState(null)
  const [stampDone, setStampDone] = useState(false)
  const [leaving, setLeaving] = useState(false)

  const meta = BALLOT_META[ballotType]

  // 무투표당선 여부 계산
  let isUncontested = false
  let uncontestedCandidates = []
  let uncontestedSeongeoku = ''
  if (ballotType === 'pl' && plSeongeoku) {
    const d = plCandidatesBySeongeoku[`${gu}_${plSeongeoku}`]
    if (d?.uncontested) {
      isUncontested = true
      uncontestedCandidates = d.candidates || []
      uncontestedSeongeoku = plSeongeoku
    }
  } else if (ballotType === 'la' && laSeongeoku) {
    const d = laCandidatesBySeongeoku[`${gu}_${laSeongeoku}`]
    if (d?.uncontested) {
      isUncontested = true
      uncontestedCandidates = d.candidates || []
      uncontestedSeongeoku = laSeongeoku
    }
  }

  const handleSelect = (candidate) => {
    if (selectedCandidate) return
    setSelectedCandidate(candidate)
    setStampDone(false)
    setTimeout(() => setStampDone(true), 500)
  }

  const handleReselect = () => {
    setSelectedCandidate(null)
    setStampDone(false)
  }

  const handleConfirm = () => {
    setLeaving(true)
    setTimeout(() => onVote(selectedCandidate), 500)
  }

  // 무투표당선 선거구면 특별 화면 렌더링
  if (isUncontested) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="bg-amber-500 text-white px-4 py-2 flex items-center justify-between text-sm">
          <span className="font-medium">🏆 무투표당선 선거구</span>
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
            {round}차 투표 {ballotNum}/{totalBallots}
          </span>
        </div>
        <UncontestedScreen
          ballotType={ballotType}
          gu={gu}
          seongeoku={uncontestedSeongeoku}
          candidates={uncontestedCandidates}
          onNext={() => onVote(null)}
        />
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* 기표소 상단 */}
      <div className="bg-[#003876] text-white px-4 py-2 flex items-center justify-between text-sm">
        <span className="font-medium">🏛 기표소</span>
        <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
          {round}차 투표 {ballotNum}/{totalBallots}
        </span>
      </div>

      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-800">
        💡 후보자(정당)를 <b>클릭</b>하면 기표됩니다
      </div>

      {/* 투표용지 */}
      <div className={`flex-1 overflow-y-auto p-3 ${leaving ? 'animate-foldIn' : 'animate-slideUp'}`}>
        <BallotPaper
          type={ballotType}
          gu={gu}
          plSeongeoku={plSeongeoku}
          laSeongeoku={laSeongeoku}
          selectedCandidate={selectedCandidate}
          onSelect={handleSelect}
        />
      </div>

      {/* 하단 버튼 */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-3">
        {!selectedCandidate ? (
          <p className="text-center text-sm text-gray-400 py-2">후보자 또는 정당을 선택하세요</p>
        ) : (
          <div className="flex gap-3">
            <button onClick={handleReselect}
              className="px-5 py-3 rounded-xl border-2 border-gray-300 text-gray-600 text-sm font-semibold">
              다시 선택
            </button>
            <button onClick={handleConfirm} disabled={!stampDone}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all
                ${stampDone
                  ? 'bg-[#003876] text-white hover:bg-[#00296b] active:scale-95 shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
              {stampDone ? '투표 완료 → 다음' : '⏳ 기표 중...'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
