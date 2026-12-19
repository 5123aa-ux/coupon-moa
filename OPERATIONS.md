# 쿠폰모아 장애 대비

## 구조
- **메인 주소**: https://www.coupon-moa.workers.dev (Cloudflare Workers, 무료 플랜 하루 10만 요청까지)
  - 사이트 파일 전체를 Worker 하나에 묶어서 올립니다. 우리가 관리하는 서버는 없습니다.
  - 배포: `./scripts/deploy_cloudflare.sh` (데이터 검사 → 묶기 → 올리기). Cloudflare API 토큰이 필요합니다.
- **예비 주소**: https://5123aa-ux.github.io/coupon-moa/ (GitHub Pages, `main`에 올리면 자동 반영)
  - 메인이 멈추면 이 주소로 안내합니다. 제휴 링크 수익은 메인 주소에서만 냅니다.
- 데이터를 바꾸면 GitHub에 올리고, 같은 커밋으로 Cloudflare에도 배포해 두 주소를 같게 유지합니다.

## 이미 들어간 대비
| 상황 | 대비 |
|---|---|
| `data.json`이 깨지거나 못 불러옴 | 휴대폰에 마지막으로 잘 불러온 목록을 보여 주고 "최근에 저장된 목록" 안내 |
| 인터넷이 끊김 | 서비스 워커가 앱 화면과 마지막 목록을 저장해 두어 오프라인에서도 열림 |
| 잘못된 데이터를 올림 | 올리기 전에 `python3 -I scripts/check_data.py`로 검사 (JSON 형식, https 링크, 카테고리, 날짜) |
| 잘못 올린 버전 | git 기록으로 바로 이전 커밋을 되돌려 다시 올리면 1~2분 안에 복구 |
| 사이트가 안 열림 | 쿠폰 지갑 정기 작업이 실행 때마다 두 주소와 `data.json`을 확인하고, 안 되면 휴대폰 알림 |

## 운영자가 정할 것
- **도메인**: 자기 도메인(예: coupon-moa.kr)이 있으면, 장애 때 주소를 바꾸지 않고 연결만 예비 호스팅으로 돌릴 수 있습니다. `github.io` 주소는 GitHub이 멈추면 대신할 방법이 없습니다.
- **GitHub Pages 이용 조건**: GitHub은 Pages를 주로 상업 거래를 위한 사이트용으로 쓰지 말라고 안내합니다. 그래서 제휴 수익은 Cloudflare 메인 주소에서만 내고, GitHub 주소는 예비로만 둡니다.
- **Cloudflare 토큰**: 운영자 계정의 API 토큰 `coupon-moa 배포`로 올립니다. Cloudflare 대시보드 → 내 프로필 → API 토큰에서 언제든 삭제할 수 있고, 삭제하면 Claude가 더 이상 올릴 수 없습니다.
