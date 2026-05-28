import { useState } from 'react'
import { seoulGus, dongsByGu, laDongMap, laToPlSeongeoku } from '../data/electionData'

export default function StartPage({ onStart }) {
  const [selectedGu, setSelectedGu] = useState(null)
  const [selectedDong, setSelectedDong] = useState(null)

  const dongs = selectedGu ? (dongsByGu[selectedGu] || []) : []
  const laSeongeoku = selectedGu && selectedDong ? laDongMap[selectedGu]?.[selectedDong] : null
  const plSeongeoku = selectedGu && selectedDong ? laToPlSeongeoku[selectedGu]?.[selectedDong] : null

  const canStart = selectedGu && selectedDong

  const handleGuSelect = (gu) => {
    setSelectedGu(gu)
    setSelectedDong(null)
  }

  return (
    <div className="flex flex-col items-center min-h-dvh bg-gradient-to-b from-[#003876] to-[#1a5fb4]">
      {/* 상단 헤더 */}
      <div className="w-full flex flex-col items-center pt-10 pb-6 px-6">
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-3 border-2 border-white/30">
          <span className="text-3xl">🗳️</span>
        </div>
        <h1 className="text-white text-xl font-black text-center leading-tight">
          제9회 전국동시지방선거
        </h1>
        <p className="text-blue-200 text-xs mt-1">2026년 6월 4일 (수) · 모의투표</p>
      </div>

      {/* 메인 카드 */}
      <div className="w-full max-w-lg bg-white rounded-t-3xl flex-1 px-4 pt-6 pb-10 shadow-2xl overflow-y-auto">

        {/* STEP 1: 구 선택 */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-full bg-[#003876] text-white text-xs font-bold flex items-center justify-center shrink-0">1</span>
            <h2 className="text-[#003876] font-bold text-sm">자치구 선택</h2>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {seoulGus.map((gu) => (
              <button
                key={gu}
                onClick={() => handleGuSelect(gu)}
                className={`py-2 px-1 rounded-lg text-xs font-medium border-2 transition-all leading-tight
                  ${selectedGu === gu
                    ? 'bg-[#003876] border-[#003876] text-white shadow-md'
                    : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-[#003876] hover:text-[#003876]'}`}
              >
                {gu}
              </button>
            ))}
          </div>
        </div>

        {/* STEP 2: 동 선택 */}
        {selectedGu && (
          <div className="mb-5 animate-slideUp">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#003876] text-white text-xs font-bold flex items-center justify-center shrink-0">2</span>
              <h2 className="text-[#003876] font-bold text-sm">읍·면·동 선택</h2>
              <span className="text-gray-400 text-xs">({selectedGu})</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
              {dongs.map((dong) => (
                <button
                  key={dong}
                  onClick={() => setSelectedDong(dong)}
                  className={`py-2 px-1 rounded-lg text-xs font-medium border-2 transition-all leading-tight
                    ${selectedDong === dong
                      ? 'bg-[#1a5fb4] border-[#1a5fb4] text-white shadow-md'
                      : 'bg-blue-50 border-blue-100 text-gray-700 hover:border-[#1a5fb4] hover:text-[#1a5fb4]'}`}
                >
                  {dong}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 선거구 확인 정보 */}
        {selectedDong && (
          <div className="mb-5 bg-blue-50 border border-blue-200 rounded-2xl p-4 animate-fadeIn">
            <p className="text-xs font-bold text-[#003876] mb-2">📋 내 선거구 확인</p>
            <div className="space-y-1 text-xs text-gray-700">
              <div className="flex justify-between">
                <span className="text-gray-500">주소</span>
                <span className="font-semibold">{selectedGu} {selectedDong}</span>
              </div>
              {laSeongeoku && (
                <div className="flex justify-between">
                  <span className="text-gray-500">기초의원(구의원)</span>
                  <span className="font-semibold">{selectedGu} {laSeongeoku}</span>
                </div>
              )}
              {plSeongeoku && (
                <div className="flex justify-between">
                  <span className="text-gray-500">광역의원(시의원)</span>
                  <span className="font-semibold">{selectedGu} {plSeongeoku}</span>
                </div>
              )}
              {!laSeongeoku && (
                <p className="text-amber-600">⚠ 선거구 정보를 찾지 못했습니다.</p>
              )}
            </div>
          </div>
        )}

        {/* 투표 절차 안내 */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-5">
          <p className="text-xs font-bold text-gray-700 mb-2">📋 투표 절차 (총 7번)</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-xs text-gray-500">
            {['신분증 확인','1차 3장 수령','교육감·시도지사·구청장 기표','투표함 투입','2차 4장 수령','의원선거 기표','비례대표 기표','투표함 투입 → 완료'].map((t,i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="text-gray-400">{i+1}.</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => canStart && onStart(selectedGu, selectedDong)}
          disabled={!canStart}
          className={`w-full py-4 rounded-2xl text-sm font-bold transition-all shadow-lg
            ${canStart
              ? 'bg-[#003876] text-white hover:bg-[#00296b] active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
          {canStart
            ? `${selectedGu} ${selectedDong} — 모의투표 시작`
            : '구와 동을 선택해주세요'}
        </button>

        {/* 주의·면책 고지 */}
        <div className="mt-5 border border-gray-200 rounded-2xl overflow-hidden text-xs text-gray-600">
          <div className="bg-gray-100 px-4 py-2 flex items-center gap-1.5">
            <span>⚠️</span>
            <span className="font-bold text-gray-700">이용 전 반드시 확인하세요</span>
          </div>
          <ul className="px-4 py-3 space-y-2 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#003876] shrink-0 mt-0.5">✔</span>
              <span>이 서비스는 <b>제9회 전국동시지방선거 홍보 및 선거 교육</b>을 목적으로 제작되었습니다.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#003876] shrink-0 mt-0.5">✔</span>
              <span>기표 내용은 <b>일절 저장·수집되지 않으며</b>, 어떠한 조사·통계 목적으로도 활용되지 않습니다.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#003876] shrink-0 mt-0.5">✔</span>
              <span>본 모의투표 결과는 <b>실제 선거와 무관</b>합니다.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 shrink-0 mt-0.5">✉</span>
              <span>오류·문의 사항은 <a href="mailto:yeonhui4389@gmail.com" className="text-[#003876] underline underline-offset-2 font-medium break-all">yeonhui4389@gmail.com</a> 으로 연락 부탁드립니다.</span>
            </li>
          </ul>
          <div className="bg-gray-50 px-4 py-2 border-t border-gray-100 text-center text-gray-400">
            모의투표를 시작하면 위 내용에 동의한 것으로 간주합니다.
          </div>
        </div>

      </div>
    </div>
  )
}
