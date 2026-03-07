import React, { useEffect } from 'react';
import { supabase } from '../lib/supabase';

// 간단한 컴포넌트를 만들어 콘솔에 데이터를 찍어보는 용도
export default function SupabaseTest() {
  useEffect(() => {
    async function fetchRecords() {
      const { data, error } = await supabase
        .from('records')
        .select('*');

      if (error) {
        console.error('Supabase error:', error);
      } else {
        console.log('Supabase data:', data);
      }
    }

    fetchRecords();
  }, []);

  return (
    <div className="p-4">
      <p>Supabase 연결 테스트 중... 콘솔을 확인하세요.</p>
    </div>
  );
}