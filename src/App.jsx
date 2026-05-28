import { useState } from 'react'
import StartPage from './components/StartPage'
import IdCheckScreen from './components/IdCheckScreen'
import BallotReceiveScreen from './components/BallotReceiveScreen'
import BoothScreen from './components/BoothScreen'
import BallotBoxScreen from './components/BallotBoxScreen'
import ResultPage from './components/ResultPage'
import { laDongMap, laToPlSeongeoku } from './data/electionData'

const STEPS = {
  START: 'start', ID: 'id',
  RECEIVE1: 'receive1', BOOTH1: 'booth1', BOX1: 'box1',
  RECEIVE2: 'receive2', BOOTH2: 'booth2', BOX2: 'box2',
  RESULT: 'result',
}

const ROUND1_BALLOTS = ['edu', 'gov', 'dc']
const ROUND2_BALLOTS = ['pl', 'la', 'pp', 'lp']

const STEP_ORDER = ['id', 'receive1', 'booth1', 'box1', 'receive2', 'booth2', 'box2']
const STEP_LABELS = {
  id: '신분증 확인', receive1: '1차 투표용지 수령', booth1: '1차 기표',
  box1: '1차 투표함', receive2: '2차 투표용지 수령', booth2: '2차 기표', box2: '2차 투표함',
}

export default function App() {
  const [step, setStep] = useState(STEPS.START)
  const [selectedGu, setSelectedGu] = useState(null)
  const [selectedDong, setSelectedDong] = useState(null)
  const [votes, setVotes] = useState({})
  const [ballotIdx, setBallotIdx] = useState(0)

  // 선택한 동으로부터 선거구 파생
  const laSeongeoku = selectedGu && selectedDong ? laDongMap[selectedGu]?.[selectedDong] : null
  const plSeongeoku = selectedGu && selectedDong ? laToPlSeongeoku[selectedGu]?.[selectedDong] : null

  const currentRound1Ballot = ROUND1_BALLOTS[ballotIdx]
  const currentRound2Ballot = ROUND2_BALLOTS[ballotIdx]

  const handleStart = (gu, dong) => {
    setSelectedGu(gu)
    setSelectedDong(dong)
    setStep(STEPS.ID)
  }

  const handleVote = (ballotType, candidate, isRound2) => {
    setVotes(prev => ({ ...prev, [ballotType]: candidate }))
    const ballots = isRound2 ? ROUND2_BALLOTS : ROUND1_BALLOTS
    const next = ballotIdx + 1
    if (next < ballots.length) {
      setBallotIdx(next)
    } else {
      setStep(isRound2 ? STEPS.BOX2 : STEPS.BOX1)
    }
  }

  const handleRestart = () => {
    setStep(STEPS.START)
    setSelectedGu(null); setSelectedDong(null)
    setVotes({}); setBallotIdx(0)
  }

  const handleBackConfirm = () => {
    if (window.confirm('처음부터 다시 시작할까요?\n지금까지의 투표 내용이 모두 초기화됩니다.')) {
      handleRestart()
    }
  }

  return (
    <div className="min-h-dvh bg-gray-50 flex flex-col">
      {step !== STEPS.START && (
        <header className="bg-[#003876] text-white px-4 py-3 flex items-center gap-3 shadow-md sticky top-0 z-50">
          <span className="text-base font-bold tracking-tight flex-1">제9회 전국동시지방선거</span>
          {selectedGu && selectedDong && (
            <button
              onClick={handleBackConfirm}
              className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 active:scale-95 transition-all px-2.5 py-1 rounded-full shrink-0"
              title="지역 변경 (처음으로)"
            >
              <span className="text-xs font-medium">{selectedGu} {selectedDong}</span>
              <span className="text-white/70 text-xs">✏️</span>
            </button>
          )}
        </header>
      )}

      {step !== STEPS.START && step !== STEPS.RESULT && (
        <ProgressBar step={step} />
      )}

      <main className="flex-1 flex flex-col">
        {step === STEPS.START && <StartPage onStart={handleStart} />}
        {step === STEPS.ID && (
          <IdCheckScreen gu={selectedGu} dong={selectedDong}
            onConfirm={() => setStep(STEPS.RECEIVE1)} />
        )}
        {step === STEPS.RECEIVE1 && (
          <BallotReceiveScreen round={1} gu={selectedGu}
            onDone={() => { setBallotIdx(0); setStep(STEPS.BOOTH1) }} />
        )}
        {step === STEPS.BOOTH1 && (
          <BoothScreen
            key={currentRound1Ballot}
            ballotType={currentRound1Ballot}
            gu={selectedGu}
            plSeongeoku={plSeongeoku}
            laSeongeoku={laSeongeoku}
            round={1} ballotNum={ballotIdx + 1} totalBallots={ROUND1_BALLOTS.length}
            onVote={(c) => handleVote(currentRound1Ballot, c, false)}
          />
        )}
        {step === STEPS.BOX1 && (
          <BallotBoxScreen round={1}
            votedBallots={ROUND1_BALLOTS.map(t => ({ type: t, vote: votes[t] })).filter(b => b.vote !== null)}
            onDone={() => setStep(STEPS.RECEIVE2)} />
        )}
        {step === STEPS.RECEIVE2 && (
          <BallotReceiveScreen round={2} gu={selectedGu}
            plSeongeoku={plSeongeoku} laSeongeoku={laSeongeoku}
            onDone={() => { setBallotIdx(0); setStep(STEPS.BOOTH2) }} />
        )}
        {step === STEPS.BOOTH2 && (
          <BoothScreen
            key={currentRound2Ballot}
            ballotType={currentRound2Ballot}
            gu={selectedGu}
            plSeongeoku={plSeongeoku}
            laSeongeoku={laSeongeoku}
            round={2} ballotNum={ballotIdx + 1} totalBallots={ROUND2_BALLOTS.length}
            onVote={(c) => handleVote(currentRound2Ballot, c, true)}
          />
        )}
        {step === STEPS.BOX2 && (
          <BallotBoxScreen round={2}
            votedBallots={ROUND2_BALLOTS.map(t => ({ type: t, vote: votes[t] })).filter(b => b.vote !== null)}
            onDone={() => setStep(STEPS.RESULT)} />
        )}
        {step === STEPS.RESULT && (
          <ResultPage votes={votes} gu={selectedGu} dong={selectedDong}
            laSeongeoku={laSeongeoku} plSeongeoku={plSeongeoku}
            onRestart={handleRestart} />
        )}
      </main>
    </div>
  )
}

function ProgressBar({ step }) {
  const current = STEP_ORDER.indexOf(step)
  const progress = ((current + 1) / (STEP_ORDER.length + 1)) * 100
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2">
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>{STEP_LABELS[step] || ''}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-full bg-[#003876] rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
