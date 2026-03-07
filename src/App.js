import React, { useState, useEffect } from 'react';
import { BarChart2, Trophy, LogOut, PenTool } from 'lucide-react';
import { supabase } from './lib/supabase'; // supabase 임포트 확인
import LoginScreen from './components/LoginScreen';
import StudentRecord from './components/StudentRecord';
import StudentStats from './components/StudentStats';
import StudentRanking from './components/StudentRanking';
import ParentDashboard from './components/ParentDashboard';
import NavButton from './components/NavButton';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('record');
  const [records, setRecords] = useState([]);

  // 1. 데이터 불러오기 함수 (오타 수정 완료)
  const fetchRecords = async () => {
    if (!user) return;

    console.log("데이터 불러오기 시작...");
    const { data, error } = await supabase
      .from('records')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error("데이터 로딩 에러:", error);
    } else {
      console.log("불러온 데이터:", data);
      setRecords(data);
    }
  };

  // 2. 로그인 시 최초 1회 데이터 로드
  useEffect(() => {
    if (user) {
      fetchRecords();
    }
  }, [user]);

  const handleLogin = (role, userData) => {
    setUser({ role, ...userData });
    setActiveTab(role === 'student' ? 'record' : 'dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setRecords([]);
  };

  // 3. 기록 추가 후 호출될 콜백 함수
  const handleRecordAdded = () => {
    fetchRecords();
  };

  // 학부모 응원하기 토글 (DB 연동은 추후 가능)
  const toggleCheer = (recordId) => {
    setRecords(records.map(rec =>
      rec.id === recordId ? { ...rec, isCheered: !rec.isCheered } : rec
    ));
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center font-sans text-slate-800">
      <div className="w-full max-w-md bg-white shadow-2xl overflow-hidden flex flex-col h-screen relative">
        <header className="bg-indigo-600 text-white p-4 flex justify-between items-center shadow-md z-10">
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              {user.role === 'student' ? '열공기록장' : '학부모 라운지'}
            </h1>
            <p className="text-xs text-indigo-200">
              환영합니다, <span className="font-semibold text-white">{user.nickname}</span>님
            </p>
          </div>
          <button onClick={handleLogout} className="p-2 bg-indigo-700 rounded-full hover:bg-indigo-800 transition">
            <LogOut size={18} />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-50 pb-20">
          {user.role === 'student' && (
            <>
              {/* onRecordAdded 프롭을 전달합니다 */}
              {activeTab === 'record' && (
                <StudentRecord user={user} onRecordAdded={handleRecordAdded} />
              )}
              {activeTab === 'stats' && <StudentStats records={records} user={user} />}
              {activeTab === 'ranking' && <StudentRanking user={user} />}
            </>
          )}
          {user.role === 'parent' && <ParentDashboard records={records} onCheer={toggleCheer} />}
        </main>

        {user.role === 'student' && (
          <nav className="absolute bottom-0 w-full bg-white border-t border-slate-200 flex justify-around p-3 pb-safe z-20">
            <NavButton active={activeTab === 'record'} onClick={() => setActiveTab('record')} icon={<PenTool size={24} />} label="기록하기" />
            <NavButton active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} icon={<BarChart2 size={24} />} label="내 통계" />
            <NavButton active={activeTab === 'ranking'} onClick={() => setActiveTab('ranking')} icon={<Trophy size={24} />} label="랭킹" />
          </nav>
        )}
      </div>
    </div>
  );
}

export default App;