# 하늘봇 서포터 홈페이지

하늘봇 서포터 서버의 정적 홈페이지입니다. 외부 프레임워크나 빌드 과정 없이 GitHub Pages에서 호스팅할 수 있습니다.

## 로컬에서 확인하기

`index.html`을 브라우저에서 열면 됩니다.

## 디스코드 초대 링크 설정

`script.js`의 `DISCORD_INVITE_URL`에 유효한 Discord 초대 주소를 입력하세요.

```js
const DISCORD_INVITE_URL = "https://discord.gg/초대코드";
```

주소가 비어 있거나 유효하지 않으면 홈페이지의 초대 버튼은 비활성화된 상태로 표시됩니다.

## GitHub Pages 배포

1. 저장소의 **Settings → Pages**를 엽니다.
2. **Deploy from a branch**를 선택합니다.
3. 브랜치 `main`, 폴더 `/(root)`를 지정하고 저장합니다.
4. 배포가 완료되면 `https://dirancps.github.io/CREAMSVEMIL/`에서 확인합니다.

HTML, CSS, JavaScript 파일은 저장소 루트에 있으므로 별도의 빌드 도구가 필요하지 않습니다.
