# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.
>
> Source Figma: `09QyMt8cv1wVP1lkVb1nSd` / node `3:1036` (테스트파일)

## 네이밍 규칙

- Figma `/` → CSS `-` 변환 (literal)
- 공백 → `-`
- `%` 제거 (예: `White 100%` → `white-100`)
- 모두 lowercase
- 결과적으로 일부 토큰은 prefix가 중복됨 (예: `Spacing/spacing-xs` → `--spacing-spacing-xs`). 이는 Figma 그룹명과 변수명을 모두 보존하기 위함

---

## 1. Primitive 색상

### Primary

| Figma       | CSS Property    | 값      |
| ----------- | --------------- | ------- |
| primary/50  | `--primary-50`  | #e6f1ff |
| primary/100 | `--primary-100` | #b1d5ff |
| primary/200 | `--primary-200` | #8bc0ff |
| primary/300 | `--primary-300` | #55a4ff |
| primary/400 | `--primary-400` | #3592ff |
| primary/500 | `--primary-500` | #0277ff |
| primary/600 | `--primary-600` | #026ce8 |
| primary/700 | `--primary-700` | #0154b5 |
| primary/800 | `--primary-800` | #01418c |
| primary/900 | `--primary-900` | #01326b |

### Yellow

| Figma      | CSS Property   | 값      |
| ---------- | -------------- | ------- |
| yellow/50  | `--yellow-50`  | #fdf2e9 |
| yellow/100 | `--yellow-100` | #f9d6bc |
| yellow/200 | `--yellow-200` | #f7c29c |
| yellow/300 | `--yellow-300` | #f3a66e |
| yellow/400 | `--yellow-400` | #f19552 |
| yellow/500 | `--yellow-500` | #ed7a27 |
| yellow/600 | `--yellow-600` | #d86f23 |
| yellow/700 | `--yellow-700` | #a8571c |
| yellow/800 | `--yellow-800` | #824315 |
| yellow/900 | `--yellow-900` | #643310 |

### Blue

| Figma    | CSS Property | 값      |
| -------- | ------------ | ------- |
| blue/50  | `--blue-50`  | #e6fbfb |
| blue/100 | `--blue-100` | #b0f4f1 |
| blue/200 | `--blue-200` | #8aeeeb |
| blue/300 | `--blue-300` | #54e7e2 |
| blue/400 | `--blue-400` | #33e2dc |
| blue/500 | `--blue-500` | #00dbd3 |
| blue/600 | `--blue-600` | #00c7c0 |
| blue/700 | `--blue-700` | #009b96 |
| blue/800 | `--blue-800` | #007874 |
| blue/900 | `--blue-900` | #005c59 |

### Green

| Figma     | CSS Property  | 값      |
| --------- | ------------- | ------- |
| green/50  | `--green-50`  | #eafbf2 |
| green/100 | `--green-100` | #bef3d6 |
| green/200 | `--green-200` | #9eedc3 |
| green/300 | `--green-300` | #72e4a7 |
| green/400 | `--green-400` | #56df96 |
| green/500 | `--green-500` | #2cd77c |
| green/600 | `--green-600` | #28c471 |
| green/700 | `--green-700` | #1f9958 |
| green/800 | `--green-800` | #187644 |
| green/900 | `--green-900` | #125a34 |

### Grey

| Figma    | CSS Property | 값      |
| -------- | ------------ | ------- |
| grey/50  | `--grey-50`  | #f9f9f9 |
| grey/100 | `--grey-100` | #f2f2f2 |
| grey/200 | `--grey-200` | #dddddd |
| grey/300 | `--grey-300` | #bbbbbb |
| grey/400 | `--grey-400` | #999999 |
| grey/500 | `--grey-500` | #888888 |
| grey/600 | `--grey-600` | #666666 |
| grey/700 | `--grey-700` | #505050 |
| grey/800 | `--grey-800` | #333333 |
| grey/900 | `--grey-900` | #1a1a1a |

### White (alpha)

| Figma            | CSS Property        | 값        |
| ---------------- | ------------------- | --------- |
| white/White 100% | `--white-white-100` | #ffffff   |
| white/White 90%  | `--white-white-90`  | #ffffffe5 |
| white/White 80%  | `--white-white-80`  | #ffffffcc |
| white/White 70%  | `--white-white-70`  | #ffffffb2 |
| white/White 60%  | `--white-white-60`  | #ffffff99 |
| white/White 50%  | `--white-white-50`  | #ffffff80 |
| white/White 40%  | `--white-white-40`  | #ffffff66 |
| white/White 30%  | `--white-white-30`  | #ffffff4d |
| white/White 20%  | `--white-white-20`  | #ffffff33 |
| white/White 10%  | `--white-white-10`  | #ffffff1a |

### Black (alpha)

