import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from '../lib/supabase';
import { Trophy, Users, GraduationCap, Medal } from 'lucide-react';

function StudentRanking({ user }) {
  const [rankType, setRankType] = useState('class');
  const [allUsersRecords, setAllUsersRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllData() {
      setLoading(true);
      // [수정] classNum 대신 class를 선택합니다 (DB 구조에 맞춤)
      const { data, error } = await supabase
        .from('records')
        .select(`
          duration,
          user_id,
          users ( id, nickname, grade, class )
        `);

      if (error) {
        console.error('랭킹 로딩 에러:', error);
      } else {
        setAllUsersRecords(data || []);
      }
      setLoading(false);
    }
    fetchAllData();
  }, []);

  const parseMinutes = (str) => {
    if (!str) return 0;
    const h = str.match(/(\d+)시간/) ? parseInt(str.match(/(\d+)시간/)[1]) : 0;
    const m = str.match(/(\d+)분/) ? parseInt(str.match(/(\d+)분/)[1]) : 0;
    return h * 60 + m;
  };

  const rankings = useMemo(() => {
    const userStats = allUsersRecords.reduce((acc, curr) => {
      const u = curr.users;
      if (!u) return acc;
      if (!acc[u.id]) {
        // [수정] u.classNum 대신 u.class 사용
        acc[u.id] = { id: u.id, nickname: u.nickname, grade: u.grade, class: u.class, totalMins: 0 };
      }
      acc[u.id].totalMins += parseMinutes(curr.duration);
      return acc;
    }, {});

    // 내가 목록에 없으면 추가 (내 정보의 classNum/class 필드 확인 필요)
    if (!userStats[user.id]) {
      userStats[user.id] = { 
        id: user.id, 
        nickname: user.nickname, 
        grade: user.grade, 
        class: user.classNum || user.class, // 로그인 세션 데이터에 맞춰 유연하게 대응
        totalMins: 0 
      };
    }

    const userList = Object.values(userStats);

    const getSortedRank = (list) => {
      return list
        .sort((a, b) => b.totalMins - a.totalMins)
        .map((item, index) => ({
          ...item,
          rank: index + 1,
          timeStr: `${Math.floor(item.totalMins / 60)}h ${item.totalMins % 60}m`,
          isMe: item.id === user.id
        }));
    };

    // 내 학년(grade)과 같은 사람 필터링
    const gradeList = userList.filter(u => Number(u.grade) === Number(user.grade));
    
    // 내 반(class)과 같은 사람 필터링 (user.classNum과 비교)
    const classList = gradeList.filter(u => Number(u.class) === Number(user.classNum || user.class));

    return {
      grade: getSortedRank(gradeList),
      class: getSortedRank(classList)
    };
  }, [allUsersRecords, user]);

  const activeRanking = rankType === 'class' ? rankings.class : rankings.grade;
  const myRankInfo = activeRanking.find(r => r.isMe);

  if (loading) return <div className="p-10 text-center text-slate-400">🔥 순위 집계 중...</div>;

  return (
    <div className="p-6 pb-24">
      {/* 탭 버튼 */}
      <div className="flex bg-slate-200 rounded-xl p-1 mb-6 border border-slate-300">
        <button 
          className={`flex-1 py-2.5 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1 ${rankType === 'class' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`} 
          onClick={() => setRankType('class')}
        >
          <Users size={14} /> {user.grade}-{user.classNum}반
        </button>
        <button 
          className={`flex-1 py-2.5 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1 ${rankType === 'grade' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`} 
          onClick={() => setRankType('grade')}
        >
          <GraduationCap size={14} /> {user.grade}학년
        </button>
      </div>

      {/* 내 순위 카드 */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white mb-8 shadow-xl relative overflow-hidden">
        <Medal className="absolute right-[-10px] bottom-[-10px] text-white/10 w-32 h-32 rotate-12" />
        <h2 className="text-sm font-medium opacity-80 mb-1">나의 {rankType === 'class' ? '반' : '학년'} 순위</h2>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-black">{myRankInfo?.rank || '1'}</span>
          <span className="text-lg opacity-80 font-bold">위</span>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span className="text-xs bg-white/20 px-3 py-1.5 rounded-full font-medium">
            전체 공부 시간: {myRankInfo?.timeStr || '0h 0m'}
          </span>
        </div>
      </div>

      {/* 리스트 */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
        <ul className="divide-y divide-slate-100">
          {activeRanking.map((r) => (
            <li key={r.id} className={`p-4 flex items-center ${r.isMe ? 'bg-indigo-50/70' : ''}`}>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-sm mr-4
                ${r.rank === 1 ? 'bg-amber-400 text-white shadow-md' :
                  r.rank === 2 ? 'bg-slate-300 text-white shadow-sm' :
                  r.rank === 3 ? 'bg-orange-300 text-white shadow-sm' : 'bg-slate-100 text-slate-500'}`}>
                {r.rank}
              </div>
              <div className="flex-1">
                <p className={`font-bold text-sm ${r.isMe ? 'text-indigo-700' : 'text-slate-800'}`}>
                  {r.nickname} 
                  {r.isMe && <span className="ml-2 text-[9px] bg-indigo-600 text-white px-1.5 py-0.5 rounded uppercase font-black">Me</span>}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">{r.grade}학년 {r.class}반</p>
              </div>
              <div className="text-right">
                <p className="font-black text-sm text-slate-700">{r.timeStr}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StudentRanking;