/**
 * THE CHRISTMAS CODE — 편집용 설정
 * 경로는 index.html 기준입니다. 파일명만 바꿔도 이미지를 교체할 수 있습니다.
 */
const CONFIG = {
  giftCode: '482',

giftColors: [
  [
    { name: '실버', color: '#BCC0C5' },
    { name: '오렌지', color: '#EB853B' },
    { name: '소프트골드', color: '#D6C298' },
    { name: '그린', color: '#607C68' }
  ],
  [
    { name: '그린', color: '#607C68' },
    { name: '글로시화이트', color: '#FAFAF8' },
    { name: '실버', color: '#BCC0C5' }
  ]
],
  date: '24 DEC 2026',
  year: '2026',
  title: 'Merry Christmas',
  intro: '하이? <br> 게임을 좋아하는 널 위한 게임들이야. <br> 쉬운듯 어려울거 ^^ ',
  ending: '선물 상자 받으면 <br>자물쇠를 여는데 사용하면 돼!<br> 컬러 두개는 나에게 뭔지 알려줘! <br><br>메리 크리스마스!',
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
      'images/memory-06.png',
      'images/memory-07.png',
      'images/memory-08.png',
      'images/memory-09.png',
      'images/memory-10.png',
      'images/memory-11.png',
      'images/memory-12.png',
      'images/memory-13.png',
      'images/memory-14.png',
      'images/memory-15.png'
    ],
    puzzle: 'images/puzzle.png',
    ending: 'images/ending.png'
  },

  // 틀린 그림 찾기: x·y는 그림의 가로·세로 대비 %, radius는 가로 대비 %.
  // 원본과 수정 이미지의 비율 및 구도가 같아야 합니다.
 differences: [
  { x: 17.92, y: 45.63, radius: 3.5 },
  { x: 61.39, y: 25.21, radius: 3.0 },
  { x: 98.19, y: 26.46, radius: 3.0 },
  { x: 28.19, y: 62.50, radius: 3.0 },
  { x: 56.53, y: 75.00, radius: 3.0 },
],

  pepe: {
    regions: [
      0, 0, 0, 0, 0, 1,
      4, 0, 0, 0, 0, 1,
      4, 2, 0, 3, 3, 1,
      4, 4, 3, 3, 1, 1,
      4, 4, 4, 5, 5, 5,
      4, 4, 4, 5, 5, 5
    ],
    colors: ['#eec8b7', '#c6e6b3', '#eacb75', '#bdcbd9', '#d9c6db', '#d4d6a4'],
    names: ['살구', '세이지', '골드', '블루', '라벤더', '올리브']
  }
};