| Figma            | CSS Property        | 값        |
| ---------------- | ------------------- | --------- |
| black/Black 100% | `--black-black-100` | #000000   |
| black/Black 90%  | `--black-black-90`  | #000000e5 |
| black/Black 80%  | `--black-black-80`  | #000000cc |
| black/Black 70%  | `--black-black-70`  | #000000b2 |
| black/Black 60%  | `--black-black-60`  | #00000099 |
| black/Black 50%  | `--black-black-50`  | #00000080 |
| black/Black 40%  | `--black-black-40`  | #00000066 |
| black/Black 30%  | `--black-black-30`  | #0000004d |
| black/Black 20%  | `--black-black-20`  | #00000033 |
| black/Black 10%  | `--black-black-10`  | #0000001a |

---

## 2. Semantic 색상 (Primitive 참조)

### Text

| Figma               | CSS Property            | 참조 (Primitive)         |
| ------------------- | ----------------------- | ------------------------ |
| text/primary        | `--text-primary`        | `var(--grey-900)`        |
| text/secondary      | `--text-secondary`      | `var(--grey-600)`        |
| text/grey           | `--text-grey`           | `var(--grey-400)`        |
| text/inverse        | `--text-inverse`        | `var(--white-white-100)` |
| text/recommend      | `--text-recommend`      | `var(--blue-500)`        |
| text/footer link    | `--text-footer-link`    | `var(--white-white-60)`  |
| text/footer caption | `--text-footer-caption` | `var(--white-white-50)`  |

### Background

| Figma                    | CSS Property                 | 참조 (Primitive)         |
| ------------------------ | ---------------------------- | ------------------------ |
| background/white         | `--background-white`         | `var(--white-white-100)` |
| background/grey          | `--background-grey`          | `var(--grey-50)`         |
| background/active        | `--background-active`        | `var(--primary-500)`     |
| background/pressed       | `--background-pressed`       | `var(--primary-700)`     |
| background/recommend     | `--background-recommend`     | `var(--blue-500)`        |
| background/pick          | `--background-pick`          | `var(--yellow-500)`      |
| background/update        | `--background-update`        | `var(--green-500)`       |
| background/primary btn   | `--background-primary-btn`   | `var(--grey-900)`        |
| background/secondary btn | `--background-secondary-btn` | `var(--grey-700)`        |
| background/footer        | `--background-footer`        | `var(--grey-800)`        |
| background/divider       | `--background-divider`       | `var(--white-white-20)`  |
| background/pagenation    | `--background-pagenation`    | `var(--white-white-10)`  |

### Border

| Figma            | CSS Property         | 참조 (Primitive)     |
| ---------------- | -------------------- | -------------------- |
| border/primary   | `--border-primary`   | `var(--grey-900)`    |
| border/secondary | `--border-secondary` | `var(--grey-300)`    |
| border/focus     | `--border-focus`     | `var(--primary-600)` |

### Icon

| Figma           | CSS Property        | 참조 (Primitive)  |
| --------------- | ------------------- | ----------------- |
| icon/grey       | `--icon-grey`       | `var(--grey-800)` |
| icon/light-grey | `--icon-light-grey` | `var(--grey-300)` |

---

## 3. Spacing

| Figma                | CSS Property             | 값   |
| -------------------- | ------------------------ | ---- |
| Spacing/spacing-none | `--spacing-spacing-none` | 0    |
| Spacing/spacing-3xs  | `--spacing-spacing-3xs`  | 2px  |
| Spacing/spacing-xxs  | `--spacing-spacing-xxs`  | 4px  |
| Spacing/spacing-xs   | `--spacing-spacing-xs`   | 8px  |
| Spacing/spacing-sm   | `--spacing-spacing-sm`   | 12px |
| Spacing/spacing-md   | `--spacing-spacing-md`   | 16px |
| Spacing/spacing-lg   | `--spacing-spacing-lg`   | 20px |
| Spacing/spacing-xl   | `--spacing-spacing-xl`   | 24px |
| Spacing/spacing-2xl  | `--spacing-spacing-2xl`  | 32px |
| Spacing/spacing-3xl  | `--spacing-spacing-3xl`  | 40px |

---

## 4. Radius

| Figma              | CSS Property           | 값   |
| ------------------ | ---------------------- | ---- |
| Radius/radius-none | `--radius-radius-none` | 0    |
| Radius/radius-xxs  | `--radius-radius-xxs`  | 2px  |
| Radius/radius-xs   | `--radius-radius-xs`   | 4px  |
| Radius/radius-sm   | `--radius-radius-sm`   | 8px  |
| Radius/radius-lg   | `--radius-radius-lg`   | 16px |
| Radius/radius-xl   | `--radius-radius-xl`   | 24px |

---

## 5. Typography Primitives

### Font Family

| Figma                   | CSS Property                | 값         |
| ----------------------- | --------------------------- | ---------- |
| font family/font family | `--font-family-font-family` | pretendard |

### Font Size

| Figma        | CSS Property     | 값   |
| ------------ | ---------------- | ---- |
| font size/10 | `--font-size-10` | 10px |
| font size/11 | `--font-size-11` | 11px |
| font size/12 | `--font-size-12` | 12px |
| font size/13 | `--font-size-13` | 13px |
| font size/14 | `--font-size-14` | 14px |
| font size/15 | `--font-size-15` | 15px |
| font size/16 | `--font-size-16` | 16px |
| font size/18 | `--font-size-18` | 18px |
| font size/24 | `--font-size-24` | 24px |
| font size/28 | `--font-size-28` | 28px |

