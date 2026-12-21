# The Christmas Code · Final

## 실행
압축을 풀고 index.html을 브라우저에서 열면 실행됩니다.
외부 라이브러리, 서버 또는 빌드 과정이 필요하지 않습니다.
온라인 배포 시 폴더의 모든 파일을 그대로 GitHub Pages 또는 Vercel 등에 올립니다.

## 주요 파일
- `index.html`: 페이지 진입점
- `style.css`: 전체 디자인, 컬러 변수 및 레이아웃
- `config.js`: 비밀번호, 문구, 이미지 경로, 틀린 그림 좌표, 페페도쿠 설정
- `script.js`: 게임 동작
- `images/`: 교체용 기본 이미지 및 페페 사진

## 이미지 교체
이미지 파일을 바꿔 넣거나 config.js의 images 경로를 수정합니다.
- main.png / ending.png: 메인 / 엔딩 (권장 4:3)
- difference-original.png / difference-modified.png: 틀린 그림 찾기 (두 이미지 동일 크기, 비율, 구도)
- pepe.webp: 페페 사진 (정사각형에 가까운 얼굴 중심 이미지 권장)
- memory-01.png ~ memory-06.png: 카드 그림 6장 (세로 사진 권장)
- puzzle.png: 슬라이딩 퍼즐 (정사각형 권장)

## 틀린 그림 좌표
config.js의 differences 배열을 수정합니다. 정답 개수는 배열 길이에 따라 자동으로 변경됩니다.
예: { x: 50, y: 25, radius: 5, hint: '창문' }
- x = 정답 중심 x / 원본 이미지 너비 × 100
- y = 정답 중심 y / 원본 이미지 높이 × 100
- radius = 정답 허용 반경(px) / 원본 이미지 너비 × 100
- hint = 힌트 문구
그림의 두 버전은 동일한 크기와 구도를 사용해야 합니다.

## 페페도쿠
6×6에서 한 행, 한 열, 한 색 구역마다 페페 한 마리. 서로 인접하거나 대각선으로 붙으면 안 됩니다.
칸을 한 번 누르면 놓고, 다시 누르면 제거합니다. X 표시 기능은 삭제했습니다.
config.js의 pepe.showHint를 false로 바꾸면 힌트를 숨길 수 있습니다.
구역 colors는 게임상 구분이 필요하므로 6색을 유지합니다.
regions 배열은 행 우선 36개 칸이고, colors/names는 0~5의 구역 ID와 대응합니다.
문제를 변경할 경우 유일해인지 확인하고 solution도 함께 바꿔야 합니다.

## 선물 비밀번호 및 디자인
- config.js의 giftCode에 실제 자물쇠 번호 4자리를 입력합니다.
- style.css의 :root에서 색상과 radius를 조정할 수 있습니다.
- 완료 기록은 브라우저 localStorage에 저장됩니다. 파일로 직접 실행할 때 저장 지원 여부는 브라우저별로 다를 수 있습니다.
- 정적 웹 게임이므로 소스 코드에서 비밀번호와 힌트 정답을 확인할 수 있습니다. 실제 보안용으로 사용하지 마세요.
