const content = {
  brand: '한끼반찬',
  brandMark: '밥',
  documentTitle: '한끼반찬 | 혼자 사는 당신을 위한 집밥',
  navigationLabel: '주요 메뉴',
  arrow: '→',
  theme: {
    darkLabel: '다크 모드 켜기',
    lightLabel: '라이트 모드 켜기',
    darkIcon: '🌙',
    lightIcon: '☀️',
    storageError: '테마 설정을 저장하지 못했어요. 현재 화면에는 적용했어요.',
  },
  navigation: [
    { label: '서비스 소개', href: '#home' },
    { label: '이런 고민이 있나요?', href: '#concerns' },
    { label: '한끼반찬의 장점', href: '#benefits' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '오픈 소식', href: '#updates' },
    { label: '대기자 등록', href: '#waitlist' },
  ],
  hero: {
    id: 'home',
    eyebrow: '혼자 사는 당신을 위한 집밥',
    title: '퇴근한 날에도,\n집밥 한 끼는 간편하게',
    description:
      '1인분 반찬을 퇴근 시간에 맞춰 받고, 매주 먹고 싶은 메뉴를 골라보세요.',
    visualLabel: '오늘 저녁은 든든하게',
    visualNote: '내가 고른 반찬으로 차리는 한 끼',
    meal: ['🍚', '🥬', '🥕', '🍳'],
  },
  concerns: {
    id: 'concerns',
    eyebrow: '혼자 사는 일상',
    title: '혼자 먹는 한 끼, 이런 고민이 있나요?',
    cards: [
      {
        icon: '🛒',
        title: '장 보면 남아요',
        description: '혼자 먹을 만큼만 사기 어려워 식재료를 남기곤 해요.',
      },
      {
        icon: '⏰',
        title: '요리할 시간이 부족해요',
        description: '퇴근하고 나면 직접 요리하기가 부담스러워요.',
      },
      {
        icon: '🍜',
        title: '끼니가 자꾸 단조로워져요',
        description: '간편한 음식을 찾다 보면 라면을 자주 먹게 돼요.',
      },
    ],
  },
  benefits: {
    id: 'benefits',
    eyebrow: '한끼반찬이 함께할게요',
    title: '필요한 만큼, 먹고 싶은 메뉴로',
    description: '한끼반찬은 1인 가구를 위한 소포장 반찬 정기배송 서비스예요.',
    cards: [
      {
        icon: '🥡',
        title: '1인분 소포장',
        description: '혼자 먹기 좋은 양으로 준비해요.',
      },
      {
        icon: '🚪',
        title: '퇴근 시간 맞춤 배송',
        description: '퇴근 시간에 맞춰 반찬을 받아볼 수 있어요.',
      },
      {
        icon: '📝',
        title: '주간 메뉴 선택',
        description: '매주 먹고 싶은 메뉴를 직접 골라요.',
      },
    ],
  },
  howItWorks: {
    id: 'how-it-works',
    eyebrow: '이용 방법',
    title: '간편하게 준비하는 집밥 한 끼',
    steps: [
      {
        number: '01',
        title: '주간 메뉴를 골라요',
        description: '이번 주 먹고 싶은 반찬을 선택해요.',
      },
      {
        number: '02',
        title: '퇴근 시간에 맞춰 받아요',
        description: '퇴근 시간에 맞춰 반찬을 받아요.',
      },
      {
        number: '03',
        title: '1인분씩 즐겨요',
        description: '소포장 반찬으로 간편하게 한 끼를 차려요.',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 확인해보세요',
    questions: [
      {
        question: '한끼반찬은 어떤 사람을 위한 서비스인가요?',
        answer: '혼자 먹기 좋은 양의 반찬이 필요한 1인 가구를 위한 정기배송 서비스예요.',
      },
      {
        question: '반찬 메뉴를 직접 고를 수 있나요?',
        answer: '네, 매주 먹고 싶은 메뉴를 직접 선택하실 수 있어요.',
      },
      {
        question: '배송은 언제 받을 수 있나요?',
        answer: '퇴근 시간에 맞춰 반찬을 받아보실 수 있도록 준비하고 있어요.',
      },
    ],
  },
  updates: {
    id: 'updates',
    eyebrow: '곧 만나요',
    title: '한끼반찬 오픈 소식을 먼저 받아보세요',
    description: '한끼반찬이 준비 중이에요. 오픈 소식은 곧 전해드릴게요.',
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '오픈 알림',
    title: '한끼반찬 오픈 소식을 먼저 받아보세요',
    description: '이메일을 등록하고 서비스 오픈 소식을 받아보세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력해 주세요',
    submitLabel: '등록하기',
    heroLink: '오픈 알림 받기',
    error: '이메일 형식을 확인해 주세요.',
    done: '등록이 완료됐어요. 오픈 소식을 전해드릴게요.',
    duplicate: '이미 등록된 이메일 주소예요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
    storageError: '등록 정보를 읽거나 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.',
  },
  footer: '매일의 한 끼가 조금 더 따뜻하도록.',
}

export default content
