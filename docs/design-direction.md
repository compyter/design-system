# 범용 디자인 방향

## 목표

어느 서비스에 넣어도 어울리고, 내용보다 먼저 눈에 띄지 않는 디자인을 만든다.
템플릿이나 생성된 화면처럼 보이게 하는 장식은 쓰지 않는다.

## 규칙

- 파랑은 누를 수 있는 것과 지금 선택된 것에만 쓴다. 장식에는 쓰지 않는다.
- 구역은 여백과 한 줄 테두리로 나눈다. 카드에는 그림자가 없다. 화면 위에 뜨는 것만 그림자를 쓴다.
- 모서리는 크기에 맞춘다. 작은 표시와 체크박스 4px, 버튼과 입력 6px, 카드와 떠 있는 화면 8px. 알약 모양은 Switch에만 쓴다.
- 위계는 크기와 굵기로 만든다. 본문 14px/400, 레이블 14px/500, 버튼 14px/600, 구역 제목 16px/600, 화면 제목 22px/700.
- 조작 요소의 기본 높이는 36px다. sm은 32px, lg는 44px다.
- 터치 화면에서는 `Input`, `Textarea`, `SelectTrigger`의 글자를 16px로 키운다. 16px보다 작으면 iOS Safari가 입력할 때 화면을 확대한다.
- 표와 금액의 숫자는 고정폭 숫자(tabular-nums)를 쓰고 오른쪽으로 맞춘다.
- 상태는 색과 글자를 함께 쓴다. 색만으로 알리지 않는다.
- 움직임은 사용자의 조작에 답할 때만 150ms 안팎으로 쓰고 prefers-reduced-motion을 따른다.

## 쓰지 않는 것

보라색과 남보라색 주요 색, 그라데이션, 유리 효과, 빛 번짐, 크림색 배경, 제목용 세리프,
모든 곳에 같은 큰 모서리, 제목 위 작은 대문자 문구, 장식용 아이콘과 이모지,
카드 호버 시 떠오르는 효과.

## 색

| 토큰 | 라이트 | 다크 |
| --- | --- | --- |
| background | #FFFFFF | #17191C |
| card | #FFFFFF | #1E2124 |
| muted | #F4F5F6 | #282C30 |
| foreground | #1B1D20 | #ECEEF0 |
| muted-foreground | #5F656D | #A2A9B1 |
| border (장식용 구분선) | #DFE2E5 | #34393E |
| input (조작 요소 경계) | #868D95 | #7C848D |
| primary | #1D5FC4 | #78A9F5 |
| primary-foreground | #FFFFFF | #0E1E38 |
| selected | #E9F0FB | #22324C |
| selected-foreground | #184FA3 | #A9C8FA |
| danger | #C4302B | #F58A82 |
| danger-subtle | #FCEDEC | #43262A |
| success | #1C7043 | #74C796 |
| success-subtle | #E8F4ED | #1F3A2B |

구현하면서 같은 톤으로 정한 토큰은 다음과 같다.

| 토큰 | 라이트 | 다크 |
| --- | --- | --- |
| card-foreground | #1B1D20 | #ECEEF0 |
| primary-hover | #174EA4 | #93BBF8 |
| secondary | #E9EBED | #343A40 |
| secondary-hover | #DCDFE3 | #404750 |
| secondary-foreground | #1B1D20 | #ECEEF0 |
| danger-hover | #A52722 | #F8A39C |
| danger-foreground | #FFFFFF | #3A1210 |
| warning | #8A5A00 | #DDB25C |
| warning-subtle | #FBF2DF | #3D321C |
| ring (포커스) | primary와 같음 | primary와 같음 |
| overlay | #0F1114, 50% | #000000, 60% |

파랑은 누를 수 있는 것과 선택된 것에만 쓰므로 info 토큰은 두지 않는다.
일반 안내는 muted를 쓴다.

본문 대비는 4.5:1 이상, 조작 요소 경계와 포커스는 3:1 이상이어야 한다.
브랜드에 맞출 때는 primary와 selected 계열 토큰만 바꾸면 된다.

## 그림자

`shadow-md`는 목록과 메뉴처럼 화면 위에 뜨는 작은 요소에, `shadow-lg`는 Dialog에 쓴다.
다른 곳에는 그림자를 쓰지 않는다.

## 글꼴

Pretendard 하나만 쓴다. 한글과 영문의 균형이 좋고 OFL 글꼴이다.

글자 역할은 클래스 하나로 쓴다. 한글은 `word-break: keep-all`로 어절 단위로 줄을 바꾼다.

| 클래스 | 크기와 굵기 | 용도 |
| --- | --- | --- |
| `text-title` | 22px/700 | 화면 제목 |
| `text-heading` | 16px/600 | 구역 제목 |
| `text-body` | 14px/400 | 본문 |
| `text-label` | 14px/500 | 레이블. 버튼은 여기에 `font-semibold`를 더한다 |
| `text-caption` | 13px/400 | 보조 설명과 오류 문구 |
