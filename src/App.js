import React, { useState } from 'react';
import {
  BarChart2,
  Trophy,
  LogOut,
  PenTool,
} from 'lucide-react';
import { INITIAL_RECORDS } from './data/mockData';
import LoginScreen from './components/LoginScreen';
import StudentRecord from './components/StudentRecord';
import StudentStats from './components/StudentStats';
import StudentRanking from './components/StudentRanking';
import ParentDashboard from './components/ParentDashboard';
import NavButton from './components/NavButton';
import SupabaseTest from './components/SupabaseTest';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('record'); // record, stats, ranking
  const [records, setRecords] = useState(INITIAL_RECORDS);

  const handleLogin = (role, userData) => {
    setUser({ role, ...userData });
    setActiveTab(role === 'student' ? 'record' : 'dashboard');
  };

  const handleLogout = () => setUser(null);

  const addRecord = (newRecord) => {
    setRecords([{ id: Date.now(), ...newRecord, isCheered: false }, ...records]);
  };

  // 학부모 응원하기 토글 함수 추가
  const toggleCheer = (recordId) => {
    setRecords(records.map(rec =>
      rec.id === recordId ? { ...rec, isCheered: !rec.isCheered } : rec
    ));
  };

  if (!user) {
    // Supabase 연결 상태를 확인하려면 아래 라인을 주석 처리 해제하세요.
    // return <SupabaseTest />;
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
              {activeTab === 'record' && <StudentRecord onAdd={addRecord} user={user} />}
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
