const theaterBookingUrls = {
  "CGV 서면": "https://cgv.co.kr/cnm/movieBook/cinema?siteNm=%EC%84%9C%EB%A9%B4&siteNo=0005",
  "CGV 센텀시티": "https://cgv.co.kr/cnm/movieBook/cinema?siteNm=%EC%84%BC%ED%85%80%EC%8B%9C%ED%8B%B0&siteNo=0089",
  "CGV 아시아드": "https://cgv.co.kr/cnm/movieBook/cinema?siteNm=%EC%95%84%EC%8B%9C%EC%95%84%EB%93%9C&siteNo=0011",
  "롯데시네마 광복": "https://www.lottecinema.co.kr/NLCHS/Cinema/Detail?divisionCode=1&detailDivisionCode=101&cinemaID=2009",
  "롯데시네마 부산본점": "https://www.lottecinema.co.kr/NLCHS/Cinema/Detail?divisionCode=1&detailDivisionCode=101&cinemaID=2004",
  "롯데시네마 센텀시티": "https://www.lottecinema.co.kr/NLCHS/Cinema/Detail?divisionCode=1&detailDivisionCode=101&cinemaID=2006",
  "롯데시네마 부산장림": "https://www.lottecinema.co.kr/NLCHS/Cinema/Detail?divisionCode=1&detailDivisionCode=101&cinemaID=9115"
};

const exclusiveBookingUrls = {
  "CGV": "https://cgv.co.kr/cnm/cgvChart/movieChart?tabParam=143",
  "롯데시네마": "https://www.lottecinema.co.kr/NLCHS/Movie/List?flag=1",
  "메가박스": "https://www.megabox.co.kr/movie/singl"
};

function getExclusiveBookingUrl(brand) {
  return exclusiveBookingUrls[brand] || "#";
}

function getTheaterBookingUrl(brand, theater) {
  if (theaterBookingUrls[theater]) {
    return theaterBookingUrls[theater];
  }
  if (brand === "CGV") {
    const siteName = theater.replace(/^CGV\s*/, "");
    return `https://cgv.co.kr/cnm/movieBook/cinema?siteNm=${encodeURIComponent(siteName)}`;
  }
  if (brand === "롯데시네마") {
    return "https://www.lottecinema.co.kr/NLCHS/Ticketing";
  }
  if (brand === "메가박스") {
    return "https://www.megabox.co.kr/booking";
  }
  return "#";
}

function formatDateLabel(dateStr) {
  const map = {
    "2026-12-16": "12.16 (수)",
    "2026-12-17": "12.17 (목)",
    "2026-12-18": "12.18 (금)",
    "2026-12-19": "12.19 (토)",
    "2026-12-20": "12.20 (일)"
  };
  return map[dateStr] || dateStr;
}

