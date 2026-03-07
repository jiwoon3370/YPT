import React, { useEffect, useState } from 'react';
import { Award, BookOpen, Heart } from 'lucide-react';
import { supabase } from '../lib/supabase';

function StudentStats({ records: initialRecords, user }) {
  const [records, setRecords] = useState(initialRecords || []);

  // Supabase에서 사용자의 기록 불러오기
  useEffect(() => {
    async function fetchRecords() {
      if (!user?.id) return;

      const { data, error } = await supabase
        .from('records')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });

      if (error) {
        console.error('Error fetching records:', error);
        return;
      }

      setRecords(data || []);
    }

    fetchRecords();
  }, [user?.id]);

  // Mock 일일 목표 달성률 계산 (임시: 5시간 목표)
  const targetHours = 5;
  const currentHours = 3.75; // 3시간 45분
  const progressPercent = Math.min((currentHours / targetHours) * 100, 100);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Award className="text-indigo-600" /> 나의 성취도
      </h2>

      {/* 일일 목표 달성률 바 추가 */}
      <div className="bg-white p-5 rounded-2xl shadow-sm mb-6 border border-slate-100">
        <div className="flex justify-between items-end mb-2">
          <div>
            <span className="text-sm font-bold text-slate-500">오늘의 목표</span>
            <p className="text-lg font-black text-slate-800">{targetHours}시간</p>
          </div>
          <div className="text-right">
            <span className="text-xs font-medium text-slate-400">현재 달성률</span>
            <p className="text-lg font-bold text-indigo-600">{Math.round(progressPercent)}%</p>
          </div>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3 mb-1 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-1000 ease-out" style={{ width: `${progressPercent}%` }}></div>
        </div>
        <p className="text-xs text-slate-500 text-right">목표까지 1시간 15분 남았어요!</p>
      </div>

      {/* 뱃지 섹션 */}
      <div className="bg-white p-5 rounded-2xl shadow-sm mb-6 border border-slate-100">
        <h3 className="text-sm font-bold text-slate-500 mb-4">획득한 뱃지 (총 3개)</h3>
        <div className="flex justify-around">
          <Badge icon="🔥" title="3일 연속" desc="작심삼일 탈출" />
          <Badge icon="📏" title="수학 마스터" desc="수학 10시간" />
          <Badge icon="🌱" title="첫 기록" desc="시작이 반이다" />
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4 flex items-center gap-2 mt-8">
        <BookOpen className="text-indigo-600" /> 최근 기록 피드
      </h2>
      <div className="space-y-4">
        {records.map((rec) => (
          <div key={rec.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 relative">
            {/* 학부모가 응원했을 경우 학생에게 보여지는 하트 뱃지 */}
            {rec.isCheered && (
              <div className="absolute -top-3 -right-2 bg-pink-100 border border-pink-200 text-pink-500 px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1 animate-bounce">
                <Heart size={12} fill="currentColor" /> 부모님 응원
              </div>
            )}

            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md text-sm">{rec.subject}</span>
              <span className="text-xs text-slate-400">{rec.date}</span>
            </div>
            <p className="font-bold text-lg text-slate-800 mb-1">{rec.duration} 공부함</p>

            {/* 사진이 있으면 표시 */}
            {rec.hasPhoto && rec.photoUrl && (
              <img src={rec.photoUrl} alt="공부 기록" className="w-full h-32 object-cover rounded-lg mb-3 border border-slate-100" />
            )}

            <p className="text-sm text-slate-600 mb-3 bg-slate-50 p-2 rounded-lg whitespace-pre-line">{rec.memo}</p>
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-700">{rec.satisfaction}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Badge({ icon, title, desc }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center text-2xl shadow-sm border border-amber-200 mb-2">
        {icon}
      </div>
      <span className="text-xs font-bold text-slate-700">{title}</span>
      <span className="text-[10px] text-slate-400">{desc}</span>
    </div>
  );
}

export default StudentStats;