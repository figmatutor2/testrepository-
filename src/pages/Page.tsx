import { useState } from "react";
import { Button } from "../components/ui/Button";
import { Footer } from "../components/ui/Footer";
import {
  FilterGroup,
  type FilterGroupOption,
} from "../components/ui/Filter/FilterGroup";
import { GameCard } from "../components/ui/GameCard";
import { GnbBar } from "../components/ui/GnbBar";
import { Icon } from "../components/ui/Icon";
import { Pagenation } from "../components/ui/Pagenation";
import { RecommendCard } from "../components/ui/RecommendCard";
import { SearchBar } from "../components/ui/SearchBar";
import styles from "./Page.module.css";

const BANNER_SLIDES = [
  {
    gameName: "넥슨",
    eventName: "마비노기 모바일 2차 카카오톡 이모티콘 출시",
  },
  {
    gameName: "바람의나라",
    eventName: "★바람의나라 30주년 운동회 개막★",
  },
  {
    gameName: "메이플 키우기",
    eventName: "반주년 기념 버닝 이벤트",
  },
  {
    gameName: "넥슨",
    eventName: "넥슨 보안 캠페인",
  },
  {
    gameName: "카트라이더 러쉬플러스",
    eventName: "카러플 6주년 GOLD RUSH",
  },
];

const RECOMMEND_GAMES = Array.from({ length: 5 }, (_, i) => ({
  id: `rec-${i + 1}`,
  imageSrc: "/images/showcase/recommend-thumb.png",
  imageAlt: "Recommended game thumbnail",
  title: "Game name",
}));

const ALL_GAMES = Array.from({ length: 8 }, (_, i) => ({
  id: `game-${i + 1}`,
  imageSrc: "/images/showcase/game-thumb.png",
  imageAlt: "Game thumbnail",
  title: "game name",
  category: "game category",
}));

const FILTER_OPTIONS: FilterGroupOption[] = [
  { value: "all", label: "#전체" },
  { value: "early", label: "#얼리스테이지" },
  { value: "windows", label: "#Windows" },
  { value: "macos", label: "#macOS" },
  { value: "steam", label: "#STEAM" },
  { value: "epic", label: "#EPIC" },
  { value: "android", label: "#ANDROID" },
  { value: "ios", label: "#iOS" },
  { value: "playstation", label: "#PlayStation" },
  { value: "xbox", label: "#XBOX" },
  { value: "switch", label: "#SWITCH" },
  { value: "switch2", label: "#SWITCH2" },
  { value: "rpg", label: "#RPG" },
  { value: "action-rpg", label: "#액션 RPG" },
  { value: "casual", label: "#캐주얼" },
  { value: "fps", label: "#FPS" },
  { value: "moba", label: "#AOS/MOBA" },
  { value: "event", label: "#이벤트" },
];

export function Page() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [filterValue, setFilterValue] = useState<string>("all");

  return (
    <div className={styles.page}>
      {/* GNB */}
      <div className={styles.gnb}>
        <GnbBar className={styles.gnbInner} />
      </div>

      {/* Banner */}
      <section className={styles.banner} aria-label="이벤트 배너">
        <img
          className={styles.bannerImage}
          src="/images/showcase/banner.png"
          alt=""
          aria-hidden="true"
        />
        <div className={styles.bannerPagenation} role="tablist">
          {BANNER_SLIDES.map((slide, index) => (
            <Pagenation
              key={`${slide.gameName}-${index}`}
              gameName={slide.gameName}
              eventName={slide.eventName}
              state={activeSlide === index ? "active" : "default"}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Container */}
      <div className={styles.container}>
        {/* Section 1: Recommend Games + Login */}
        <section className={styles.section1} aria-label="추천 게임 및 로그인">
          <div className={styles.recommendBlock}>
            <h2 className={styles.recommendTitle}>추천게임</h2>
            <p className={styles.recommendTag}>#최근에 많이 검색된</p>
            <div className={styles.recommendList}>
              {RECOMMEND_GAMES.map((game) => (
                <RecommendCard
                  key={game.id}
                  imageSrc={game.imageSrc}
                  imageAlt={game.imageAlt}
                  title={game.title}
                  badgeVariant="pick"
                />
              ))}
            </div>
          </div>

          <div className={styles.loginBox}>
            <div className={styles.loginButtonGroup}>
              <Button
                variant="primary"
                size="lg"
                className={styles.primaryLogin}
              >
                NEXON ID 로그인
              </Button>
              <div className={styles.secondaryLoginRow}>
                <Button variant="secondary" size="md">
                  일회용 로그인
                </Button>
                <Button variant="secondary" size="md">
                  QR 로그인
                </Button>
              </div>
            </div>
            <div className={styles.linkGroup}>
              <div className={styles.linkGroupLeft}>
                <button type="button" className={styles.linkText}>
                  넥슨 ID 찾기
                </button>
                <button type="button" className={styles.linkText}>
                  비밀번호 찾기
                </button>
              </div>
              <button type="button" className={styles.linkText}>
                회원가입
              </button>
            </div>
          </div>
        </section>

        {/* Section 2: All Games */}
        <section className={styles.gamesSection} aria-label="전체 게임">
          <div className={styles.gamesHeader}>
            <div className={styles.gamesTitleRow}>
              <h2 className={styles.gamesTitle}>전체 게임</h2>
              <button type="button" className={styles.communityLink}>
                <span className={styles.communityText}>
                  모바일게임 커뮤니티 모아보기
                </span>
                <Icon name="newpage" size={24} aria-hidden />
              </button>
            </div>
            <div className={styles.searchBar}>
              <SearchBar />
            </div>
          </div>

          <div className={styles.filterBox}>
            <FilterGroup
              ariaLabel="게임 필터"
              options={FILTER_OPTIONS}
              value={filterValue}
              onChange={setFilterValue}
            />
          </div>

          <div className={styles.cardList}>
            {ALL_GAMES.map((game) => (
              <GameCard
                key={game.id}
                imageSrc={game.imageSrc}
                imageAlt={game.imageAlt}
                title={game.title}
                category={game.category}
                orientation="horizontal"
              />
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <Footer className={styles.footerInner} />
      </div>
    </div>
  );
}