const moviesData = [
  {
    id: 1,
    title: "어벤져스: 둠스데이",
    engTitle: "AVENGERS: DOOMSDAY",
    year: "2026",
    genre: "액션 · 어드벤처 · SF",
    runtime: "2시간 41분",
    rating: "12+",
    poster: "1-1.jpg",
    artClass: "poster-art-3",
    visualTheme: "visual-theme-3",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— 12.16 개봉 · 3사 특별관 포맷 비교 필수작",
    desc: "모든 세계의 파멸을 꾀하는 닥터 둠의 위협 속에 멀티버스의 균열이 걷잡을 수 없이 커진다. 흩어졌던 어벤져스와 새로운 영웅들이 우주의 운명을 걸고 최후의 결전에 나선다.",
    isExclusive: false,
    exclusiveBrand: null,
    formats: ["ScreenX", "4DX", "광음시네마", "Dolby Atmos"],
    schedules: [
      { date: "2026-12-16", brand: "CGV", theater: "CGV 서면", format: "ScreenX", times: ["10:10", "13:15", "16:20", "19:25", "22:30"] },
      { date: "2026-12-16", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["11:00", "17:10", "20:15"] },
      { date: "2026-12-16", brand: "CGV", theater: "CGV 센텀시티", format: "ScreenX", times: ["08:10", "11:15", "14:20", "17:25", "20:30", "23:35"] },
      { date: "2026-12-16", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["09:20", "15:30", "18:35", "24:45"] },
      { date: "2026-12-16", brand: "CGV", theater: "CGV 아시아드", format: "4DX", times: ["10:30", "16:40", "19:45"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 서면", format: "ScreenX", times: ["10:10", "13:15", "16:20", "19:25", "22:30"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["11:00", "17:10", "20:15"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 센텀시티", format: "ScreenX", times: ["09:00", "12:05", "15:10", "18:15", "21:20"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["10:20", "16:30", "19:35"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 아시아드", format: "4DX", times: ["10:30", "16:40", "19:45"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 서면", format: "ScreenX", times: ["09:10", "12:15", "15:20", "18:25", "21:30", "24:35"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["10:00", "16:10", "19:15"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 센텀시티", format: "ScreenX", times: ["07:30", "10:35", "13:40", "16:45", "19:50", "22:55"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["09:00", "15:10", "21:20", "24:25"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 아시아드", format: "4DX", times: ["10:30", "16:40", "19:45"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 서면", format: "ScreenX", times: ["09:10", "12:15", "15:20", "18:25", "21:30", "24:35"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["10:00", "16:10", "19:15"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 센텀시티", format: "ScreenX", times: ["07:30", "10:35", "13:40", "16:45", "19:50", "22:55"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["09:00", "15:10", "18:15", "24:25"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 아시아드", format: "4DX", times: ["10:30", "16:40", "19:45"] },
      { date: "2026-12-20", brand: "CGV", theater: "CGV 서면", format: "ScreenX", times: ["09:10", "12:15", "15:20", "18:25", "21:30", "24:35"] },
      { date: "2026-12-20", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["10:00", "16:10", "19:15"] },
      { date: "2026-12-20", brand: "CGV", theater: "CGV 센텀시티", format: "ScreenX", times: ["07:30", "10:35", "13:40", "16:45", "19:50", "22:55"] },
      { date: "2026-12-20", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["09:00", "15:10", "18:15", "24:25"] },
      { date: "2026-12-16", brand: "롯데시네마", theater: "롯데시네마 광복", format: "광음시네마", times: ["10:40", "16:20", "20:00"] },
      { date: "2026-12-16", brand: "롯데시네마", theater: "롯데시네마 부산본점", format: "광음시네마", times: ["10:35", "13:40", "16:45", "19:50", "22:55"] },
      { date: "2026-12-17", brand: "롯데시네마", theater: "롯데시네마 부산본점", format: "광음시네마", times: ["10:35", "13:40", "16:45", "19:50", "22:55"] },
      { date: "2026-12-18", brand: "롯데시네마", theater: "롯데시네마 부산본점", format: "광음시네마", times: ["10:00", "13:10", "16:15", "19:20", "22:25"] },
      { date: "2026-12-19", brand: "롯데시네마", theater: "롯데시네마 부산본점", format: "광음시네마", times: ["09:45", "12:50", "15:55", "19:00", "22:05"] },
      { date: "2026-12-20", brand: "롯데시네마", theater: "롯데시네마 부산본점", format: "광음시네마", times: ["11:20", "14:25", "17:30", "20:35"] },
      { date: "2026-12-16", brand: "롯데시네마", theater: "롯데시네마 부산장림", format: "Dolby Atmos", times: ["09:30", "12:25", "15:20", "18:15", "21:10"] }
    ]
  },
  {
    id: 2,
    title: "듄: 파트 3",
    engTitle: "DUNE: PART THREE",
    year: "2026",
    genre: "SF · 액션 · 드라마",
    runtime: "2시간 31분",
    rating: "12+",
    poster: "1-2.jpg",
    artClass: "poster-art-1",
    visualTheme: "visual-theme-1",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— 12.16 국내 최초 개봉 · IMAX·초대형관 비교",
    desc: "우주의 황제로 등극한 폴 아트레이데스가 거룩한 성전과 예언의 굴레 속에서 갈등한다. 권력의 음모와 다가오는 파국 앞에서 아라키스와 인류의 운명을 바꿀 마지막 선택이 시작된다.",
    isExclusive: false,
    exclusiveBrand: null,
    formats: ["IMAX", "4DX", "광음LED"],
    schedules: [
      { date: "2026-12-16", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["14:05", "23:20"] },
      { date: "2026-12-16", brand: "CGV", theater: "CGV 서면", format: "IMAX", times: ["09:00", "12:05", "15:10", "18:15", "21:20", "24:25"] },
      { date: "2026-12-16", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["12:25", "21:40"] },
      { date: "2026-12-16", brand: "CGV", theater: "CGV 센텀시티", format: "IMAX", times: ["07:00", "10:05", "13:10", "16:15", "19:20", "22:25", "25:30"] },
      { date: "2026-12-16", brand: "CGV", theater: "CGV 아시아드", format: "4DX", times: ["13:35", "22:50"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["14:05", "23:20"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 서면", format: "IMAX", times: ["09:00", "12:05", "15:10", "18:15", "21:20", "24:25"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["13:25", "22:40"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 센텀시티", format: "IMAX", times: ["08:30", "11:35", "14:40", "17:45", "20:50", "23:55"] },
      { date: "2026-12-17", brand: "CGV", theater: "CGV 아시아드", format: "4DX", times: ["13:35", "22:50"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["13:05", "22:20"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 서면", format: "IMAX", times: ["08:00", "11:05", "14:10", "17:15", "20:20", "23:25"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["12:05", "18:15"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 센텀시티", format: "IMAX", times: ["07:00", "10:05", "13:10", "16:15", "19:20", "22:25", "25:30"] },
      { date: "2026-12-18", brand: "CGV", theater: "CGV 아시아드", format: "4DX", times: ["13:35", "22:50"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["13:05", "22:20"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 서면", format: "IMAX", times: ["08:00", "11:05", "14:10", "17:15", "20:20", "23:25"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["12:05", "21:20"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 센텀시티", format: "IMAX", times: ["07:00", "10:05", "13:10", "16:15", "19:20", "22:25", "25:30"] },
      { date: "2026-12-19", brand: "CGV", theater: "CGV 아시아드", format: "4DX", times: ["13:35", "22:50"] },
      { date: "2026-12-20", brand: "CGV", theater: "CGV 서면", format: "4DX", times: ["13:05", "22:20"] },
      { date: "2026-12-20", brand: "CGV", theater: "CGV 서면", format: "IMAX", times: ["08:00", "11:05", "14:10", "17:15", "20:20", "23:25"] },
      { date: "2026-12-20", brand: "CGV", theater: "CGV 센텀시티", format: "4DX", times: ["12:05", "21:20"] },
      { date: "2026-12-20", brand: "CGV", theater: "CGV 센텀시티", format: "IMAX", times: ["07:00", "10:05", "13:10", "16:15", "19:20", "22:25", "25:30"] },
      { date: "2026-12-16", brand: "롯데시네마", theater: "롯데시네마 센텀시티", format: "광음LED", times: ["15:10"] }
    ]
  },
  {
    id: 3,
    title: "인사이드 르윈",
    engTitle: "INSIDE LLEWYN DAVIS",
    year: "2026",
    genre: "드라마",
    runtime: "1시간 45분",
    rating: "15+",
    poster: "1-3.jpg",
    artClass: "poster-art-4",
    visualTheme: "visual-theme-1",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— CGV 단독 개봉작",
    desc: "",
    isExclusive: true,
    exclusiveBrand: "CGV",
    formats: [],
    schedules: []
  },
  {
    id: 4,
    title: "행잉록에서의 소풍-디렉터스 컷",
    engTitle: "PICNIC AT HANGING ROCK",
    year: "2026",
    genre: "드라마 · 미스터리",
    runtime: "1시간 48분",
    rating: "12+",
    poster: "1-4.jpg",
    artClass: "poster-art-2",
    visualTheme: "visual-theme-2",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— CGV 단독 개봉작",
    desc: "",
    isExclusive: true,
    exclusiveBrand: "CGV",
    formats: [],
    schedules: []
  },
  {
    id: 5,
    title: "노인을 위한 나라는 없다",
    engTitle: "NO COUNTRY FOR OLD MEN",
    year: "2026",
    genre: "스릴러 · 범죄",
    runtime: "2시간 2분",
    rating: "19+",
    poster: "2-1.jpg",
    artClass: "poster-art-3",
    visualTheme: "visual-theme-3",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— 롯데시네마 단독 개봉작 (롯시픽)",
    desc: "",
    isExclusive: true,
    exclusiveBrand: "롯데시네마",
    formats: [],
    schedules: []
  },
  {
    id: 6,
    title: "극장판 마법소녀 마도카 마기카(신편): 반역의 이야기",
    engTitle: "MADOKA MAGICA: REBELLION",
    year: "2026",
    genre: "애니메이션 · 판타지",
    runtime: "1시간 57분",
    rating: "15+",
    poster: "2-2.jpg",
    artClass: "poster-art-5",
    visualTheme: "visual-theme-3",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— 롯데시네마 단독 개봉작",
    desc: "",
    isExclusive: true,
    exclusiveBrand: "롯데시네마",
    formats: [],
    schedules: []
  },
  {
    id: 7,
    title: "룩백",
    engTitle: "LOOK BACK",
    year: "2026",
    genre: "드라마",
    runtime: "1시간 40분",
    rating: "ALL",
    poster: "3-1.jpg",
    artClass: "poster-art-1",
    visualTheme: "visual-theme-1",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— 메가박스 단독 개봉작 (MEGAONLY)",
    desc: "",
    isExclusive: true,
    exclusiveBrand: "메가박스",
    formats: [],
    schedules: []
  },
  {
    id: 8,
    title: "뉘른베르크",
    engTitle: "NUREMBERG",
    year: "2026",
    genre: "스릴러 · 드라마",
    runtime: "2시간 28분",
    rating: "15+",
    poster: "3-2.jpg",
    artClass: "poster-art-3",
    visualTheme: "visual-theme-3",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— 메가박스 단독 개봉작 (MEGAONLY)",
    desc: "",
    isExclusive: true,
    exclusiveBrand: "메가박스",
    formats: [],
    schedules: []
  },
  {
    id: 9,
    title: "영화 뱅드림! 아베 무지카 프리마 오로라",
    engTitle: "BANG DREAM! AVE MUJICA PRIMA AURORA",
    year: "2026",
    genre: "애니메이션 · 음악",
    runtime: "1시간 21분",
    rating: "12+",
    poster: "3-3.jpg",
    artClass: "poster-art-6",
    visualTheme: "visual-theme-2",
    eyebrow: "어디서 볼까 PICK",
    eyebrowSub: "— 메가박스 단독 개봉작 (MEGAONLY)",
    desc: "",
    isExclusive: true,
    exclusiveBrand: "메가박스",
    formats: [],
    schedules: []
  }
];

const cinemaSlidesData = [
  {
    key: "cgv",
    name: "CGV",
    eyebrow: "영화는 역시 CGV",
    title: "CGV로 바로가기",
    desc: "ScreenX·4DX·IMAX 예매와 전체 상영 일정을 CGV 공식 홈에서 바로 확인하세요.",
    url: "https://www.cgv.co.kr",
    image: "l1.png",
    alt: "CGV 공식 로고",
    logoStyle: "logo-style-cgv",
    theme: "theme-cgv"
  },
  {
    key: "lotte",
    name: "롯데시네마",
    eyebrow: "컬처스퀘어 롯데시네마",
    title: "롯데시네마로 바로가기",
    desc: "광음시네마·Dolby Atmos 상영 정보와 단독 개봉작을 롯데시네마 공식 홈에서 만나보세요.",
    url: "https://www.lottecinema.co.kr",
    image: "l2.png",
    alt: "롯데시네마 공식 로고",
    logoStyle: "logo-style-lotte",
    theme: "theme-lotte"
  },
  {
    key: "mega",
    name: "메가박스",
    eyebrow: "MEET PLAY SHARE 메가박스",
    title: "메가박스로 바로가기",
    desc: "Dolby Atmos 특별관과 MEGAONLY 단독 개봉작 일정을 메가박스 공식 홈에서 바로 확인하세요.",
    url: "https://www.megabox.co.kr",
    image: "l3.png",
    alt: "메가박스 공식 로고",
    logoStyle: "logo-style-mega",
    theme: "theme-mega"
  }
];

function getBrandClassSuffix(brand) {
  if (brand === "CGV") return "cgv";
  if (brand === "롯데시네마") return "lotte";
  if (brand === "메가박스") return "mega";
  return "";
}

function getRatingAriaLabel(rating) {
  if (rating === "ALL") return "전체 관람가";
  if (rating === "19+") return "청소년 관람불가";
  return `${rating.replace("+", "")}세 이상 관람가`;
}

function initApp() {
  const heroMovies = moviesData.filter(movie => !movie.isExclusive);

  let heroIndex = 0;
  let promoIndex = 0;
  let promoTimer = null;
  let isPromoPausedByUser = false;
  let toastTimer = null;
  let isExclusiveFilter = false;
  let selectedFormats = [];
  let searchQuery = "";
  let currentModalMovie = null;
  let modalDateFilter = "2026-12-16";
  let modalBrandFilter = "ALL";
  let modalFormatFilter = "ALL";
  let lastFocusedElement = null;

  const heroEyebrow = document.getElementById("heroEyebrow");
  const heroTitle = document.getElementById("heroTitle");
  const heroEng = document.getElementById("heroEng");
  const heroMeta = document.getElementById("heroMeta");
  const heroRating = document.getElementById("heroRating");
  const heroBadges = document.getElementById("heroBadges");
  const heroDesc = document.getElementById("heroDesc");
  const heroCompareBtn = document.getElementById("heroCompareBtn");
  const heroVisualBox = document.getElementById("heroVisualBox");
  const heroVisualImg = document.getElementById("heroVisualImg");
  const heroVisualSub = document.getElementById("heroVisualSub");
  const heroVisualTitle = document.getElementById("heroVisualTitle");
  const heroCurrentNum = document.getElementById("heroCurrentNum");
  const heroSegments = document.querySelectorAll("#heroSegments .segment");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");

  const filterPills = document.querySelectorAll(".pill");
  const resetFilterBtn = document.getElementById("resetFilterBtn");
  const movieGrid = document.getElementById("movieGrid");
  const resultCount = document.getElementById("resultCount");
  const listSectionTitle = document.getElementById("listSectionTitle");
  const searchInput = document.getElementById("searchInput");
  const navLinks = document.querySelectorAll(".nav-link");

  const promoBanner = document.getElementById("promoBanner");
  const promoSlideLink = document.getElementById("promoSlideLink");
  const promoEyebrow = document.getElementById("promoEyebrow");
  const promoTitle = document.getElementById("promoTitle");
  const promoDesc = document.getElementById("promoDesc");
  const promoLogoWrap = document.getElementById("promoLogoWrap");
  const promoVisualImg = document.getElementById("promoVisualImg");
  const promoSegBtns = document.querySelectorAll(".promo-seg-btn");
  const promoPrevBtn = document.getElementById("promoPrevBtn");
  const promoNextBtn = document.getElementById("promoNextBtn");
  const promoPauseBtn = document.getElementById("promoPauseBtn");
  const promoPauseIcon = document.getElementById("promoPauseIcon");
  const promoPauseLabel = document.getElementById("promoPauseLabel");

  const compareModal = document.getElementById("compareModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalBadges = document.getElementById("modalBadges");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalDesc = document.getElementById("modalDesc");
  const modalExclusiveBox = document.getElementById("modalExclusiveBox");
  const exclusiveBrandPill = document.getElementById("exclusiveBrandPill");
  const exclusiveBoxTitle = document.getElementById("exclusiveBoxTitle");
  const exclusiveBoxSub = document.getElementById("exclusiveBoxSub");
  const exclusiveBookingLink = document.getElementById("exclusiveBookingLink");
  const modalDateTabs = document.getElementById("modalDateTabs");
  const modalBrandTabs = document.getElementById("modalBrandTabs");
  const modalFormatSubtabs = document.getElementById("modalFormatSubtabs");
  const modalDateTabBtns = document.querySelectorAll(".date-tab-btn");
  const modalBrandTabBtns = document.querySelectorAll(".tab-btn");
  const modalScheduleList = document.getElementById("modalScheduleList");

  const copyToast = document.getElementById("copyToast");
  const copyToastText = document.getElementById("copyToastText");

  function syncNavLinksState() {
    const activeNavKey = isExclusiveFilter && selectedFormats.length === 0 ? "exclusive" : "all";
    navLinks.forEach(link => {
      const isMatch = link.dataset.nav === activeNavKey;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function copySessionInfoAndNotify(copyText, displayMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(copyText).catch(() => {});
    }
    if (!copyToast || !copyToastText) return;
    copyToastText.textContent = displayMessage;
    copyToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.hidden = true;
    }, 2800);
  }

  function renderHero() {
    const movie = heroMovies[heroIndex];
    if (!movie) return;

    if (heroEyebrow) heroEyebrow.innerHTML = `${movie.eyebrow} <span>${movie.eyebrowSub}</span>`;
    if (heroTitle) heroTitle.textContent = movie.title;
    if (heroEng) heroEng.textContent = movie.engTitle;
    if (heroMeta) heroMeta.textContent = `${movie.year} · ${movie.genre} · ${movie.runtime}`;
    if (heroRating) {
      heroRating.textContent = movie.rating;
      heroRating.setAttribute("aria-label", getRatingAriaLabel(movie.rating));
    }
    if (heroDesc) heroDesc.textContent = movie.desc;

    if (heroBadges) {
      heroBadges.innerHTML = movie.formats
        .map(fmt => `<span class="hero-badge">${fmt}</span>`)
        .join("");
    }

    if (heroVisualBox) heroVisualBox.className = "hero-visual-box";
    if (heroVisualImg) {
      heroVisualImg.style.display = "";
      heroVisualImg.src = movie.poster;
    }
    if (heroVisualSub) heroVisualSub.textContent = movie.formats.join(" · ");
    if (heroVisualTitle) heroVisualTitle.textContent = movie.engTitle;

    if (heroCurrentNum) heroCurrentNum.textContent = `0${heroIndex + 1}`;
    heroSegments.forEach((seg, idx) => {
      seg.classList.toggle("active", idx === heroIndex);
    });
  }

  function renderPromoSlide() {
    const slide = cinemaSlidesData[promoIndex];
    if (!slide) return;

    if (promoBanner) {
      promoBanner.className = `promo-banner ${slide.theme}`;
    }
    if (promoSlideLink) {
      promoSlideLink.href = slide.url;
      promoSlideLink.setAttribute("aria-label", `${slide.name} 공식 홈페이지 새 창으로 이동`);
    }
    if (promoEyebrow) promoEyebrow.textContent = slide.eyebrow;
    if (promoTitle) promoTitle.textContent = slide.title;
    if (promoDesc) promoDesc.textContent = slide.desc;
    if (promoLogoWrap) {
      promoLogoWrap.className = `promo-logo-wrap ${slide.logoStyle}`;
    }
    if (promoVisualImg) {
      promoVisualImg.style.display = "block";
      promoVisualImg.src = slide.image;
      promoVisualImg.alt = slide.alt;
    }

    promoSegBtns.forEach((btn, idx) => {
      const isMatch = idx === promoIndex;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function startPromoAutoSlide() {
    if (isPromoPausedByUser) return;
    if (promoBanner && promoBanner.contains(document.activeElement)) return;
    stopPromoAutoSlide();
    promoTimer = setInterval(() => {
      promoIndex = (promoIndex + 1) % cinemaSlidesData.length;
      renderPromoSlide();
    }, 5000);
  }

  function stopPromoAutoSlide() {
    if (promoTimer) {
      clearInterval(promoTimer);
      promoTimer = null;
    }
  }

  function updateFilterPillsUI() {
    const isAllActive = !isExclusiveFilter && selectedFormats.length === 0;

    filterPills.forEach(pill => {
      const type = pill.dataset.type;
      const value = pill.dataset.value;
      let active = false;

      if (type === "ALL") {
        active = isAllActive;
      } else if (type === "EXCLUSIVE") {
        active = isExclusiveFilter;
      } else if (type === "FORMAT") {
        active = selectedFormats.includes(value);
      }

      pill.classList.toggle("active", active);
      pill.setAttribute("aria-pressed", String(active));
    });
  }

  function renderMovies() {
    if (!movieGrid) return;

    const filtered = moviesData.filter(movie => {
      if (isExclusiveFilter && !movie.isExclusive) {
        return false;
      }

      if (selectedFormats.length > 0) {
        const matchFormat = selectedFormats.some(fmt => movie.formats.includes(fmt));
        if (!matchFormat) return false;
      }

      if (searchQuery.trim() !== "") {
        const q = searchQuery.trim().toLowerCase();
        const matchTitle = movie.title.toLowerCase().includes(q) || movie.engTitle.toLowerCase().includes(q);
        const matchExclusive = movie.isExclusive && movie.exclusiveBrand && movie.exclusiveBrand.toLowerCase().includes(q);
        const matchFormat = movie.formats.some(f => f.toLowerCase().includes(q));
        const matchTheater = movie.schedules.some(s => s.theater.toLowerCase().includes(q) || s.brand.toLowerCase().includes(q));
        if (!matchTitle && !matchExclusive && !matchFormat && !matchTheater) return false;
      }

      return true;
    });

    if (resultCount) resultCount.textContent = `총 ${filtered.length}편 검색됨`;
    movieGrid.innerHTML = "";

    if (filtered.length === 0) {
      movieGrid.innerHTML = `<li class="empty-state">선택한 조건에 일치하는 상영작이 없습니다. 우측 '필터 초기화' 버튼을 눌러 조건을 변경해 보세요.</li>`;
      return;
    }

    filtered.forEach(movie => {
      const availableBrands = movie.isExclusive
        ? [movie.exclusiveBrand]
        : [...new Set(movie.schedules.map(s => s.brand))];

      const tagsHtml = [];
      if (movie.isExclusive) {
        const suffix = getBrandClassSuffix(movie.exclusiveBrand);
        tagsHtml.push(`<span class="poster-tag exclusive exclusive-${suffix}">${movie.exclusiveBrand} 단독</span>`);
      } else {
        movie.formats.forEach(fmt => {
          if (fmt !== "2D 일반") {
            tagsHtml.push(`<span class="poster-tag">${fmt}</span>`);
          }
        });
      }

      const card = document.createElement("li");
      card.className = "movie-card";

      card.innerHTML = `
        <div class="poster-box ${movie.artClass}" tabindex="0" role="button" aria-label="${movie.title} 상영시간표 상세 보기">
          <img src="${movie.poster}" alt="${movie.title} 공식 포스터" class="poster-img" onerror="this.style.display='none'">
          <div class="poster-top">
            <div class="poster-tags">${tagsHtml.join("")}</div>
          </div>
          <div class="poster-eng-title" aria-hidden="true">${movie.engTitle}</div>
        </div>
        <div class="card-info">
          <h3 class="card-title">${movie.title}</h3>
          <p class="card-meta">${movie.genre} · ${movie.runtime}</p>
          <ul class="card-brands" aria-label="상영 영화관">
            ${availableBrands.map(b => {
              const suffix = getBrandClassSuffix(b);
              const chipClass = suffix ? ` chip-${suffix}` : "";
              return `<li class="brand-chip${chipClass}">${b}</li>`;
            }).join("")}
          </ul>
        </div>
      `;

      const posterTrigger = card.querySelector(".poster-box");
      card.addEventListener("click", () => openCompareModal(movie));
      posterTrigger.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCompareModal(movie);
        }
      });

      movieGrid.appendChild(card);
    });
  }

  function renderModalFormatSubtabs() {
    if (!modalFormatSubtabs || !currentModalMovie || currentModalMovie.isExclusive) return;

    if (modalBrandFilter === "ALL") {
      modalFormatSubtabs.hidden = true;
      modalFormatSubtabs.innerHTML = "";
      return;
    }

    const brandFormats = [
      ...new Set(
        currentModalMovie.schedules
          .filter(s => s.brand === modalBrandFilter)
          .map(s => s.format)
      )
    ];

    modalFormatSubtabs.hidden = false;

    if (brandFormats.length === 0) {
      modalFormatSubtabs.innerHTML = `
        <span class="subtab-label">${modalBrandFilter} 특별관</span>
        <span class="format-subtab-empty">등록된 특별관 상영 일정이 없습니다.</span>
      `;
      return;
    }

    const formatBtnsHtml = brandFormats
      .map(fmt => {
        const isSelected = modalFormatFilter === fmt;
        return `<button type="button" class="format-subtab-btn${isSelected ? " active" : ""}" data-format="${fmt}" aria-pressed="${isSelected}">${fmt}</button>`;
      })
      .join("");

    modalFormatSubtabs.innerHTML = `
      <span class="subtab-label">${modalBrandFilter} 특별관</span>
      <button type="button" class="format-subtab-btn${modalFormatFilter === "ALL" ? " active" : ""}" data-format="ALL" aria-pressed="${modalFormatFilter === "ALL"}">전체</button>
      ${formatBtnsHtml}
    `;

    modalFormatSubtabs.querySelectorAll(".format-subtab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        modalFormatFilter = btn.dataset.format;
        renderModalFormatSubtabs();
        renderModalSchedules();
      });
    });
  }

  function openCompareModal(movie) {
    if (!compareModal) return;

    lastFocusedElement = document.activeElement;
    currentModalMovie = movie;

    if (modalTitle) modalTitle.textContent = movie.title;

    if (movie.isExclusive) {
      const suffix = getBrandClassSuffix(movie.exclusiveBrand);
      const exclusiveUrl = getExclusiveBookingUrl(movie.exclusiveBrand);

      if (modalBadges) {
        modalBadges.innerHTML = `<span class="poster-tag exclusive exclusive-${suffix}">${movie.exclusiveBrand} 단독개봉</span>`;
      }
      if (modalMeta) {
        modalMeta.hidden = false;
        modalMeta.textContent = `${movie.engTitle} · ${movie.genre} · ${movie.runtime} · ${movie.rating}`;
      }
      if (modalDesc) modalDesc.hidden = true;
      if (modalDateTabs) modalDateTabs.hidden = true;
      if (modalBrandTabs) modalBrandTabs.hidden = true;
      if (modalFormatSubtabs) modalFormatSubtabs.hidden = true;
      if (modalScheduleList) modalScheduleList.hidden = true;

      if (exclusiveBrandPill) {
        exclusiveBrandPill.textContent = `${movie.exclusiveBrand} 단독 개봉작`;
      }
      if (exclusiveBoxTitle) {
        exclusiveBoxTitle.textContent = `${movie.exclusiveBrand} 단독 상영관에서 바로 예매하세요`;
      }
      if (exclusiveBoxSub) {
        exclusiveBoxSub.textContent = `${movie.exclusiveBrand} 공식 단독 개봉 페이지로 이동해 상영 극장과 시간표를 확인할 수 있습니다.`;
      }
      if (exclusiveBookingLink) {
        exclusiveBookingLink.href = exclusiveUrl;
        exclusiveBookingLink.className = `btn-crimson exclusive-link-btn${suffix === "mega" ? " brand-btn-mega" : ""}`;
        exclusiveBookingLink.innerHTML = `${movie.exclusiveBrand} 단독 예매 페이지로 이동 <span aria-hidden="true">&#8599;</span>`;
      }
      if (modalExclusiveBox) modalExclusiveBox.hidden = false;

      compareModal.hidden = false;
      if (closeModalBtn) closeModalBtn.focus();
      return;
    }

    if (modalExclusiveBox) modalExclusiveBox.hidden = true;
    if (modalMeta) modalMeta.hidden = false;
    if (modalDesc) modalDesc.hidden = false;
    if (modalDateTabs) modalDateTabs.hidden = false;
    if (modalBrandTabs) modalBrandTabs.hidden = false;
    if (modalScheduleList) modalScheduleList.hidden = false;

    modalDateFilter = "2026-12-16";
    modalBrandFilter = "ALL";
    modalFormatFilter = "ALL";

    modalDateTabBtns.forEach(btn => {
      const isFirstDate = btn.dataset.date === "2026-12-16";
      btn.classList.toggle("active", isFirstDate);
      btn.setAttribute("aria-pressed", String(isFirstDate));
    });

    modalBrandTabBtns.forEach(btn => {
      const isAll = btn.dataset.brand === "ALL";
      btn.classList.toggle("active", isAll);
      btn.setAttribute("aria-pressed", String(isAll));
    });

    const badges = movie.formats.map(fmt => `<span class="format-badge">${fmt}</span>`);

    if (modalBadges) modalBadges.innerHTML = badges.join("");
    if (modalMeta) modalMeta.textContent = `${movie.engTitle} · ${movie.genre} · ${movie.runtime} · ${movie.rating}`;
    if (modalDesc) modalDesc.textContent = movie.desc;

    renderModalFormatSubtabs();
    renderModalSchedules();
    compareModal.hidden = false;
    if (closeModalBtn) closeModalBtn.focus();
  }

  function closeCompareModal() {
    if (!compareModal) return;
    compareModal.hidden = true;
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  function renderModalSchedules() {
    if (!currentModalMovie || !modalScheduleList) return;

    const schedules = currentModalMovie.schedules.filter(s => {
      const matchDate = !s.date || s.date === modalDateFilter;
      const matchBrand = modalBrandFilter === "ALL" || s.brand === modalBrandFilter;
      const matchFormat = modalFormatFilter === "ALL" || s.format === modalFormatFilter;
      return matchDate && matchBrand && matchFormat;
    });

    if (schedules.length === 0) {
      modalScheduleList.innerHTML = `<li class="empty-state">선택한 조건에 해당하는 상영 일정이 없습니다. 다른 날짜, 브랜드 또는 특별관 카테고리를 선택해 주세요.</li>`;
      return;
    }

    modalScheduleList.innerHTML = schedules
      .map(item => {
        const bookingUrl = getTheaterBookingUrl(item.brand, item.theater);
        const dateStr = item.date || modalDateFilter;
        const timesHtml = item.times
          .map(
            time =>
              `<li class="time-box"><a href="${bookingUrl}" target="_blank" rel="noopener noreferrer" class="time-box-link" data-theater="${item.theater}" data-format="${item.format}" data-date="${dateStr}" data-time="${time}" aria-label="${item.theater} ${item.format} ${time} 예매 페이지 새 창으로 이동"><strong>${time}</strong></a></li>`
          )
          .join("");

        return `
          <li class="theater-schedule-card">
            <div class="theater-header">
              <div class="theater-title-group">
                <span class="brand-badge brand-${item.brand}">${item.brand}</span>
                <h3 class="theater-name-heading">
                  <a href="${bookingUrl}" target="_blank" rel="noopener noreferrer" class="theater-name-link" data-theater="${item.theater}" data-format="${item.format}" data-date="${dateStr}" aria-label="${item.theater} 예매 페이지 새 창으로 이동">
                    <span>${item.theater}</span>
                    <span class="theater-ext-icon" aria-hidden="true">&#8599;</span>
                  </a>
                </h3>
                <span class="format-badge">${item.format}</span>
              </div>
            </div>
            <ul class="time-grid" aria-label="${item.theater} 상영 시간 목록">${timesHtml}</ul>
          </li>
        `;
      })
      .join("");

    modalScheduleList.querySelectorAll(".time-box-link").forEach(link => {
      link.addEventListener("click", () => {
        const dateLabel = formatDateLabel(link.dataset.date);
        const copyText = `[${currentModalMovie.title}] ${link.dataset.theater} (${link.dataset.format}) · ${dateLabel} ${link.dataset.time}`;
        const toastMsg = `'${link.dataset.theater} · ${link.dataset.time}' 정보가 복사되었습니다. 예매창에서 지점과 시간을 선택해 주세요.`;
        copySessionInfoAndNotify(copyText, toastMsg);
      });
    });

    modalScheduleList.querySelectorAll(".theater-name-link").forEach(link => {
      link.addEventListener("click", () => {
        const dateLabel = formatDateLabel(link.dataset.date);
        const copyText = `[${currentModalMovie.title}] ${link.dataset.theater} (${link.dataset.format}) · ${dateLabel}`;
        const toastMsg = `'${link.dataset.theater} (${link.dataset.format})' 정보가 복사되었습니다. 예매창에서 극장을 선택해 주세요.`;
        copySessionInfoAndNotify(copyText, toastMsg);
      });
    });
  }

  function resetAllFilters() {
    isExclusiveFilter = false;
    selectedFormats = [];
    searchQuery = "";
    if (searchInput) searchInput.value = "";
    if (listSectionTitle) listSectionTitle.textContent = "지금 많이 찾는 영화";
    updateFilterPillsUI();
    syncNavLinksState();
    renderMovies();
  }

  if (heroPrevBtn) {
    heroPrevBtn.addEventListener("click", () => {
      heroIndex = (heroIndex - 1 + heroMovies.length) % heroMovies.length;
      renderHero();
    });
  }

  if (heroNextBtn) {
    heroNextBtn.addEventListener("click", () => {
      heroIndex = (heroIndex + 1) % heroMovies.length;
      renderHero();
    });
  }

  if (heroCompareBtn) {
    heroCompareBtn.addEventListener("click", () => {
      openCompareModal(heroMovies[heroIndex]);
    });
  }

  if (promoPrevBtn) {
    promoPrevBtn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      promoIndex = (promoIndex - 1 + cinemaSlidesData.length) % cinemaSlidesData.length;
      renderPromoSlide();
      startPromoAutoSlide();
    });
  }

  if (promoNextBtn) {
    promoNextBtn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      promoIndex = (promoIndex + 1) % cinemaSlidesData.length;
      renderPromoSlide();
      startPromoAutoSlide();
    });
  }

  if (promoPauseBtn) {
    promoPauseBtn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      isPromoPausedByUser = !isPromoPausedByUser;
      promoPauseBtn.setAttribute("aria-pressed", String(isPromoPausedByUser));
      if (isPromoPausedByUser) {
        stopPromoAutoSlide();
        promoPauseBtn.setAttribute("aria-label", "배너 자동 전환 재생");
        if (promoPauseIcon) promoPauseIcon.textContent = "▶";
        if (promoPauseLabel) promoPauseLabel.textContent = "재생";
      } else {
        promoPauseBtn.setAttribute("aria-label", "배너 자동 전환 일시정지");
        if (promoPauseIcon) promoPauseIcon.textContent = "❚❚";
        if (promoPauseLabel) promoPauseLabel.textContent = "일시정지";
        startPromoAutoSlide();
      }
    });
  }

  promoSegBtns.forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      promoIndex = Number(btn.dataset.slide);
      renderPromoSlide();
      startPromoAutoSlide();
    });
  });

  if (promoBanner) {
    promoBanner.addEventListener("mouseenter", stopPromoAutoSlide);
    promoBanner.addEventListener("mouseleave", startPromoAutoSlide);
    promoBanner.addEventListener("focusin", stopPromoAutoSlide);
    promoBanner.addEventListener("focusout", startPromoAutoSlide);
  }

  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      const type = pill.dataset.type;
      const value = pill.dataset.value;

      if (type === "ALL") {
        isExclusiveFilter = false;
        selectedFormats = [];
      } else if (type === "EXCLUSIVE") {
        isExclusiveFilter = !isExclusiveFilter;
      } else if (type === "FORMAT") {
        if (selectedFormats.includes(value)) {
          selectedFormats = selectedFormats.filter(fmt => fmt !== value);
        } else {
          selectedFormats.push(value);
        }
      }

      if (listSectionTitle) {
        listSectionTitle.textContent = isExclusiveFilter && selectedFormats.length === 0 ? "3사 단독 개봉작" : "지금 많이 찾는 영화";
      }
      updateFilterPillsUI();
      syncNavLinksState();
      renderMovies();
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", resetAllFilters);
  }

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      searchQuery = e.target.value;
      renderMovies();
    });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const navType = link.dataset.nav;
      if (navType === "all") {
        resetAllFilters();
      } else if (navType === "exclusive") {
        isExclusiveFilter = true;
        selectedFormats = [];
        if (listSectionTitle) listSectionTitle.textContent = "3사 단독 개봉작";
        updateFilterPillsUI();
        syncNavLinksState();
        renderMovies();
      }
    });
  });

  modalDateTabBtns.forEach(tab => {
    tab.addEventListener("click", () => {
      modalDateFilter = tab.dataset.date;
      modalDateTabBtns.forEach(t => {
        const isMatch = t === tab;
        t.classList.toggle("active", isMatch);
        t.setAttribute("aria-pressed", String(isMatch));
      });
      renderModalSchedules();
    });
  });

  modalBrandTabBtns.forEach(tab => {
    tab.addEventListener("click", () => {
      modalBrandFilter = tab.dataset.brand;
      modalFormatFilter = "ALL";
      modalBrandTabBtns.forEach(t => {
        const isMatch = t === tab;
        t.classList.toggle("active", isMatch);
        t.setAttribute("aria-pressed", String(isMatch));
      });
      renderModalFormatSubtabs();
      renderModalSchedules();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeCompareModal);
  }

  if (compareModal) {
    compareModal.addEventListener("click", e => {
      if (e.target === compareModal) {
        closeCompareModal();
      }
    });
  }

  document.addEventListener("keydown", e => {
    if (!compareModal || compareModal.hidden) return;

    if (e.key === "Escape") {
      closeCompareModal();
      return;
    }

    if (e.key === "Tab") {
      const focusable = Array.from(
        compareModal.querySelectorAll("button, a[href], input, [tabindex='0']")
      ).filter(el => el.offsetParent !== null && !el.disabled);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  renderHero();
  renderPromoSlide();
  startPromoAutoSlide();
  renderMovies();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
