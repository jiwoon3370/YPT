import React from 'react';
import { BarChart2, PenTool, User, Clock, Heart } from 'lucide-react';

function ParentDashboard({ records, onCheer }) {
  // Mock data for parent's view of child
  const childInfo = { name: '수능만점가자 (자녀)', grade: 2, classNum: 3 };

  // Mock data for Weekly Stats
  const weeklyData = [
    { day: '월', hours: 4 },
    { day: '화', hours: 5.5 },
    { day: '수', hours: 3 },
    { day: '목', hours: 6 },
    { day: '금', hours: 4.5 },
    { day: '토', hours: 8 },
    { day: '일', hours: 7 },
  ];
  const maxHours = 10;

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
          <User size={24} />
        </div>
        <div>
          <h2 className="font-bold text-lg text-slate-800">{childInfo.name}</h2>
          <p className="text-sm text-slate-500">{childInfo.grade}학년 {childInfo.classNum}반 연동됨</p>
        </div>
      </div>

      <h3 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
        <BarChart2 size={18} /> 주간 학습 분석
      </h3>
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">이번 주 총 학습시간</p>
            <p className="text-3xl font-black text-indigo-600">38<span className="text-lg text-slate-600 font-bold">시간</span> 00<span className="text-lg text-slate-600 font-bold">분</span></p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium mb-1">일평균</p>
            <p className="text-xl font-bold text-slate-700">5.4시간</p>
          </div>
        </div>

        {/* 요일별 학습량 그래프 */}
        <div className="flex justify-between items-end h-28 pt-4 border-t border-slate-50 mb-6">
          {weeklyData.map((data, idx) => (
            <div key={idx} className="flex flex-col items-center w-1/7">
              <div
                className="w-6 bg-indigo-200 hover:bg-indigo-400 rounded-t-md transition-all duration-300"
                style={{ height: `${(data.hours / maxHours) * 100}%`, minHeight: '4px' }}
              ></div>
              <span className="text-xs text-slate-500 mt-2 font-medium">{data.day}</span>
            </div>
          ))}
        </div>

        {/* 언제 공부했는지 (주요 학습 시간대) */}
        <div className="bg-slate-50 p-4 rounded-xl flex items-center gap-3 border border-slate-100">
          <div className="bg-indigo-100 p-2.5 rounded-full text-indigo-600">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">주요 집중 시간대</p>
            <p className="text-sm font-bold text-slate-800">저녁 ~ 밤 (19:00 - 23:00)</p>
          </div>
        </div>
      </div>

      <h3 className="font-bold text-slate-700 mb-3">🏆 이번 주 랭킹 요약</h3>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white shadow-md">
          <p className="text-sm opacity-80 mb-1">우리반 순위</p>
          <p className="text-2xl font-black">3위 <span className="text-sm font-normal">/ 25명</span></p>
        </div>
        <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl p-4 text-white shadow-md">
          <p className="text-sm opacity-80 mb-1">학년 순위</p>
          <p className="text-2xl font-black">42위 <span className="text-sm font-normal">/ 200명</span></p>
        </div>
      </div>

      <h3 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
        <PenTool size={18}/> 최근 업로드한 공부 기록
      </h3>
      <div className="space-y-4 border-l-2 border-slate-200 ml-2 pl-4">
        {records.map(rec => (
          <div key={rec.id} className="relative bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <div className="absolute -left-[23px] top-4 w-3 h-3 bg-indigo-500 rounded-full border-2 border-white"></div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md text-sm">{rec.subject}</span>
              <span className="text-xs text-slate-400">{rec.date}</span>
            </div>
            <p className="font-bold text-slate-800 mb-3">{rec.duration} 학습 완료</p>

            {/* 사진이 첨부된 경우 (실제 이미지 표시로 개선) */}
            {rec.hasPhoto && rec.photoUrl && (
              <div className="w-full h-40 bg-slate-100 rounded-lg mb-3 relative overflow-hidden border border-slate-200">
                <img src={rec.photoUrl} alt="학습 사진" className="w-full h-full object-cover" />
              </div>
            )}

            <div className="bg-slate-50 p-3 rounded-lg mb-3 border border-slate-100">
              <p className="text-xs font-bold text-slate-500 mb-1">상세 공부 내용</p>
              <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{rec.memo}</p>
            </div>

            <div className="flex justify-between items-center">
              <div className="inline-block bg-white text-slate-600 text-xs px-2 py-1 rounded font-medium border border-slate-200">
                학습 만족도: {rec.satisfaction}
              </div>

              {/* 학부모 응원하기 버튼 추가 */}
              <button
                onClick={() => onCheer(rec.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 ${rec.isCheered ? 'bg-pink-100 text-pink-600 border border-pink-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
              >
                <Heart size={14} fill={rec.isCheered ? "currentColor" : "none"} className={rec.isCheered ? "animate-pulse" : ""} />
                {rec.isCheered ? '응원 완료!' : '응원하기'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ParentDashboard;