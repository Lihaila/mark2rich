<p align="center"><img src="brand/out/og.png" alt="mark2rich" width="640"></p>

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **한국어**

# mark2rich

**마크다운과 서식 있는 텍스트를 서로 변환. 어디에 붙여도 깨지지 않습니다.**

바로 사용하기: **https://lihaila.com/mark2rich/kr/** (한국어, English, 简体中文, 日本語). 무료 오픈소스, 가입 불필요.

ChatGPT, Claude, GitHub, 메모에서 복사한 글은 대부분 마크다운입니다. 그대로 Google Docs, Word, Gmail, Notion, Slack에 붙여 넣으면 `**별표**`와 `#`가 남거나, 글머리 기호가 깨지고, 체크박스와 구분선이 사라집니다. mark2rich는 어떤 편집기에서도 깨지지 않는 서식 있는 텍스트로 바꾸고, 서식 있는 텍스트를 깔끔한 마크다운으로 되돌립니다.

## 기능

- **마크다운 → 서식 있는 텍스트:** 직접 입력하거나, 붙여 넣거나, 붙여넣기 버튼을 누르거나, `.md` 파일을 열거나 끌어다 놓으세요. 실시간 미리보기에서 복사될 모습을 그대로 확인할 수 있습니다.
- **깨지지 않게 복사:** 모든 스타일을 글자 자체에 넣습니다(편집기는 스타일시트를 버리기 때문). 목록은 진짜 중첩 목록, 체크리스트는 ☐ / ☑, 이모지는 유니코드 그대로(`:rocket:` 같은 단축 코드 포함), 표는 테두리와 정렬을, 코드는 고정폭 글꼴과 줄바꿈을 유지합니다.
- **수식(LaTeX):** `$…$`, `$$…$$`, `\(…\)`, `\[…\]`를 유니코드 기호, 기울임, 위·아래 첨자, `(a+b)/2` 같은 한 줄 분수로 바꿉니다. MathML이나 이미지를 버리는 편집기에서도 깨지지 않습니다. 거꾸로 변환하면 다시 LaTeX가 됩니다.
- **구분선 선택:** 실선, 또는 선이 사라지는 편집기(Slack, LinkedIn)를 위한 `────` 문자.
- **글꼴:** 붙여 넣는 편집기의 글꼴을 그대로 쓰거나 고딕·명조를 고르세요.
- **서식 있는 텍스트 → 마크다운:** Google Docs, Word, Notion, 웹 페이지, 이메일에서 붙여 넣으면 제목, 목록, 링크, 표, 코드, 체크리스트까지 담긴 깔끔한 마크다운이 됩니다. Google Docs와 Word의 불필요한 마크업은 먼저 정리합니다.
- **한 번에 방향 전환.** 내용은 그대로 넘어갑니다.
- 그 밖에: 정리된 일반 텍스트로 복사, `.html` / `.md` 다운로드, 라이트 / 다크 테마, 모바일 지원.
- **개인정보 보호:** 모든 처리는 브라우저 안에서 이루어지며, 텍스트는 업로드되지 않습니다.

## 로컬에서 실행

Python 3가 필요합니다(빌드에만 사용).

```bash
python3 build.py                      # dist/mark2rich/ 생성
cd dist && python3 -m http.server 8000
# http://localhost:8000/mark2rich/kr/ 열기
```

Inter 글꼴은 lihaila.com의 `/fonts/`에서 불러오므로, 로컬에서는 시스템 글꼴로 표시됩니다.

## 프로젝트 구조

| 경로 | 설명 |
|---|---|
| `src/convert.js` | 마크다운 → 서식 있는 텍스트: marked + DOMPurify에 인라인 스타일과 붙여 넣기에 강한 구조를 더한 것 |
| `src/tomd.js` | 서식 있는 텍스트 → 마크다운: DOMPurify, Google Docs/Word 정리, 자체 GFM 규칙을 더한 Turndown |
| `src/app.js`, `src/index.html`, `src/style.css` | 화면 |
| `i18n.py` | 4개 언어의 페이지 문구(예시 포함) |
| `build.py` | 언어별 정적 페이지를 `dist/mark2rich/`에 생성 |
| `brand/` | 로고(`logo.svg`)와 아이콘·소셜 카드를 그리는 스크립트 |
| `deploy/deploy.sh` | 빌드 후 서버에 업로드(`deploy/deploy.sh user@host`) |

## 사용한 오픈소스

- [marked](https://github.com/markedjs/marked) 18.4.1 (MIT)
- [DOMPurify](https://github.com/cure53/DOMPurify) 3.5.1 (Apache-2.0 또는 MPL-2.0)
- [Turndown](https://github.com/mixmark-io/turndown) 7.2.5 (MIT)

각 라이선스는 `src/vendor/`에 있습니다.

## 라이선스

[MIT](LICENSE) © 2026 Lihai La LLC. 포함된 라이브러리는 각자의 라이선스를 따릅니다.

---

제작: [Lihai La LLC](https://lihaila.com/kr/) · contact@lihaila.com
