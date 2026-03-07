import React, { useState, useRef } from 'react';
import { PenTool, Camera, CheckCircle2, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

function StudentRecord({ user }) {
  const [subject, setSubject] = useState('수학');
  const [customSubject, setCustomSubject] = useState('');
  const [hours, setHours] = useState('');
  const [minutes, setMinutes] = useState('');
  const [satisfaction, setSatisfaction] = useState('😊 만족해요');
  const [memo, setMemo] = useState('');
  const [isUploaded, setIsUploaded] = useState(false);
  const [error, setError] = useState('');

  // 사진 미리보기 및 파일 관리를 위한 State
  const [photoPreview, setPhotoPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  // 1. 파일 선택 시 미리보기 생성 (서버 업로드는 저장 버튼 클릭 시 수행)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // 2. Supabase Storage에 실제 업로드하는 함수
  const uploadPhotoToStorage = async (file) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    // 'study-images' 버킷이 Supabase에 생성되어 있어야 합니다.
    const { error: uploadError } = await supabase.storage
      .from('study-images')
      .upload(filePath, file);

    if (uploadError) {
      console.error('Upload Error:', uploadError);
      return null;
    }

    const { data } = supabase.storage
      .from('study-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalSubject = subject === '직접 입력' ? customSubject.trim() : subject;
    if (!finalSubject) return alert('과목을 입력해주세요.');
    if (!hours && !minutes) return alert('공부 시간을 입력해주세요.');

    const duration = `${hours ? hours + '시간' : ''} ${minutes ? minutes + '분' : ''}`.trim();

    try {
      let photoUrl = null;

      // 사진이 선택되어 있다면 업로드 진행
      if (selectedFile) {
        photoUrl = await uploadPhotoToStorage(selectedFile);
      }

      const { error: insertError } = await supabase
        .from('records')
        .insert({
          user_id: user.id,
          subject: finalSubject,
          duration: duration,
          satisfaction: satisfaction,
          memo: memo,
          photo_url: photoUrl,
          created_at: new Date()
        });

      if (insertError) throw insertError;

      setIsUploaded(true);

      // 상태 초기화
      setTimeout(() => {
        setIsUploaded(false);
        setHours('');
        setMinutes('');
        setMemo('');
        setCustomSubject('');
        setPhotoPreview(null);
        setSelectedFile(null);
      }, 2000);

    } catch (err) {
  console.error("상세 에러:", err);
  // 에러의 구체적인 메시지를 화면에 보여줍니다.
  setError(`오류 발생: ${err.message || '알 수 없는 에러'}`);
}
  };

  if (isUploaded) {
    return (
      <div className="p-6 h-full flex flex-col items-center justify-center text-center animate-in fade-in">
        <CheckCircle2 size={64} className="text-emerald-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">기록 완료!</h2>
        <p className="text-slate-500">오늘도 고생 많았어요. 멋집니다!</p>
      </div>
    );
  }

  return (
    <div className="p-6 animate-in slide-in-from-bottom-4">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <PenTool className="text-indigo-600" /> 방금 마친 공부 기록하기
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">{error}</p>}
        
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <label className="block text-sm font-bold text-slate-700 mb-2">무엇을 공부했나요?</label>
          <select 
            value={subject} 
            onChange={e => setSubject(e.target.value)} 
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option>수학</option><option>국어</option><option>영어</option><option>한국사</option><option>탐구</option><option>제2외국어</option><option>직접 입력</option>
          </select>

          {subject === '직접 입력' && (
            <input
              type="text"
              placeholder="과목명 직접 입력"
              value={customSubject}
              onChange={e => setCustomSubject(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl mb-4 focus:ring-2 focus:ring-indigo-500 outline-none animate-in fade-in slide-in-from-top-2"
              autoFocus
            />
          )}

          <label className="block text-sm font-bold text-slate-700 mb-2">얼마나 공부했나요?</label>
          <div className="flex gap-4">
            <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-xl p-3">
              <input type="number" min="0" placeholder="0" className="w-full bg-transparent outline-none text-right font-bold text-lg" value={hours} onChange={e => setHours(e.target.value)} />
              <span className="ml-2 text-slate-500">시간</span>
            </div>
            <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-xl p-3">
              <input type="number" min="0" max="59" placeholder="0" className="w-full bg-transparent outline-none text-right font-bold text-lg" value={minutes} onChange={e => setMinutes(e.target.value)} />
              <span className="ml-2 text-slate-500">분</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <label className="block text-sm font-bold text-slate-700 mb-2">오늘 공부한 상세 내용</label>
          <textarea
            rows="4" 
            placeholder="어떤 교재를 풀었는지, 실기 연습 내용이나 어려웠던 점 등을 자세히 적어보세요."
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl mb-4 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            value={memo} 
            onChange={e => setMemo(e.target.value)}
          ></textarea>

          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleFileChange}
          />

          {photoPreview ? (
            <div className="relative mb-4 rounded-xl overflow-hidden border border-slate-200">
              <img src={photoPreview} alt="Preview" className="w-full h-48 object-cover" />
              <button
                type="button"
                onClick={() => { setPhotoPreview(null); setSelectedFile(null); }}
                className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1.5 hover:bg-black/80"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="w-full py-4 flex flex-col items-center justify-center gap-1 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-300 transition font-medium"
            >
              <Camera size={24} className="mb-1" />
              <span>공부 흔적 사진 첨부 (선택)</span>
              <span className="text-xs text-slate-400 font-normal">문제집, 실기 작품 등을 찍어 올리세요</span>
            </button>
          )}
        </div>

        <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg active:scale-95 transition">
          기록 저장하기
        </button>
      </form>
    </div>
  );
}

export default StudentRecord;