---
name: card-component-map
description: Figma 카드 계열 node와 코드 컴포넌트 매핑 추정. GameCard story는 node 9-580, RecommendCard story는 8-114를 가리킴.
metadata:
  type: project
---

Figma 파일 `7IeRNVQ483UAQJJmgBIozv` (시즌 넥슨 디자인시스템) 및 `09QyMt8cv1wVP1lkVb1nSd` (테스트파일)의 카드 노드 ↔ 코드 매핑 추정:

- `src/components/ui/GameCard` — story `parameters.design.url` = node `9-580` (7IeRNVQ... 파일). 사용자가 node `6-1270` 으로 QA 요청한 적 있음 → 같은 컴포넌트의 다른 프레임/배리언트일 가능성. 확인 필요.
- `src/components/ui/RecommendCard` — story design.url = node `8-114` (09QyMt8... 파일).
- `figma-code-connect.json` 의 mappings에는 Footer(10:454), SearchBar(9:1640)만 등록됨. GameCard/RecommendCard는 Code Connect 미등록.

**Why**: QA 시 어떤 코드 파일과 대조할지 빠르게 찾기 위함.
**How to apply**: 카드 관련 Figma node QA 요청 시 위 매핑으로 후보 좁히되, node-id가 story의 것과 다르면 사용자에게 "이 노드가 GameCard 맞는지" 확인.
