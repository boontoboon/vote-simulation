import { useState } from 'react'
import {
  eduCandidates, govCandidates,
  dcCandidatesByGu,
  plCandidatesBySeongeoku, laCandidatesBySeongeoku,
  ppParties, lpPartiesByGu, lpCandidatesByGu,
  partyColors,
} from '../data/electionData'

// ── 기표란 원 + 도장 ──────────────────────────────────────────
function StampCircle({ stamped }) {
  return (
    <div className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center shrink-0 bg-white">
      {stamped && (
        <span className="text-red-600 font-black text-xl animate-stamp leading-none select-none">ㅏ</span>
      )}
    </div>
  )
}

// ── 일반 후보자 행 ─────────────────────────────────────────────────
function CandidateRow({ kibo, name, party, selected, onSelect, hideParty = false }) {
  const partyStyle = partyColors[party] || partyColors['무소속']
  const isProportional = !name

  return (
    <div
      className={`relative flex items-stretch border-b border-gray-400 cursor-pointer select-none transition-colors
        ${selected ? 'bg-red-50' : 'hover:bg-blue-50 active:bg-blue-100'}`}
      onClick={onSelect}
    >
      {/* 기호 */}
      <div className="w-10 min-h-[52px] flex items-center justify-center border-r border-gray-400 bg-gray-50 shrink-0">
        <span className="text-xs font-bold text-gray-700">{kibo}</span>
      </div>

      {/* 기표란 */}
      <div className="w-12 min-h-[52px] flex items-center justify-center border-r border-gray-400 shrink-0">
        <StampCircle stamped={selected} />
      </div>

      {/* 후보 정보 */}
      <div className="flex-1 flex items-center px-3 py-2 gap-2 min-w-0">
        {isProportional ? (
          <span className="inline-block text-white text-sm px-3 py-1 rounded font-semibold"
            style={{ backgroundColor: partyStyle.bg }}>
            {party}
          </span>
        ) : (
          <div className="min-w-0">
            <p className="font-bold text-gray-900 text-sm leading-tight">{name}</p>
            {!hideParty && party && (
              <span className="inline-block text-white text-xs px-1.5 py-0.5 rounded mt-0.5 leading-tight"
                style={{ backgroundColor: partyStyle.bg }}>
                {party}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// ── 비례대표 구·군의원 행 (추천순위 토글 포함) ─────────────────
function LpPartyRow({ kibo, party, selected, onSelect, rankCandidates }) {
  const [expanded, setExpanded] = useState(false)
  const partyStyle = partyColors[party] || partyColors['무소속']
  const hasRanks = rankCandidates?.length > 0

  return (
    <div className="border-b border-gray-400">
      {/* 투표 행 */}
      <div
        className={`relative flex items-stretch cursor-pointer select-none transition-colors
          ${selected ? 'bg-red-50' : 'hover:bg-blue-50 active:bg-blue-100'}`}
        onClick={onSelect}
      >
        {/* 기호 */}
        <div className="w-10 min-h-[52px] flex items-center justify-center border-r border-gray-400 bg-gray-50 shrink-0">
          <span className="text-xs font-bold text-gray-700">{kibo}</span>
        </div>
        {/* 기표란 */}
        <div className="w-12 min-h-[52px] flex items-center justify-center border-r border-gray-400 shrink-0">
          <StampCircle stamped={selected} />
        </div>
        {/* 정당명 */}
        <div className="flex-1 flex items-center px-3 py-2 min-w-0">
          <span className="inline-block text-white text-sm px-3 py-1 rounded font-semibold"
            style={{ backgroundColor: partyStyle.bg }}>
            {party}
          </span>
        </div>
        {/* 추천순위 토글 */}
        {hasRanks && (
          <button
            className="px-2.5 shrink-0 flex flex-col items-center justify-center gap-0.5 text-gray-400 hover:text-gray-700 transition-colors"
            onClick={(e) => { e.stopPropagation(); setExpanded(v => !v) }}
          >
            <span className="text-[10px] leading-tight">추천</span>
            <span className="text-[10px] leading-tight">{expanded ? '▲' : '▼'}</span>
          </button>
        )}
      </div>

      {/* 추천순위 패널 */}
      {expanded && hasRanks && (
        <div className="bg-amber-50 border-t border-dashed border-amber-200 px-4 py-2.5">
          <p className="text-[11px] text-amber-700 font-medium mb-2">
            ※ 실제 투표용지에는 표시되지 않습니다
          </p>
          <div className="flex flex-col gap-1.5">
            {rankCandidates.map(c => (
              <div key={c.rank} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-4 text-right font-mono">{c.rank}</span>
                <span className="text-sm text-gray-800 font-semibold">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── 투표용지 메타 ─────────────────────────────────────────────
export const BALLOT_META = {
  edu: { label: '교육감선거',             color: '#d1fae5', border: '#86efac', horizontal: true  },
  gov: { label: '서울특별시장선거',        color: '#f8fafc', border: '#cbd5e1', horizontal: false },
  dc:  { label: '자치구청장선거',          color: '#fef9c3', border: '#fde047', horizontal: false },
  pl:  { label: '지역구 시·도의원선거',    color: '#fce7f3', border: '#f9a8d4', horizontal: false },
  la:  { label: '지역구 구·군의원선거',    color: '#e2e8f0', border: '#94a3b8', horizontal: false },
  pp:  { label: '비례대표 시·도의원선거',  color: '#e0f2fe', border: '#7dd3fc', horizontal: false },
  lp:  { label: '비례대표 구·군의원선거',  color: '#faf5eb', border: '#d6d3c4', horizontal: false },
}

export default function BallotPaper({ type, gu, plSeongeoku, laSeongeoku, selectedCandidate, onSelect }) {
  const meta = BALLOT_META[type]
  let candidates = []
  let seongeokuLabel = ''
  let subLabel = ''
  let colHeader = '성명 (정당)'
  let uncontested = false

  // ── 후보 데이터 로드 ──
  if (type === 'edu') {
    candidates = eduCandidates
    subLabel = '서울특별시교육감'
    colHeader = '성명'
  } else if (type === 'gov') {
    candidates = govCandidates
    subLabel = '서울특별시장'
  } else if (type === 'dc') {
    candidates = dcCandidatesByGu[gu] || []
    subLabel = `${gu}청장`
  } else if (type === 'pl') {
    const key = plSeongeoku ? `${gu}_${plSeongeoku}` : null
    const d = key ? plCandidatesBySeongeoku[key] : null
    candidates = d?.candidates || []
    seongeokuLabel = plSeongeoku || '선거구 미정'
    subLabel = '서울특별시의회의원 (지역구)'
    uncontested = d?.uncontested || false
  } else if (type === 'la') {
    const key = laSeongeoku ? `${gu}_${laSeongeoku}` : null
    const d = key ? laCandidatesBySeongeoku[key] : null
    candidates = d?.candidates || []
    seongeokuLabel = laSeongeoku || '선거구 미정'
    subLabel = `${gu}의회의원 (지역구)`
    uncontested = d?.uncontested || false
  } else if (type === 'pp') {
    candidates = ppParties.map(p => ({ id: `pp-${p.kibo}`, kibo: p.kibo, name: '', party: p.party }))
    subLabel = '서울특별시의회의원 비례대표'
    colHeader = '정당명'
  } else if (type === 'lp') {
    const parties = lpPartiesByGu[gu] || []
    candidates = parties.map(p => ({ id: `lp-${p.kibo}`, kibo: p.kibo, name: '', party: p.party }))
    subLabel = `${gu}의회의원 비례대표`
    colHeader = '정당명'
  }

  return (
    <div className="ballot-perforate mx-auto overflow-hidden shadow-lg"
      style={{ backgroundColor: meta.color, borderColor: meta.border, maxWidth: 440, width: '100%' }}>

      {/* 투표용지 헤더 */}
      <div className="px-3 pt-3 pb-2 border-b-2 text-center" style={{ borderColor: meta.border }}>
        <p className="text-xs text-gray-500">제9회 전국동시지방선거</p>
        <p className="text-base font-black text-gray-900 tracking-wide">{meta.label}</p>
        <p className="text-xs text-gray-600">{subLabel}</p>
        {seongeokuLabel && (
          <p className="text-xs font-semibold text-blue-700 mt-0.5">선거구: {seongeokuLabel}</p>
        )}
        {type === 'edu' && (
          <p className="text-xs text-gray-400 mt-0.5">※ 정당 표시 없음</p>
        )}
        {uncontested && (
          <p className="text-xs text-amber-600 mt-0.5 font-semibold">※ 무투표당선 선거구</p>
        )}
        {type === 'la' && (
          <p className="text-xs text-red-600 mt-0.5 font-semibold">※ 1명에게만 기표하세요</p>
        )}
        {type === 'lp' && (
          <p className="text-xs text-amber-600 mt-0.5">정당명 옆 <b>추천 ▼</b> 버튼으로 후보 확인</p>
        )}
      </div>

      {/* 컬럼 헤더 */}
      <div className="flex text-xs font-semibold text-gray-600 border-b"
        style={{ borderColor: meta.border, backgroundColor: `${meta.border}44` }}>
        <div className="w-10 py-1.5 text-center border-r shrink-0" style={{ borderColor: meta.border }}>기호</div>
        <div className="w-12 py-1.5 text-center border-r shrink-0" style={{ borderColor: meta.border }}>기표란</div>
        <div className="flex-1 py-1.5 pl-3">{colHeader}</div>
      </div>

      {/* 후보 목록 */}
      {candidates.length === 0 ? (
        <div className="py-8 text-center text-sm text-gray-400">후보 정보 없음</div>
      ) : meta.horizontal ? (
        // 교육감: 가로 2열
        <div className="grid grid-cols-2">
          {candidates.map((c, idx) => (
            <div key={c.id} className={`border-b border-gray-300 ${idx % 2 === 0 ? 'border-r' : ''}`}
              style={{ borderColor: meta.border }}>
              <CandidateRow
                kibo={c.kibo} name={c.name} party={c.party}
                selected={selectedCandidate?.id === c.id}
                hideParty={type === 'edu'}
                onSelect={() => !selectedCandidate && onSelect(c)}
              />
            </div>
          ))}
        </div>
      ) : type === 'lp' ? (
        // 비례 구·군의원: 추천순위 토글 포함
        <div>
          {candidates.map((c) => {
            const rankCandidates = lpCandidatesByGu[gu]?.[c.party] || []
            return (
              <LpPartyRow
                key={c.id}
                kibo={c.kibo}
                party={c.party}
                selected={selectedCandidate?.id === c.id}
                onSelect={() => !selectedCandidate && onSelect(c)}
                rankCandidates={rankCandidates}
              />
            )
          })}
        </div>
      ) : (
        <div>
          {candidates.map((c) => (
            <CandidateRow
              key={c.id}
              kibo={c.kibo} name={c.name} party={c.party}
              selected={selectedCandidate?.id === c.id}
              onSelect={() => !selectedCandidate && onSelect(c)}
            />
          ))}
        </div>
      )}

      <div className="px-3 py-2 text-center text-xs text-gray-400 border-t" style={{ borderColor: meta.border }}>
        중앙선거관리위원회
      </div>
    </div>
  )
}
