import React, { useEffect, useState } from 'react';
import { Award, BookOpen, Heart, Clock, BarChart3 } from 'lucide-react';
import { supabase } from '../lib/supabase';

function StudentStats({ records: initialRecords, user }) {
  const [records, setRecords] = useState(initialRecords || []);

  useEffect(() => {
    async function fetchRecords() {
      if (!user?.id) return;
      const { data, error } = await supabase
        .from('records')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching records:', error);
        return;
      }
      setRecords(data || []);
    }
    fetchRecords();
  }, [user?.id, initialRecords]);

  // 시간 파싱 함수 ("1시간 30분" -> 90)
  const parseMinutes = (str) => {
    if (!str) return 0;
    const h = str.match(/(\d+)시간/) ? parseInt(str.match(/(\d+)시간/)[1]) : 0;
    const m = str.match(/(\d+)분/) ? parseInt(str.match(/(\d+)분/)[1]) : 0;
    return h * 60 + m;
  };

  // 과목별 통계 계산
  const statsBySubject = records.reduce((acc, rec) => {
    const mins = parseMinutes(rec.duration);
    acc[rec.subject] = (acc[rec.subject] || 0) + mins;
    return acc;
  }, {});

  const totalMinutes = Object.values(statsBySubject).reduce((a, b) => a + b, 0);
  const sortedSubjects = Object.entries(statsBySubject).sort((a, b) => b[1] - a[1]);

  return (
    <div className="p-6 pb-24 space-y-8">
      <h2 className="text-xl font-bold flex items-center gap-2">
        <Award className="text-indigo-600" /> 나의 성취도
      </h2>

      {/* 1. 과목별 공부 통계 (막대 그래프 형태) */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-bold text-slate-500 mb-5 flex items-center gap-2">
          <BarChart3 size={16} className="text-indigo-500" /> 과목별 공부 비중
        </h3>
        <div className="space-y-5">
          {sortedSubjects.length > 0 ? (
            sortedSubjects.map(([subject, mins]) => (
              <div key={subject}>
                <div className="flex justify-between text-xs mb-1.5 font-bold text-slate-700">
                  <span>{subject}</span>
                  <span className="text-indigo-600">
                    {Math.floor(mins / 60)}시간 {mins % 60}분
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${(mins / (totalMinutes || 1)) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-400 text-sm py-4">아직 통계 데이터가 없습니다.</p>
          )}
        </div>
      </div>

      {/* 2. 뱃지 섹션 (기존 동그라미 디자인 유지) */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-bold text-slate-500 mb-4">획득한 뱃지</h3>
        <div className="flex justify-around">
          <Badge 
            icon="🌱" 
            title="첫 기록" 
            desc="시작이 반이다" 
            isActive={records.length >= 1} 
          />
          <Badge 
            icon="🔥" 
            title="열공 모드" 
            desc="기록 5개 달성" 
            isActive={records.length >= 5} 
          />
          <Badge 
            icon="📏" 
            title="수학 마스터" 
            desc="수학 집중 학습" 
            isActive={statsBySubject['수학'] > 60} // 수학 1시간 이상
          />
        </div>
      </div>

      {/* 3. 최근 공부 피드 (최근 5개로 제한) */}
      <div className="space-y-4">
        <div className="flex justify-between items-center mt-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BookOpen className="text-indigo-600" /> 최근 공부 피드
          </h2>
          <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
            최근 5개 기록
          </span>
        </div>

        {/* .slice(0, 5)를 추가하여 5개만 */}
        {records.length > 0 ? (
          records.slice(0, 5).map((rec) => (
            <div key={rec.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative animate-in fade-in slide-in-from-bottom-2">
              {rec.isCheered && (
                <div className="absolute -top-3 -right-2 bg-pink-100 border border-pink-200 text-pink-500 px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1 animate-bounce">
                  <Heart size={12} fill="currentColor" /> 부모님 응원
                </div>
              )}
              
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md text-[11px]">{rec.subject}</span>
                <span className="text-[10px] text-slate-400">
                  {new Date(rec.created_at).toLocaleDateString()}
                </span>
              </div>
              
              <p className="font-bold text-base text-slate-800 mb-1">{rec.duration} 공부함</p>
              
              {rec.photo_url && (
                <img src={rec.photo_url} alt="공부 흔적" className="w-full h-40 object-cover rounded-xl my-3 border border-slate-100 shadow-inner" />
              )}
              
              <p className="text-sm text-slate-600 mb-3 bg-slate-50 p-3 rounded-xl whitespace-pre-line leading-relaxed">
                {rec.memo || "오늘도 열심히 공부했습니다!"}
              </p>
              
              <div className="text-xs font-medium text-slate-400 italic">
                {rec.satisfaction}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-slate-400 bg-white rounded-2xl border border-dashed border-slate-200">
            <p>아직 기록이 없어요. 첫 공부를 시작해볼까요?</p>
          </div>
        )}

        {/* 기록이 5개 이상일 때 안내 문구 */}
        {records.length > 5 && (
          <p className="text-center text-xs text-slate-400 py-2">
            이전 기록은 전체 리스트에서 확인하세요 (준비 중)
          </p>
        )}
      </div>
    </div>
  );
}

function Badge({ icon, title, desc, isActive }) {
  return (
    <div className={`flex flex-col items-center transition-all duration-700 ${isActive ? 'opacity-100 scale-100' : 'opacity-30 grayscale scale-90'}`}>
      <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-sm border mb-2 
        ${isActive ? 'bg-gradient-to-br from-amber-100 to-orange-100 border-amber-200' : 'bg-slate-50 border-slate-200'}`}>
        {icon}
      </div>
      <span className="text-[11px] font-bold text-slate-700 mb-0.5">{title}</span>
      <span className="text-[9px] text-slate-400">{desc}</span>
    </div>
  );
}

export default StudentStats;