// Mock 데이터 파일
export const MOCK_USERS = [
  { id: 'st01', pw: '1234', role: 'student', nickname: '수능만점가자', grade: 2, classNum: 3 },
  { id: 'st02', pw: '1234', role: 'student', nickname: '열공쟁이', grade: 2, classNum: 3 },
  { id: 'pa01', pw: '1234', role: 'parent', nickname: '든든한지원군' }
];

export const MOCK_CLASS_RANK = [
  { rank: 1, nickname: '수학의신', time: '5h 30m' },
  { rank: 2, nickname: '잠은죽어서', time: '4h 10m' },
  { rank: 3, nickname: '수능만점가자', time: '3h 45m', isMe: true }, // 내 순위
  { rank: 4, nickname: '열공쟁이', time: '2h 20m' },
];

export const MOCK_GRADE_RANK = [
  { rank: 1, nickname: '전교1등할거야', time: '8h 00m' },
  { rank: 2, nickname: '내일은없다', time: '7h 45m' },
  { rank: 3, nickname: '서울대목표', time: '7h 10m' },
  { rank: 42, nickname: '수능만점가자', time: '3h 45m', isMe: true }, // 내 순위
];

// 학생의 과거 기록 목업 (isCheered 추가)
export const INITIAL_RECORDS = [
  { id: 1, subject: '수학', duration: '2시간 15분', satisfaction: '😊 만족해요', memo: '수능특강 미적분 3단원 오답노트 정리 완료!', hasPhoto: true, photoUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=400', date: '오늘 14:30', isCheered: true },
  { id: 2, subject: '영어', duration: '1시간 30분', satisfaction: '😐 보통이에요', memo: '단어 100개 암기, 수능완성 2강 풀이', hasPhoto: false, photoUrl: null, date: '오늘 10:00', isCheered: false },
  { id: 3, subject: '미술 실기', duration: '3시간 0분', satisfaction: '😊 만족해요', memo: '인체 수채화 4절 완성 연습.\n형태력은 좋아졌으나 색감 보완이 더 필요함.', hasPhoto: true, photoUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400', date: '어제 19:00', isCheered: true },
];