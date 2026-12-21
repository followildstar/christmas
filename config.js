/**
 * THE CHRISTMAS CODE — 편집용 설정
 * 경로는 index.html 기준입니다. 파일명만 바꿔도 이미지를 교체할 수 있습니다.
 */
const CONFIG = {
  giftCode: '4827',
  date: '25 DEC 2026',
  year: '2026',
  title: 'The Christmas<br>Code.',
  intro: '오늘은 그냥 선물을 주지 않기로 했습니다.<br>네 가지 게임을 풀고, 상자를 열어보세요.',
  ending: '이 숫자를 실제 선물 상자의<br>자물쇠에 입력해 보세요.<br><br>메리 크리스마스!',
  images: {
    main: 'images/main.png',
    differenceOriginal: 'images/difference-original.png',
    differenceModified: 'images/difference-modified.png',
    pepe: 'images/pepe.webp',
    memory: [
      'images/memory-01.png',
      'images/memory-02.png',
      'images/memory-03.png',
      'images/memory-04.png',
      'images/memory-05.png',
      'images/memory-06.png'
    ],
    puzzle: 'images/puzzle.png',
    ending: 'images/ending.png'
  },

  // 틀린 그림 찾기: x·y는 그림의 가로·세로 대비 %, radius는 가로 대비 %.
  // 원본과 수정 이미지의 비율 및 구도가 같아야 합니다.
  differences: [
    { x: 73.3333, y: 7.9167, radius: 4.7222, hint: '트리의 꼭대기' },
    { x: 76.5278, y: 37.0833, radius: 3.8889, hint: '트리의 장식' },
    { x: 83.0556, y: 81.4583, radius: 6.8056, hint: '오른쪽 선물 상자' },
    { x: 32.2222, y: 60.4167, radius: 5.4167, hint: '테이블 위의 머그컵' },
    { x: 48.75, y: 81.4583, radius: 4.0278, hint: '고양이의 무늬' }
  ],

  pepe: {
    showHint: true,
    regions: [
      0, 0, 0, 0, 0, 1,
      4, 0, 0, 0, 0, 1,
      4, 2, 0, 3, 3, 1,
      4, 4, 3, 3, 1, 1,
      4, 4, 4, 5, 5, 5,
      4, 4, 4, 5, 5, 5
    ],
    colors: ['#e8c8b2', '#c4d4ba', '#eacb75', '#bdcbd9', '#d9c6db', '#d4d6a4'],
    names: ['살구', '세이지', '골드', '블루', '라벤더', '올리브'],
    // 0부터 시작하는 칸 번호. 힌트 전용. 규칙 기반으로 완료 판정합니다.
    solution: [2, 11, 13, 21, 24, 34]
  }
};
