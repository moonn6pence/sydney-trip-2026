// 일정 데이터. 여기만 고치면 사이트 전체에 반영돼요.
// type: move(이동) | sight(구경) | food(식사·카페) | rest(휴식) | tour(투어) | book(예약)
// map: 구글 지도 검색어 (없으면 지도 링크 생략)

window.TRIP = {
  hotel: "YEHS Hotel Sydney Harbour Suites 252 Sussex Street Sydney",
  days: [
    {
      date: "2026-12-22", label: "12/22", dow: "화",
      title: "출발",
      items: [
        { time: "20:00", type: "move", title: "인천 출발", desc: "밤 비행기로 시드니로" }
      ]
    },
    {
      date: "2026-12-23", label: "12/23", dow: "수",
      title: "도착 · 하버와 오페라 하우스",
      items: [
        { time: "08:20", type: "move", title: "시드니 공항 도착", desc: "공항철도로 Town Hall까지 와서 호텔에 짐 맡기기 (체크인 15:00)", map: "Sydney International Airport" },
        { time: "12:00", type: "food", title: "점심: 달링하버 · 차이나타운", desc: "호텔에서 걸어갈 수 있는 거리, 가볍게 먹기", map: "Darling Harbour Sydney" },
        { time: "14:00", type: "sight", title: "서큘러 키 → 오페라 하우스", desc: "사진 1차, Opera Bar에서 하버를 보며 한잔", map: "Sydney Opera House" },
        { time: "15:00", type: "sight", title: "로열 보태닉 가든", desc: "정원 산책하며 Mrs Macquarie's Chair까지", map: "Royal Botanic Garden Sydney" },
        { time: "16:30", type: "sight", title: "Mrs Macquarie's Chair", desc: "오페라 하우스와 하버 브리지가 한 장에 담기는 대표 포토 스팟. 17:15쯤 출발 (Alfie's까지 걸어서 20~25분)", map: "Mrs Macquarie's Chair Sydney" },
        { time: "17:45", type: "book", title: "저녁: Alfie's", desc: "예약 완료 ✅ · 4-6 Bligh St · 식사 시간 90분 · 메뉴는 채끝(설로인) 하나, 영하 10도 마티니 추천", map: "Alfie's 4-6 Bligh Street Sydney" },
        { time: "19:30", type: "sight", title: "마틴 플레이스 크리스마스 마켓", desc: "걸어서 2~3분. 마켓 구경하다가 해가 진 뒤 트리 조명 보기", map: "Martin Place Sydney" }
      ]
    },
    {
      date: "2026-12-24", label: "12/24", dow: "목",
      title: "서리 힐스 · 본다이 · 크리스마스 이브",
      note: "서리 힐스 카페는 오후 3~4시면 닫는 곳이 많아서 아침에 가요. 크리스마스 이브라 더 일찍 닫을 수도 있어요.",
      items: [
        { time: "06:30", type: "sight", title: "하버 러닝", desc: "호텔 → 바랑가루 → 더 록스 → 오페라 하우스 → 보태닉 가든 (8~10km)", map: "Barangaroo Reserve" },
        { time: "08:30", type: "food", title: "아침: 서리 힐스 카페", desc: "Single O (오후 3시 마감) 또는 Reuben Hills (오후 3시 30분~4시 마감), 둘 다 7시에 열어요", map: "Single O Surry Hills" },
        { time: "10:00", type: "food", title: "Bourke Street Bakery · Crown St 산책", desc: "빵 사고 Crown St 편집숍 구경 (가게들은 보통 10시쯤 열어요)", map: "Bourke Street Bakery Surry Hills" },
        { time: "11:30", type: "move", title: "333번 버스 → 본다이", desc: "Oxford St 정류장에서 타기", map: "Oxford Street Darlinghurst" },
        { time: "12:15", type: "food", title: "점심: Glory Days", desc: "Bondi Pavilion 안 올데이 다이너", map: "Glory Days Bondi Pavilion" },
        { time: "13:00", type: "sight", title: "본다이 비치 수영", desc: "빨강·노랑 깃발 사이에서만 수영하기. 물이 가장 따뜻한 오후 시간", map: "Bondi Beach" },
        { time: "15:30", type: "move", title: "샤워 후 333번 버스 → 시내", desc: "Bondi Pavilion 공용 샤워실·탈의실에서 씻고 갈아입기", map: "Bondi Pavilion" },
        { time: "17:00", type: "food", title: "장보기", desc: "World Square Coles 또는 Town Hall Woolworths · 아래 장보기 목록 참고", map: "Coles World Square" },
        { time: "18:00", type: "rest", title: "숙소에서 쉬기", desc: "장 본 것 냉장고에 넣고 잠깐 휴식" },
        { time: "19:30", type: "sight", title: "Observatory Hill 해 질 녘", desc: "하버 브리지 너머로 지는 해 보기 (일몰 20시 전후), 일찍 가서 자리 잡기", map: "Observatory Hill Sydney" },
        { time: "20:30", type: "food", title: "저녁: The Lord Nelson", desc: "언덕 바로 아래 오래된 펍에서 크리스마스 이브 보내기", map: "Lord Nelson Brewery Hotel" }
      ]
    },
    {
      date: "2026-12-25", label: "12/25", dow: "금",
      title: "크리스마스 · 노스시드니 피크닉",
      note: "대부분 가게가 문을 닫는 날. 점심, 물, 간식까지 전부 챙겨 가세요. 공중화장실은 밀슨스 포인트 역 근처에 있어요.",
      items: [
        { time: "08:30", type: "rest", title: "숙소에서 아침 + 피크닉 준비", desc: "도시락, 돗자리, 물, 선크림, 쓰레기 봉투 챙기기" },
        { time: "09:30", type: "move", title: "호텔 → Pyrmont Bay 선착장", desc: "피르몬트 브리지를 건너 걸어서 약 10분. Barangaroo 선착장에서 타도 됨 (걸어서 약 15분)", map: "Pyrmont Bay Wharf" },
        { time: "09:45", type: "move", title: "F4 페리 → McMahons Point", desc: "꼭 'Circular Quay 방향' F4를 타세요. 약 15분, 공휴일 시간표", map: "McMahons Point Wharf" },
        { time: "10:15", type: "sight", title: "Blues Point Reserve", desc: "선착장에서 걸어서 5분. 하버 브리지와 오페라 하우스가 한 화면에 담기는 잔디밭", map: "Blues Point Reserve" },
        { time: "11:00", type: "sight", title: "라벤더 베이 → Wendy's Secret Garden", desc: "만을 따라 15분 산책, 나무 그늘이 많은 숨은 정원", map: "Wendy's Secret Garden Lavender Bay" },
        { time: "12:00", type: "sight", title: "루나 파크 앞 → 밀슨스 포인트", desc: "유명한 입구 얼굴 앞에서 사진 찍기 (당일 운영 여부는 미확인)", map: "Luna Park Sydney" },
        { time: "12:30", type: "food", title: "Bradfield Park 피크닉", desc: "하버 브리지 바로 아래 잔디밭, 정면에 오페라 하우스. 그늘 자리는 일찍 참", map: "Bradfield Park Milsons Point" },
        { time: "14:30", type: "sight", title: "키리빌리 동네 산책", desc: "조용한 골목길을 걸어 오페라 하우스 정면 전망대까지", map: "Mary Booth Lookout Kirribilli" },
        { time: "16:00", type: "move", title: "하버 브리지 걸어서 건너기", desc: "Burton St 계단으로 올라가 약 20분. 건너는 내내 정면에 오페라 하우스", map: "Sydney Harbour Bridge Burton Street stairs" },
        { time: "16:30", type: "move", title: "더 록스 → 호텔", desc: "걸어서 25분, 또는 서큘러 키에서 L2·L3 라이트레일을 타고 Town Hall 하차", map: "Circular Quay Light Rail" },
        { time: "18:30", type: "food", title: "저녁: 숙소에서 스테이크", desc: "크리스마스 디너. 다음 날 06:50 투어가 있으니 일찍 자기" }
      ]
    },
    {
      date: "2026-12-26", label: "12/26", dow: "토",
      title: "포트 스테판 투어",
      items: [
        { time: "06:50", type: "tour", title: "포트 스테판 투어", desc: "아침은 전날 사 둔 걸로 · 18:30 복귀" },
        { time: "저녁", type: "food", title: "저녁: The Meat & Wine Co 달링하버 또는 숙소", desc: "호텔에서 걸어갈 수 있음 · 공휴일이라 할증 요금이 붙을 수 있음", map: "The Meat & Wine Co Darling Harbour" }
      ]
    },
    {
      date: "2026-12-27", label: "12/27", dow: "일",
      title: "더 록스 마켓 · 블루마운틴",
      items: [
        { time: "07:00", type: "sight", title: "러닝 (선택)", desc: "24일과 같은 하버 코스" },
        { time: "09:00", type: "food", title: "아침: Black & White Espresso", desc: "더 록스 · 대안: The Fine Food Store", map: "Black & White Espresso The Rocks" },
        { time: "10:00", type: "sight", title: "더 록스 마켓", desc: "노점 음식으로 하버 브리지 아래에서 점심 · 연휴 주말이라 문을 여는지 therocks.com에서 확인", map: "The Rocks Markets" },
        { time: "14:30", type: "tour", title: "블루마운틴 투어", desc: "21:00 복귀" }
      ]
    },
    {
      date: "2026-12-28", label: "12/28", dow: "월",
      title: "왓슨스 베이 · 귀국",
      note: "박싱데이 대체 공휴일이에요. 영업시간과 할증 요금을 확인하세요.",
      items: [
        { time: "09:00", type: "food", title: "아침: 호텔 근처 카페", desc: "공휴일이라 문 연 곳 확인하기" },
        { time: "11:00", type: "rest", title: "체크아웃 · 짐 맡기기", desc: "호텔 짐 보관 서비스 이용" },
        { time: "12:00", type: "move", title: "왓슨스 베이행 페리", desc: "서큘러 키 출발", map: "Watsons Bay Wharf" },
        { time: "12:45", type: "food", title: "점심: Doyles on the Beach", desc: "해변 바로 앞 해산물 레스토랑, 예약 권장 · 예약 없이 가볍게 먹으려면 Doyles Garden Bar", map: "Doyles on the Beach Watsons Bay" },
        { time: "16:00", type: "sight", title: "오페라 하우스 사진 2차", desc: "돌아오는 페리에서도 찍기", map: "Sydney Opera House" },
        { time: "18:00", type: "move", title: "호텔에서 짐 찾아 공항으로", desc: "Town Hall역에서 공항철도, 19시쯤 공항 도착" },
        { time: "21:55", type: "move", title: "시드니 출발", desc: "인천으로" }
      ]
    }
  ],
  checklist: [
    { id: "alfies", text: "Alfie's 12/23 17:45 예약", done: true },
    { id: "doyles", text: "Doyles on the Beach 12/28 점심 예약" },
    { id: "kitchen", text: "호텔에 객실 조리 시설(인덕션·프라이팬) 있는지 문의" },
    { id: "tours", text: "포트 스테판 · 블루마운틴 투어 집합 장소·시간 재확인" },
    { id: "rocks", text: "12/27 더 록스 마켓 운영 여부 확인 (therocks.com)" },
    { id: "app", text: "TripView 또는 Transport NSW 앱 설치" },
    { id: "card", text: "해외 결제 되는 컨택리스 카드 1인 1장" },
    { id: "swim", text: "수영복, 비치 타월, 선크림, 러닝화" },
    { id: "mat", text: "피크닉 돗자리" }
  ],
  shopping: [
    { id: "steak", text: "스테이크용 소고기 (25일 저녁 + 26일 여분)" },
    { id: "veg", text: "가니시 채소, 버터, 소금·후추, 마늘" },
    { id: "picnic", text: "25일 피크닉: 빵, 치즈, 햄, 과일(체리·망고), 과자" },
    { id: "bfast", text: "25·26일 아침거리 (26일은 06:50 출발)" },
    { id: "water", text: "물, 음료" },
    { id: "wine", text: "와인·맥주 (BWS나 Liquorland 같은 주류 매장에서 사야 함)" },
    { id: "bag", text: "장바구니, 쓰레기 봉투, 키친타월" }
  ]
};
