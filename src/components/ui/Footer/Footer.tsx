import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Footer.module.css";

export interface FooterLink {
  /** Link text. */
  label: string;
  /** Optional URL — if provided, renders as `<a href>`. Otherwise renders as a button. */
  href?: string;
  /** Optional click handler (used when there is no href). */
  onClick?: () => void;
}

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /**
   * Top row of footer links (Nexon policy links).
   * @default 7 default policy links
   */
  primaryLinks?: FooterLink[];
  /**
   * Second row of footer links (company links).
   * @default 7 default company links
   */
  secondaryLinks?: FooterLink[];
  /**
   * Company information caption (C1Caption typography).
   * @default Nexon Korea company info
   */
  companyInfo?: ReactNode;
  /**
   * Copyright caption (C2Caption typography).
   * @default "© NEXON Korea Corporation All Rights Reserved."
   */
  copyright?: string;
}

const DEFAULT_PRIMARY_LINKS: FooterLink[] = [
  { label: "이용약관" },
  { label: "개인정보처리방침" },
  { label: "청소년보호정책" },
  { label: "게임IP사용가이드" },
  { label: "게임시간선택제" },
  { label: "고객센터" },
  { label: "전체서비스" },
];

const DEFAULT_SECONDARY_LINKS: FooterLink[] = [
  { label: "회사소개" },
  { label: "채용안내" },
  { label: "윤리경영" },
  { label: "넥슨브랜드가이드" },
  { label: "광고문의" },
  { label: "넥슨PC방" },
  { label: "넥슨에센셜" },
];

const DEFAULT_COMPANY_INFO: ReactNode = (
  <>
    <p>
      ㈜넥슨코리아 대표이사 강대현·김정욱 경기도 성남시 분당구 판교로 256번길 7
      전화 : 1588-7701 팩스 : 0502-258-8322
    </p>
    <p>
      E-mail : contact-us@nexon.co.kr 사업자등록번호 : 220-87-17483호 통신판매업
      신고번호 : 제2013-경기성남-1659호 사업자정보확인
    </p>
  </>
);

const DEFAULT_COPYRIGHT = "© NEXON Korea Corporation All Rights Reserved.";

function FooterLinkItem({ link }: { link: FooterLink }) {
  if (link.href) {
    return (
      <a className={styles.link} href={link.href} onClick={link.onClick}>
        {link.label}
      </a>
    );
  }
  return (
    <button type="button" className={styles.link} onClick={link.onClick}>
      {link.label}
    </button>
  );
}

function LinkRow({ links }: { links: FooterLink[] }) {
  return (
    <div className={styles.list}>
      {links.map((link, index) => (
        <span key={`${link.label}-${index}`} className={styles.linkWrap}>
          <FooterLinkItem link={link} />
          {index < links.length - 1 && (
            <span className={styles.divider} aria-hidden="true" />
          )}
        </span>
      ))}
    </div>
  );
}

export function Footer({
  primaryLinks = DEFAULT_PRIMARY_LINKS,
  secondaryLinks = DEFAULT_SECONDARY_LINKS,
  companyInfo = DEFAULT_COMPANY_INFO,
  copyright = DEFAULT_COPYRIGHT,
  className,
  ...rest
}: FooterProps) {
  const classes = [styles.footer, className].filter(Boolean).join(" ");

  return (
    <footer aria-label="사이트 정보" className={classes} {...rest}>
      <LinkRow links={primaryLinks} />
      <LinkRow links={secondaryLinks} />
      <div className={styles.companyInfo}>{companyInfo}</div>
      <div className={styles.copyright}>{copyright}</div>
    </footer>
  );
}