### Line Height

| Figma          | CSS Property       | 값   |
| -------------- | ------------------ | ---- |
| line height/14 | `--line-height-14` | 14px |
| line height/16 | `--line-height-16` | 16px |
| line height/18 | `--line-height-18` | 18px |
| line height/20 | `--line-height-20` | 20px |
| line height/28 | `--line-height-28` | 28px |
| line height/32 | `--line-height-32` | 32px |

### Font Weight

| Figma           | CSS Property        | 값  |
| --------------- | ------------------- | --- |
| font weight/400 | `--font-weight-400` | 400 |
| font weight/700 | `--font-weight-700` | 700 |

---

## 6. Type Composites (Semantic)

> Figma의 Type 변수는 여러 속성(family, size, weight, line-height, letter-spacing)의 조합입니다. CSS는 단일 변수로 폰트 셋을 표현할 수 없어, **각 속성을 5개 변수로 분해**해 둡니다.

| Figma           | CSS Property prefix   | size                  | weight                   | line-height             | letter-spacing |
| --------------- | --------------------- | --------------------- | ------------------------ | ----------------------- | -------------- |
| Type/H1Headline | `--type-h1headline-*` | `var(--font-size-28)` | `var(--font-weight-700)` | `var(--line-height-32)` | 0              |
| Type/H2Headline | `--type-h2headline-*` | `var(--font-size-24)` | `var(--font-weight-700)` | `var(--line-height-28)` | 0              |
| Type/S1Subtitle | `--type-s1subtitle-*` | `var(--font-size-18)` | `var(--font-weight-700)` | `var(--line-height-20)` | 0              |
| Type/S2Subtitle | `--type-s2subtitle-*` | `var(--font-size-16)` | `var(--font-weight-700)` | `var(--line-height-20)` | 0              |
| Type/B1Body     | `--type-b1body-*`     | `var(--font-size-15)` | `var(--font-weight-700)` | `var(--line-height-18)` | 0              |
| Type/B2Body     | `--type-b2body-*`     | `var(--font-size-14)` | `var(--font-weight-400)` | `var(--line-height-16)` | 0              |
| Type/B3Body     | `--type-b3body-*`     | `var(--font-size-14)` | `var(--font-weight-700)` | `var(--line-height-16)` | 0              |
| Type/B4Body     | `--type-b4body-*`     | `var(--font-size-13)` | `var(--font-weight-700)` | `var(--line-height-16)` | 0              |
| Type/B5Body     | `--type-b5body-*`     | `var(--font-size-12)` | `var(--font-weight-400)` | `var(--line-height-14)` | 0              |
| Type/C1Caption  | `--type-c1caption-*`  | `var(--font-size-11)` | `var(--font-weight-400)` | `var(--line-height-16)` | -0.3px         |
| Type/C2Caption  | `--type-c2caption-*`  | `var(--font-size-10)` | `var(--font-weight-400)` | `var(--line-height-16)` | -0.3px         |

각 prefix에 대해 다음 5개 CSS 변수가 존재합니다:
`-font-family`, `-font-size`, `-font-weight`, `-line-height`, `-letter-spacing`

사용 예 (B2Body):

```css
.body-2 {
  font-family: var(--type-b2body-font-family);
  font-size: var(--type-b2body-font-size);
  font-weight: var(--type-b2body-font-weight);
  line-height: var(--type-b2body-line-height);
  letter-spacing: var(--type-b2body-letter-spacing);
}
```

---

## 7. Shadow (Semantic)

| Figma     | CSS Property  | 분해 (Figma 정의)                                                        |
| --------- | ------------- | ------------------------------------------------------------------------ |
| shadow/sm | `--shadow-sm` | offset (0, `spacing-none`), radius `spacing-sm`, color `black/Black 10%` |
| shadow/lg | `--shadow-lg` | offset (0, `spacing-xs`), radius `spacing-xl`, color `black/Black 10%`   |

CSS 출력 (모두 primitive 토큰 참조):

```css
--shadow-sm: 0 var(--spacing-spacing-none) var(--spacing-spacing-sm) 0 var(--black-black-10);
--shadow-lg: 0 var(--spacing-spacing-xs) var(--spacing-spacing-xl) 0 var(--black-black-10);
```

---

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 이 테이블에서 찾아서 `var(--*)` 사용
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-spacing-*)` 매핑
3. 가능하면 **semantic 토큰**(text, background, border, icon)을 우선 사용. primitive 토큰은 semantic이 없을 때만 직접 참조
4. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그
5. `letterSpacing`이 음수인 경우(Caption) Figma의 단위가 명시적이지 않으므로 `-0.3px`로 가정. 디자이너 확인 필요시 `docs/design-tokens.md` 본 항목 업데이트
