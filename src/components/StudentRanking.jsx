import React, { useState } from 'react';
import { MOCK_CLASS_RANK, MOCK_GRADE_RANK } from '../data/mockData';

function StudentRanking({ user }) {
  const [rankType, setRankType] = useState('class'); // class, grade

  const activeRanking = rankType === 'class' ? MOCK_CLASS_RANK : MOCK_GRADE_RANK;

  return (
    <div className="p-6">
      <div className="flex bg-slate-200 rounded-xl p-1 mb-6">
        <button className={`flex-1 py-2 font-bold text-sm rounded-lg transition ${rankType === 'class' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`} onClick={() => setRankType('class')}>
          {user.grade}학년 {user.classNum}반 순위
        </button>
        <button className={`flex-1 py-2 font-bold text-sm rounded-lg transition ${rankType === 'grade' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`} onClick={() => setRankType('grade')}>
          {user.grade}학년 전체 순위
        </button>
      </div>

      <div className="bg-indigo-600 rounded-2xl p-6 text-white mb-6 shadow-lg">
        <h2 className="text-sm font-medium opacity-90 mb-1">나의 {rankType === 'class' ? '반' : '학년'} 순위</h2>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-black">{activeRanking.find(r => r.isMe)?.rank || '-'}</span>
          <span className="text-lg opacity-80">위</span>
        </div>
        <p className="mt-2 text-sm bg-white/20 inline-block px-3 py-1 rounded-full">
          이번 주 누적: {activeRanking.find(r => r.isMe)?.time || '0h 0m'}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
        <ul className="divide-y divide-slate-100">
          {activeRanking.map((r, idx) => (
            <li key={idx} className={`p-4 flex items-center ${r.isMe ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mr-4
                ${r.rank === 1 ? 'bg-amber-100 text-amber-600' :
                  r.rank === 2 ? 'bg-slate-200 text-slate-600' :
                  r.rank === 3 ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-500'}`}>
                {r.rank}
              </div>
              <div className="flex-1">
                <p className={`font-bold ${r.isMe ? 'text-indigo-700' : 'text-slate-800'}`}>
                  {r.nickname} {r.isMe && <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full ml-1">ME</span>}
                </p>
              </div>
              <div className="text-right font-bold text-slate-600">{r.time}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StudentRanking;