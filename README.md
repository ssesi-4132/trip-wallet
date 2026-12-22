# 여행 총무 지갑

여행 공금과 정산을 함께 보는 웹 페이지. 로그인 없이 여행 링크로 보고, 여행 비밀번호를 넣은 휴대폰만 적을 수 있다.

- `index.html`: 화면과 계산
- `config.js`: Firebase 연결 값 (공개되어도 되는 값)
- `firestore.rules`: Firebase 콘솔의 Firestore 규칙에 붙여넣는 내용
- `firebase.js`: `src/firebase.src.js`를 묶은 파일 (firebase 13.5.1)

다시 묶기: `npm i firebase@13.5.1 esbuild && npx esbuild src/firebase.src.js --bundle --minify --format=iife --target=es2020 --outfile=firebase.js`

비밀번호, 여행 링크, 기록 백업 파일은 이 저장소에 올리지 않는다.
