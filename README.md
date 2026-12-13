# CREAMSVEMIL Discord 봇 안내

여러 Discord 봇의 서비스 소개와 봇별 이용약관·개인정보처리방침 링크를 제공하는 정적 홈페이지입니다. 외부 프레임워크나 빌드 과정 없이 GitHub Pages에서 호스팅할 수 있습니다.

## 구성

- `index.html`: 봇 목록과 각 봇의 소개·정책 링크
- `bots/haneulbot/terms.html`: 하늘봇 이용약관
- `bots/haneulbot/privacy.html`: 하늘봇 개인정보처리방침
- 먀먀봇: 공식 홈페이지와 정책 페이지로 연결

하늘봇 정책에는 코드에서 확인한 처리 내역과 운영자가 알려 준 공개 표기명(DIRAN)·문의처·서버별 거래 책임·수동 삭제 기준을 반영했습니다. 별도 사업장·우편주소는 없으며, 적용되는 법적 고지 요건과 호스팅·백업 및 외부 제공자의 실제 처리 조건은 확인이 필요합니다. 문서는 법률 자문을 대신하지 않습니다. 먀먀봇의 정책 본문은 복사하지 않고 공식 페이지로 연결합니다.

## 로컬에서 확인하기

`index.html`을 브라우저에서 열면 됩니다.

## 봇 추가 및 링크 변경

`index.html`의 `OUR BOTS` 섹션에 서비스 카드를 추가하고, 해당 봇의 약관·개인정보처리방침 링크를 연결합니다. 봇별 문서는 `bots/<bot-id>/` 아래에 별도 파일로 둡니다. 먀먀봇 공식 페이지 링크는 `https://myaribot.mcv.kr/` 및 해당 사이트의 약관·개인정보처리방침으로 연결됩니다.

## GitHub Pages 배포

1. 저장소의 **Settings → Pages**를 엽니다.
2. **Deploy from a branch**를 선택합니다.
3. 브랜치 `main`, 폴더 `/(root)`를 지정하고 저장합니다.
4. 배포가 완료되면 `https://dirancps.github.io/CREAMSVEMIL/`에서 확인합니다.

HTML, CSS, JavaScript 파일은 저장소 루트에 있으므로 별도의 빌드 도구가 필요하지 않습니다.
