import { useState } from 'react'
import { BALLOT_META } from './BallotPaper'
import { partyColors } from '../data/electionData'

export default function BallotBoxScreen({ round, votedBallots, onDone }) {
  const [inserted, setInserted] = useState([])
  const [allDone, setAllDone] = useState(false)

  const handleInsert = (type) => {
    if (inserted.includes(type)) return
    const next = [...inserted, type]
    setInserted(next)
    if (next.length === votedBallots.length) {
      setTimeout(() => setAllDone(true), 600)
    }
  }

  const handleInsertAll = () => {
    setInserted(votedBallots.map(b => b.type))
    setTimeout(() => setAllDone(true), 800)
  }

  return (
    <div className="flex-1 flex flex-col items-center px-5 py-8 gap-6">
      <div className="text-center animate-fadeIn">
        <div className="text-5xl mb-3">🗳️</div>
        <h2 className="text-xl font-bold text-gray-800">{round}차 투표함</h2>
        <p className="text-gray-500 text-sm mt-1">투표용지를 접어서 투표함에 넣어주세요</p>
      </div>

      {/* 투표함 */}
      <div className="w-36 h-40 bg-blue-800 rounded-t-xl rounded-b-2xl relative flex flex-col items-center shadow-xl border-4 border-blue-900">
        <div className="absolute -top-2.5 w-18 h-2.5 bg-blue-900 rounded-full border-2 border-blue-700 w-16" />
        <div className="mt-5 text-white/30 text-xs text-center px-2 leading-tight">중앙선거<br/>관리위원회</div>
        <div className="absolute bottom-4 text-white text-2xl font-black">
          {inserted.length}/{votedBallots.length}
        </div>
      </div>

      {/* 투표용지 카드 */}
      <div className="w-full max-w-sm flex flex-col gap-2">
        {votedBallots.map(({ type, vote }) => {
          const meta = BALLOT_META[type]
          const isInserted = inserted.includes(type)
          const partyStyle = vote?.party ? (partyColors[vote.party] || partyColors['무소속']) : null

          return (
            <div key={type}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 border-2 transition-all duration-500 cursor-pointer
                ${isInserted ? 'opacity-40 scale-95 border-gray-200 bg-gray-50' : 'shadow-md hover:shadow-lg active:scale-95'}`}
              style={!isInserted ? { backgroundColor: meta.color, borderColor: meta.border } : {}}
              onClick={() => !isInserted && handleInsert(type)}>
              <span className={`text-2xl shrink-0 transition-transform ${isInserted ? 'rotate-12' : ''}`}>
                {isInserted ? '✅' : '📄'}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-800">{meta.label}</p>
                {vote && (
                  <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                    {vote.name && <span className="text-xs font-semibold text-gray-700">{vote.name}</span>}
                    {vote.party && partyStyle && (
                      <span className="text-white text-xs px-1.5 py-0.5 rounded leading-none"
                        style={{ backgroundColor: partyStyle.bg }}>
                        {vote.party}
                      </span>
                    )}
                  </div>
                )}
              </div>
              {!isInserted && <span className="text-xs text-gray-500 shrink-0">넣기 →</span>}
            </div>
          )
        })}
      </div>

      {!allDone && inserted.length < votedBallots.length && (
        <button onClick={handleInsertAll} className="text-sm text-blue-600 underline underline-offset-2">
          한번에 모두 넣기
        </button>
      )}

      {allDone && (
        <button onClick={onDone}
          className="w-full max-w-sm py-4 bg-[#003876] text-white font-bold rounded-2xl shadow-xl hover:bg-[#00296b] active:scale-95 transition-all animate-slideUp">
          {round === 1 ? '2차 투표용지 받으러 가기 →' : '투표 결과 확인하기 🎉'}
        </button>
      )}
    </div>
  )
}
