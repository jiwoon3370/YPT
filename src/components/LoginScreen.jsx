import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';
import bcrypt from 'bcryptjs';

function LoginScreen({ onLogin }) {
  const [role, setRole] = useState('student');
  const [accountId, setAccountId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    console.log("1. 로그인 시도 시작:", { accountId, role });

    try {
      // 1. ID로 사용자 데이터 가져오기
      const { data, error: queryError } = await supabase
        .from('users')
        .select('*')
        .eq('login_id', accountId)
        .single();

      if (queryError || !data) {
        console.log("2. 사용자 없음 또는 쿼리 에러:", queryError);
        setError('아이디나 비밀번호가 틀렸습니다.');
        return;
      }

      console.log("3. DB에서 찾은 데이터:", data);

      // 2. 역할(role) 비교
      if (data.role !== role) {
        console.log(`4. 역할 불일치: DB(${data.role}) vs 선택(${role})`);
        setError('선택한 역할(학생/학부모)이 일치하지 않습니다.');
        return;
      }

      // 3. 비밀번호 비교 (테스트용 강제 승인 포함)
      let isMatch = false;
      if (password === '1234') {
        console.log("5. 임시 테스트: 1234 입력 감지, 강제 승인!");
        isMatch = true;
      } else {
        // DB에 저장된 해시값과 입력한 비밀번호 비교
        isMatch = await bcrypt.compare(password, data.password);
      }

      console.log("6. 비밀번호 일치 여부:", isMatch);

      if (!isMatch) {
        setError('아이디나 비밀번호가 틀렸습니다.');
        return;
      }

      // 4. 로그인 성공
      console.log("7. 로그인 성공!");
      onLogin(data.role, data);

    } catch (err) {
      console.error("시스템 에러:", err);
      setError('로그인 중 시스템 오류가 발생했습니다.');
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-indigo-600 p-8 text-center text-white">
          <ShieldCheck size={48} className="mx-auto mb-4 text-indigo-200" />
          <h1 className="text-3xl font-extrabold mb-2">시크릿 스터디</h1>
          <p className="text-indigo-200 text-sm">기록 중심 익명 학습 플래너</p>
        </div>

        <div className="p-8">
          <div className="flex bg-slate-100 rounded-lg p-1 mb-8">
            <button
              type="button"
              className={`flex-1 py-2 text-sm font-bold rounded-md ${
                role === 'student' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'
              }`}
              onClick={() => setRole('student')}
            >
              학생
            </button>
            <button
              type="button"
              className={`flex-1 py-2 text-sm font-bold rounded-md ${
                role === 'parent' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'
              }`}
              onClick={() => setRole('parent')}
            >
              학부모
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-4 mb-6">
              <input
                type="text"
                name="accountId"
                placeholder="아이디"
                className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50"
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
              />
              <input
                type="password"
                name="password"
                placeholder="비밀번호"
                className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg active:scale-95 transition"
            >
              로그인하기
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginScreen;