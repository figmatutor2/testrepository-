---
name: figma-mcp-availability
description: Figma 비교(7~8단계)는 mcp__figma__* 도구가 세션에 노출돼 있어야 수행 가능. 없으면 코드 검사만.
metadata:
  type: reference
---

QA reporter 에이전트가 "Figma 디자인 QA" 요청을 받을 때 `get_design_context` / `get_variable_defs` / `get_screenshot` 같은 `mcp__figma__*` 도구가 현재 세션 toolset에 없을 수 있다.

**How to apply**: 도구가 없으면 Figma 스펙을 추측/날조하지 말 것. 사용자에게 "Figma MCP 도구 미연결 → 코드 측 토큰 검사만 수행, Figma 원본 대조는 보류" 라고 명시하고, 코드 검사 결과만 리포트. 도구가 있으면 [[card-component-map]] 등 참고해서 정상 진행.
