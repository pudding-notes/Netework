/* 기말 대비 — final OX 100 (given expected questions) + abbreviation full names (weeks 5·6·7·9) by importance + mock exam */
'use strict';
(function () {
const T = H.tbl;
const D = {"ox": [["REST는 HTTP처럼 표준 문서로 정의된 통신 프로토콜이다.", "X", "REST는 프로토콜이 아니라 Roy Fielding(2000)이 정리한 6가지 제약(Client-Server, Stateless, Cacheable, Uniform Interface, Layered System, Code on Demand) 기반의 아키텍처 설계 스타일입니다.", "w5"], ["REST의 6가지 제약 중 Code on Demand는 유일한 선택(optional) 제약으로, 없어도 REST라고 할 수 있다.", "O", "Code on Demand는 서버가 JavaScript 같은 실행 코드를 내려보낼 수 있다는 선택 제약이며, 나머지 5개 제약과 달리 지키지 않아도 REST입니다.", "w5"], ["Uniform Interface는 URI로 자원을 식별하고 표준 메서드로 조작하게 하는 REST의 핵심 제약이다.", "O", "Uniform Interface는 자원 식별, 표현을 통한 조작, 자기 서술적 메시지, HATEOAS로 구성되며, 모든 API가 같은 문법을 쓰게 하는 REST의 핵심입니다.", "w5"], ["Richardson Maturity Model의 Level 2는 HTTP 메서드와 상태 코드를 의미대로 사용하는 단계로, 실무 표준이자 이번 수업의 목표선이다.", "O", "Level 0은 URI·POST 하나, Level 1은 자원별 URI, Level 2는 메서드+상태 코드의 의미대로 사용, Level 3는 HATEOAS입니다. 실무 REST API는 최소 Level 2를 넘어야 합니다.", "w5"], ["모든 응답을 200 OK로 보내고 Body에 {\"success\": false}를 담는 방식은 권장되는 오류 처리 방식이다.", "X", "이는 대표적인 안티패턴입니다. 캐시·모니터링·재시도 로직·DevTools는 모두 상태 코드를 기준으로 동작하므로, 실패는 404·409·422 등 알맞은 상태 코드로 알려야 합니다.", "w5"], ["GET /getStudent?id=10 보다 GET /students/10이 권장되는 이유는 URI는 자원(명사)을, Method는 행위(동사)를 담당하기 때문이다.", "O", "URI에 동사를 넣지 않고, 복수형 컬렉션 + id로 자원을 식별하며 행위는 GET·POST·PATCH·DELETE 같은 메서드로 표현합니다.", "w5"], ["3학년 학생만 조회할 때는 GET /students/grade/3처럼 경로(path)에 조건을 넣는 것이 권장된다.", "X", "경로는 자원 '식별', 쿼리는 '조건'을 표현합니다. 필터는 GET /students?grade=3처럼 쿼리 파라미터로 쓰는 것이 권장됩니다.", "w5"], ["비밀번호나 토큰은 HTTPS로 암호화되므로 URI의 쿼리 파라미터에 넣어도 안전하다.", "X", "민감 정보를 URI·쿼리에 넣으면 서버 로그와 브라우저 기록에 그대로 남습니다. 비밀번호·토큰은 Body나 Authorization 헤더로 보내야 합니다.", "w5"], ["같은 URI(/students/10)라도 Accept 헤더에 따라 JSON, CSV, HTML 등 서로 다른 표현(Representation)을 받을 수 있다.", "O", "Content Negotiation입니다. 클라이언트는 Accept로 원하는 형식을 말하고 서버는 Content-Type으로 실제 형식을 알려 줍니다. 지원하지 않으면 406 Not Acceptable입니다.", "w5"], ["API 응답 표현(Representation)에는 DB 테이블의 모든 컬럼(password_hash 등 포함)을 그대로 담는 것이 좋다.", "X", "표현은 DB 테이블과 같지 않습니다. 클라이언트가 알아야 할 것만 담는 계약이므로 password_hash, 내부 메모 같은 컬럼은 응답에 넣지 않습니다.", "w5"], ["POST로 자원 생성에 성공하면 201 Created와 함께 Location 헤더로 새 자원의 URI를 알려 주는 것이 좋다.", "O", "새 id는 서버가 정하므로 Location 헤더(그리고 보통 Body)로 새 자원 URI를 돌려주면 클라이언트가 바로 GET할 수 있습니다. 200만 쓰면 생성 여부가 흐려집니다.", "w5"], ["DELETE /students/11을 여러 번 보내도 DB 상태는 똑같이 '없음'이므로 DELETE는 멱등(idempotent)하다.", "O", "멱등은 여러 번 보내도 결과 상태가 같다는 뜻입니다. GET·PUT·DELETE는 멱등하므로 재시도가 안전합니다.", "w5"], ["POST는 멱등하므로 네트워크 오류가 나면 자유롭게 재시도해도 중복 생성 위험이 없다.", "X", "POST는 멱등하지 않습니다. 재시도하면 같은 자원이 중복 생성될 수 있으므로 Idempotency-Key 같은 장치가 필요합니다.", "w5"], ["PUT 요청 Body에서 빠진 필드는 기존 값이 그대로 유지된다.", "X", "PUT은 자원 전체를 교체하는 계약이므로 빠진 필드는 삭제(null)·기본값으로 간주됩니다. 보낸 필드만 바꾸고 나머지를 유지하는 것은 PATCH입니다.", "w5"], ["GET /cancelEnrollment?id=5처럼 GET으로 상태를 바꾸면, 크롤러나 브라우저 프리페치가 의도치 않게 수강을 취소할 수 있다.", "O", "GET은 안전(safe)해야 하는 메서드입니다. 어떤 경우든 GET으로 상태를 변경하지 않고 PATCH·POST 등으로 표현해야 합니다.", "w5"], ["FastAPI는 JSON 문법은 맞지만 값이 규칙을 위반한 요청(예: grade=7)에 대해 500 Internal Server Error를 반환한다.", "X", "Schema(Pydantic) 검증 실패는 422 Unprocessable Content입니다. 400은 JSON 자체가 깨진 경우, 500은 서버 측 예외로 클라이언트 잘못이 아닌 경우입니다.", "w5"], ["FastAPI가 422를 반환했다면 handler 코드는 이미 실행된 뒤에 오류가 발생한 것이다.", "X", "422는 Router 다음 Validation(Pydantic) 단계에서 반환됩니다. 즉 handler 코드는 실행조차 되지 않았습니다. 500이면 handler 이후 단계의 문제입니다.", "w5"], ["response_model을 지정하면 DB 객체에 password_hash가 있어도 응답에서 자동으로 걸러진다.", "O", "response_model=StudentOut처럼 응답 Schema를 지정하면 출력도 검증·필터링됩니다. 입력 검증만큼 출력 필터링이 중요합니다.", "w5"], ["Offset 방식 페이지네이션은 대용량 데이터에서도 깊은 페이지까지 일정한 속도를 보장한다.", "X", "Offset은 앞의 행을 세고 버리므로 뒤로 갈수록 느려지고 중간 삽입 시 중복·누락이 생깁니다. 대용량에서 일정한 속도는 Cursor(Keyset) 방식의 장점입니다.", "w5"], ["응답에 새 필드를 추가하는 것은 하위 호환을 깨는 변경이므로 반드시 새 버전(/v2)이 필요하다.", "X", "새 필드 추가·선택 요청 필드 추가·새 endpoint 추가는 호환 유지(Non-breaking) 변경입니다. 필드 이름 변경·삭제, 타입 변경, 선택→필수 변경이 Breaking입니다.", "w5"], ["OpenAPI는 REST API 명세 표준의 이름이고, Swagger는 그 문서·테스트 UI 도구의 이름이다.", "O", "Swagger = 도구, OpenAPI = 명세 표준입니다. FastAPI는 /openapi.json, /docs(Swagger UI), /redoc을 자동으로 만들어 줍니다.", "w5"], ["Stateless란 서버에 DB를 포함한 어떤 데이터도 저장하지 않는다는 뜻이다.", "X", "Stateless는 '대화 상태(session state)'를 서버 메모리에 두지 않는다는 뜻입니다. 자원 상태(DB)는 있어도 되며, 공유 상태는 DB·Redis에 둡니다.", "w5"], ["Origin은 scheme + host + port로 구성되며, path와 query는 Origin에 포함되지 않는다.", "O", "Origin은 브라우저 보안 경계의 단위이며 scheme·host·port 세 요소가 모두 같아야 같은 Origin입니다.", "w5"], ["http://localhost:5500과 http://127.0.0.1:5500은 같은 컴퓨터를 가리키므로 같은 Origin이다.", "X", "브라우저는 host를 문자열로 비교하므로 localhost와 127.0.0.1은 다른 Origin입니다. 실습에서 가장 흔한 CORS 혼란의 원인입니다.", "w5"], ["CORS는 브라우저의 규칙이므로 curl이나 Python requests로 보낸 요청은 CORS 때문에 차단되지 않는다.", "O", "CORS(SOP)는 브라우저 안의 사용자를 보호하는 장치입니다. curl·Postman·서버 간 호출에는 적용되지 않습니다. 그래서 'curl은 되는데 브라우저만 안 되면' 거의 CORS입니다.", "w5"], ["Console에 CORS 오류가 떴다면 서버는 요청을 전혀 받지 못한 것이다.", "X", "Simple Request의 경우 서버는 요청을 받아 처리(DB 수정까지)하고 응답도 보냈지만, Access-Control-Allow-Origin이 없어 브라우저가 JS에 응답을 넘기지 않은 것일 수 있습니다.", "w5"], ["Content-Type: application/json으로 POST하는 cross-origin fetch 요청은 Preflight(OPTIONS) 요청을 발생시킨다.", "O", "Simple Request의 Content-Type은 text/plain, application/x-www-form-urlencoded, multipart/form-data뿐입니다. application/json, PUT·PATCH·DELETE, Authorization 헤더는 Preflight를 발생시킵니다.", "w5"], ["쿠키를 포함한 요청(credentials)에 대해 서버가 Access-Control-Allow-Origin: * 로 응답하면 브라우저가 거부한다.", "O", "'*' + credentials는 규격상 성립하지 않는 조합입니다. 로그인·개인정보가 있는 API는 허용 Origin을 명시적으로 열거해야 합니다.", "w5"], ["Access-Control-Expose-Headers를 설정하지 않아도 JS는 cross-origin 응답의 Location 헤더를 항상 읽을 수 있다.", "X", "Expose-Headers를 빼먹으면 r.headers.get(\"Location\")이 null이 됩니다. 201 응답의 새 URI를 JS가 읽게 하려면 expose_headers=[\"Location\"]이 필요합니다.", "w5"], ["TLS가 제공하는 세 가지 보안 목표는 기밀성(Confidentiality), 무결성(Integrity), 인증(Authentication)이다.", "O", "기밀성은 대칭키 암호(AES-GCM 등), 무결성은 MAC/AEAD 인증 태그, 인증은 인증서 + 전자서명이 담당합니다.", "w6"], ["TLS는 공개키 암호가 대칭키 암호보다 빠르기 때문에 실제 데이터 암호화에 공개키 암호를 사용한다.", "X", "공개키 암호는 대칭키보다 수백~수천 배 느립니다. TLS는 공개키 기술로 키를 교환(ECDHE)하고, 실제 데이터는 빠른 대칭키(AES)로 암호화하는 하이브리드 방식을 씁니다.", "w6"], ["Forward Secrecy 덕분에 나중에 서버 개인키가 유출되더라도 과거에 녹화된 TLS 대화는 풀 수 없다.", "O", "세션 키는 연결마다 새로 만들어지고 연결 종료 시 폐기되므로, 서버 개인키가 나중에 유출돼도 과거 대화를 복호화할 수 없습니다.", "w6"], ["해시는 단방향 함수이므로 해시값으로부터 원문을 되돌릴 수 없다.", "O", "해시는 단방향·고정 길이·눈사태 효과·충돌 저항의 성질을 가집니다. 같은 입력은 항상 같은 출력을 내지만 출력으로 입력을 복원할 수는 없습니다.", "w6"], ["전자서명은 데이터를 암호화해 다른 사람이 내용을 읽지 못하게 숨기는 기술이다.", "X", "서명은 데이터를 숨기지 않습니다. 누구나 읽을 수 있지만 바꾸면 들킵니다(무결성 + 발급자 증명). 이것이 JWT가 암호화가 아닌 이유입니다.", "w6"], ["HTTPS 인증서는 해당 사이트가 피싱 사이트가 아닌 '믿을 수 있는 착한 사이트'임을 보증한다.", "X", "인증서는 '이 서버가 그 도메인의 주인'임만 보증합니다. 피싱 사이트도 자기 도메인의 인증서는 쉽게 받을 수 있습니다.", "w6"], ["인증서 체인 검증에서 브라우저가 처음부터 신뢰하는 출발점은 OS·브라우저 Trust Store에 내장된 Root CA이다.", "O", "브라우저는 Leaf → Intermediate → Root 순서로 서명을 검증하며, 신뢰의 출발점은 미리 설치된 Root CA(자기 서명)입니다.", "w6"], ["HTTPS를 적용하면 XSS와 SQL Injection 공격도 함께 방어된다.", "X", "TLS는 '네트워크 구간'만 지킵니다. 브라우저 안의 XSS, 서버 로직의 IDOR, DB의 SQL Injection은 각각 출력 이스케이프·CSP, 소유권 검사, 파라미터 바인딩으로 따로 막아야 합니다.", "w6"], ["HSTS(Strict-Transport-Security) 헤더는 브라우저가 해당 사이트에 HTTPS로만 접속하도록 강제해 SSL Strip 공격을 막는다.", "O", "예: Strict-Transport-Security: max-age=31536000 → 1년간 HTTPS로만 접속하게 하여 http:// 첫 요청을 가로채는 공격을 방지합니다.", "w6"], ["인증(Authentication)은 '무엇을 해도 되는가'를, 인가(Authorization)는 '당신은 누구인가'를 확인하는 것이다.", "X", "반대입니다. 인증(AuthN)은 '누구인가', 인가(AuthZ)는 '무엇을 해도 되는가'입니다. 인증이 먼저 이루어져야 인가를 판단할 수 있습니다.", "w6"], ["403 Forbidden은 보통 토큰 만료 때문이므로 다시 로그인하면 해결된다.", "X", "토큰이 없거나 만료된 경우는 401 Unauthorized(인증 실패)입니다. 403은 신원은 확인됐지만 권한이 없는 인가 실패라 다시 로그인해도 해결되지 않습니다.", "w6"], ["'비밀번호 + 보안 질문' 조합은 두 가지를 확인하므로 MFA(다중 요소 인증)에 해당한다.", "X", "MFA는 서로 다른 '종류'의 요소(지식·소유·생체)를 조합해야 합니다. 비밀번호와 보안 질문은 둘 다 지식 요소이므로 MFA가 아닙니다.", "w6"], ["비밀번호를 SHA-256 한 번으로만 해시해 저장하면 같은 비밀번호는 같은 해시가 되고, GPU 대입 공격에 취약하다.", "O", "단순 해시는 너무 빠르고 Salt가 없어 레인보우 테이블과 대량 대입에 취약합니다. Argon2id·bcrypt 같은 느린 해시 + Salt를 사용해야 합니다.", "w6"], ["Salt는 비밀 값이므로 해시와 분리해 별도의 안전한 저장소에 보관해야 한다.", "X", "Salt는 비밀이 아니며 해시 문자열 안에 함께 저장됩니다($argon2id$…$salt$hash). 역할은 사람마다 해시를 다르게 만들어 미리 만든 레인보우 테이블을 무력화하는 것입니다.", "w6"], ["Argon2id·bcrypt 같은 비밀번호 해시는 공격자의 대량 대입 비용을 높이기 위해 일부러 느리게 설계되었다.", "O", "정상 로그인은 0.1초가 걸려도 불편하지 않지만, 10억 개를 대입하는 공격자에게는 0.1초 × 10억 = 약 3년이 됩니다.", "w6"], ["로그인 실패 시 '아이디 없음'과 '비밀번호 틀림'을 구분해서 알려 주는 것이 보안상 바람직하다.", "X", "둘을 구분하면 계정 존재 여부가 노출됩니다. 로그인 실패 메시지는 모호하게 하고 401로 응답하는 것이 원칙입니다.", "w6"], ["Session 방식에서 쿠키에는 의미 없는 무작위 Session ID만 담기고, 사용자 정보는 서버의 세션 저장소에 있다.", "O", "세탁소 번호표처럼 sid 자체에는 정보가 없고, 서버가 메모리·Redis·DB 저장소에서 sid로 사용자 정보를 조회합니다. 그래서 즉시 로그아웃이 쉽습니다.", "w6"], ["HttpOnly 속성이 설정된 쿠키는 JavaScript의 document.cookie로 읽을 수 없다.", "O", "HttpOnly는 XSS로 세션 쿠키를 탈취하는 것을 막습니다. Secure는 HTTPS에서만 전송, SameSite는 CSRF 방어 속성입니다.", "w6"], ["SameSite=None 쿠키는 Secure 속성 없이도 정상적으로 사용할 수 있다.", "X", "SameSite=None은 모든 요청에 쿠키를 보내므로 반드시 Secure와 함께 설정해야 합니다. Secure가 없으면 쿠키가 붙지 않는 장애가 생깁니다.", "w6"], ["JWT의 Header와 Payload는 Base64URL로 인코딩만 되어 있어 누구나 디코딩해 내용을 읽을 수 있다.", "O", "JWT(JWS)는 서명만 할 뿐 암호화가 아닙니다. 그래서 Payload에 비밀번호·주민번호·성적 같은 민감 정보를 넣으면 안 됩니다.", "w6"], ["JWT의 Payload에서 role을 student에서 professor로 바꾸면, 서명이 맞지 않아 서버 검증에서 거부된다.", "O", "서명은 header.payload를 서버 키로 계산한 값이므로 내용이 바뀌면 서명이 불일치합니다. 읽을 수는 있지만 고칠 수는 없습니다(홀로그램 입장권 비유).", "w6"], ["JWT 방식은 Session 방식보다 만료 전에 특정 사용자를 즉시 로그아웃(강제 무효화)시키기 쉽다.", "X", "Session은 저장소에서 삭제하면 즉시 차단되지만, JWT는 서버가 기억하지 않으므로 만료 전에는 무효화가 어렵습니다(블랙리스트 필요). 대신 Scale-out에 유리합니다.", "w6"], ["Access Token은 짧은 수명(예: 5~15분)으로, Refresh Token은 긴 수명으로 운영하는 것이 일반적이다.", "O", "Access Token은 모든 요청에 쓰이므로 짧게 해 탈취 피해를 줄이고, Refresh Token은 재발급 endpoint에서만 쓰며 HttpOnly 쿠키·DB 기록으로 깊이 보관합니다.", "w6"], ["OAuth 2.0은 사용자의 비밀번호를 제3자 앱에 넘겨 주는 방식으로 권한을 위임한다.", "X", "OAuth 2.0에서 비밀번호는 Authorization Server(예: 구글 로그인 화면)에만 입력하고, 앱은 scope가 제한된 Access Token만 받습니다(발레파킹 키 비유).", "w6"], ["OAuth 2.0 자체는 인가(권한 위임) 프로토콜이며, '구글로 로그인'처럼 신원까지 받으려면 OpenID Connect(ID Token)를 얹는다.", "O", "OAuth는 권한 위임을 위한 표준이고, 인증(신원 확인)은 그 위에 OpenID Connect를 사용해 ID Token으로 처리합니다.", "w6"], ["API Key만으로도 요청을 보낸 사용자가 누구인지 식별할 수 있다.", "X", "API Key는 '어떤 앱·프로젝트'를 식별하는 값이지 사용자를 나타내지 않습니다. 사용자별 데이터가 있다면 세션·토큰 같은 사용자 인증이 따로 필요합니다.", "w6"], ["IDOR은 인증은 했지만 자원의 소유권 검사를 하지 않아, URL의 id만 바꾸면 남의 데이터에 접근할 수 있는 취약점이다.", "O", "예: /students/2026001/grades → 2026002로 바꾸면 남의 성적이 보이는 경우입니다. 서버에서 path의 id와 토큰의 sub를 비교하고 실패 시 403(또는 404)으로 막습니다.", "w6"], ["SQL Injection의 가장 근본적인 방어책은 따옴표 같은 위험 문자를 블랙리스트로 지우는 입력 필터링이다.", "X", "블랙리스트 필터링은 언제나 우회됩니다. 핵심은 파라미터 바인딩(Prepared Statement)·ORM으로 데이터와 명령을 구조적으로 분리하는 것입니다.", "w6"], ["HTTP 기본 모델에서 서버는 클라이언트의 요청을 받기 전에는 먼저 데이터를 보낼 수 없다.", "O", "HTTP는 Client-initiated 요청/응답 모델입니다. 게다가 클라이언트는 대부분 NAT·방화벽 뒤에 있어 서버가 먼저 연결할 수도 없으므로, 클라이언트가 연결을 열어 두는 방식이 필요합니다.", "w7"], ["Polling 주기를 3초에서 1초로 줄이면 서버 요청 수는 줄어들고 평균 감지 지연도 줄어든다.", "X", "Polling 요청률은 '사용자 수 ÷ 주기'이므로 주기를 줄이면 요청 수는 3배로 늘어납니다(1만 명 기준 3,333 → 10,000 req/s). 지연과 비용을 동시에 줄일 수 없는 것이 Polling의 한계입니다.", "w7"], ["Long Polling 서버는 대기 중인 요청이 오래 자원을 점유하므로 비동기(async)로 구현해야 한다.", "O", "스레드 하나가 요청 하나를 30초씩 붙잡는 동기 서버라면 수백 명만 접속해도 스레드가 바닥납니다.", "w7"], ["SSE(Server-Sent Events)는 하나의 연결로 클라이언트와 서버가 양방향 메시지를 주고받는 기술이다.", "X", "SSE는 서버 → 클라이언트 단방향 Push입니다. 클라이언트가 서버로 보낼 때는 별도 POST가 필요하며, 양방향(Full-duplex)은 WebSocket입니다.", "w7"], ["SSE는 Content-Type: text/event-stream을 사용하는 HTTP 응답이며, 각 이벤트는 빈 줄로 끝난다.", "O", "SSE는 새 프로토콜이 아니라 끝나지 않는 HTTP 응답입니다. 이벤트 끝의 빈 줄(\\n\\n)을 빠뜨리면 브라우저 onmessage가 호출되지 않습니다.", "w7"], ["SSE 연결이 끊겼다가 재연결될 때 브라우저는 Last-Event-ID 헤더를 자동으로 보내 이어받기를 할 수 있다.", "O", "서버가 id: 필드로 이벤트 번호를 보내면, 재연결 시 브라우저가 Last-Event-ID를 보내 그 다음 이벤트부터 누락 없이 받을 수 있습니다.", "w7"], ["SSE는 이미지 같은 바이너리 데이터를 별도 인코딩 없이 그대로 전송할 수 있다.", "X", "SSE는 UTF-8 텍스트만 전송할 수 있습니다. 텍스트 + 바이너리를 모두 보낼 수 있는 것은 WebSocket입니다.", "w7"], ["브라우저 내장 EventSource API는 Authorization 헤더를 자유롭게 지정할 수 있어 Bearer 토큰 방식과 잘 맞는다.", "X", "EventSource에는 커스텀 헤더를 지정할 수 없습니다. 같은 사이트 HttpOnly 쿠키를 쓰거나 fetch 기반 스트림으로 읽어야 합니다.", "w7"], ["LLM 답변 스트리밍은 SSE 형식을 많이 쓰지만, 질문을 POST Body로 보내야 하므로 EventSource 대신 fetch()로 스트림을 읽는 경우가 많다.", "O", "질문 1번 → 답변 스트림 1번인 단방향 구조라 SSE면 충분합니다. 다만 'SSE 형식 ≠ EventSource API'로, 수신은 fetch() + ReadableStream을 씁니다.", "w7"], ["WebSocket 핸드셰이크에 성공하면 서버는 200 OK로 응답한다.", "X", "WebSocket은 HTTP Upgrade 요청에 101 Switching Protocols로 응답하며, 그 이후 같은 TCP 연결은 더 이상 HTTP가 아닌 WebSocket Frame 통로가 됩니다.", "w7"], ["Sec-WebSocket-Accept 값은 이후 WebSocket 메시지를 암호화하는 키로 사용된다.", "X", "Sec-WebSocket-Accept는 Key + 고정 GUID를 SHA-1 후 Base64한 증명값으로, 진짜 WebSocket 서버인지 확인하는 용도일 뿐 암호화·인증이 아닙니다. 보안은 wss(TLS)와 Origin·토큰 검사로 합니다.", "w7"], ["wss://는 TLS 위에서 동작하는 WebSocket으로, 운영 환경에서는 ws:// 대신 wss://를 사용해야 한다.", "O", "ws://는 80번 평문, wss://는 443번 TLS + TCP입니다. 또 https 페이지에서 ws://로 연결하면 Mixed Content로 차단됩니다.", "w7"], ["WebSocket close code 1006은 Close Frame 없이 비정상적으로 연결이 끊겼음을 의미한다.", "O", "1000 정상 종료, 1001 떠남, 1006 비정상 끊김, 1008 정책 위반, 1009 메시지 과대, 1011 서버 내부 오류입니다. 핸드셰이크 실패 시에도 브라우저는 1006만 알려 줍니다.", "w7"], ["브라우저는 WebSocket 연결에도 CORS를 적용하므로, 서버가 따로 Origin 헤더를 검사할 필요가 없다.", "X", "브라우저는 WebSocket에 SOP·CORS를 적용하지 않습니다. 서버가 핸드셰이크 때 Origin을 허용 목록과 비교하지 않으면 Cross-Site WebSocket Hijacking(CSWSH)에 노출됩니다.", "w7"], ["재연결 시 지수 백오프에 무작위 지터(jitter)를 섞는 이유는 다수 클라이언트가 동시에 재접속하는 thundering herd를 막기 위해서다.", "O", "서버 재시작 직후 1만 명이 같은 순간 재접속하면 서버가 다시 죽을 수 있습니다. 재연결 시점을 무작위로 흩어 부하를 분산합니다.", "w7"], ["WebSocket 서버를 여러 대로 늘려도 Redis Pub/Sub 같은 backplane 없이 모든 사용자에게 메시지가 자동으로 전달된다.", "X", "연결 목록은 서버마다 메모리에 따로 있으므로(연결은 상태), A 서버의 메시지를 B 서버 사용자에게 전하려면 Redis·MQTT·Kafka 같은 Pub/Sub backplane이 필요합니다.", "w7"], ["WebRTC는 미디어 전송에 TCP를 사용하여 재전송으로 영상 품질을 보장한다.", "X", "WebRTC는 UDP 기반(SRTP·SCTP over DTLS)입니다. 영상 통화에서는 늦게 오는 정확한 데이터보다 지금의 데이터가 중요하므로 TCP 재전송 대기(HOL blocking)를 피합니다.", "w7"], ["WebRTC 표준에는 Signaling 방법이 정해져 있지 않아, 보통 WebSocket 등으로 직접 구현한다.", "O", "Signaling 서버는 SDP(Offer/Answer)와 ICE 후보를 교환하는 '소개' 역할만 하며, 그 방법은 개발자가 정합니다.", "w7"], ["STUN 서버는 P2P 직접 연결이 실패했을 때 모든 미디어 트래픽을 대신 중계한다.", "X", "STUN은 NAT 바깥 공인 주소를 알려 주는 가벼운 서버입니다. 직접 연결이 안 될 때 모든 트래픽을 중계하는 것은 TURN 서버입니다.", "w7"], ["BLE와 MQTT는 같은 계층의 기술이므로 IoT 제품에서는 둘 중 하나만 선택해야 한다.", "X", "BLE는 무선 링크(Link/PHY) 기술, MQTT는 메시지(Application) 프로토콜로 서로 다른 계층입니다. 실제로는 'BLE 센서 → 폰(Gateway) → MQTT → 서버'처럼 함께 씁니다.", "w7"], ["MQTT에서 Publisher와 Subscriber는 메시지를 주고받기 위해 서로의 IP 주소를 알아야 한다.", "X", "MQTT는 Broker 중심 Pub/Sub 구조로, 양쪽 모두 Broker에만 연결하고 Topic으로 만납니다(공간·시간·동기 분리). 구독자를 추가해도 센서 코드는 그대로입니다.", "w7"], ["MQTT 구독 패턴 inu/+/temp는 발행 토픽 inu/bldg7/301/temp를 수신한다.", "X", "+는 정확히 한 단계만 대응합니다. inu/bldg7/301/temp는 inu와 temp 사이가 두 단계이므로 수신하지 않습니다.", "w7"], ["MQTT 구독 패턴 inu/#은 inu/bldg7/301/temp처럼 inu 아래의 모든 단계 토픽을 수신한다.", "O", "#은 그 아래 모든 단계(부모 단계 자신 포함)에 대응하며, 토픽의 맨 끝에만 사용할 수 있습니다.", "w7"], ["MQTT 와일드카드 +와 #은 구독뿐 아니라 PUBLISH 토픽에도 사용할 수 있다.", "X", "와일드카드는 구독(SUBSCRIBE) 전용입니다. inu/+/temp 같은 토픽으로는 발행할 수 없습니다.", "w7"], ["MQTT QoS 1은 최소 1회 전달을 보장하지만, 수신자가 같은 메시지를 중복으로 받을 수 있다.", "O", "PUBACK을 받지 못하면 DUP=1로 재전송하므로 중복이 생길 수 있습니다. 대부분 QoS 1 + 수신 측 중복 제거(멱등 처리)로 운영하며, QoS 2가 항상 최선은 아닙니다.", "w7"], ["Retained message는 토픽별 마지막 메시지 1개를 브로커가 저장해 두었다가, 새 구독자에게 구독 즉시 전달한다.", "O", "대시보드를 켜자마자 '현재 값'을 보여 줄 때 씁니다. 오래된 값일 수 있으므로 payload에 timestamp를 넣는 것이 좋고, 빈 payload를 retain으로 발행하면 지워집니다.", "w7"], ["Last Will(LWT)은 클라이언트가 Keep Alive 초과 등으로 비정상 종료될 때 브로커가 대신 발행하며, 정상 DISCONNECT 시에는 발행되지 않는다.", "O", "CONNECT 때 등록해 두면 비정상 종료 시 브로커가 'offline' 같은 메시지를 대신 발행합니다. Keep Alive 30초라면 약 1.5배인 45초 안에 감지됩니다.", "w7"], ["MQTT에서 같은 Client ID로 두 클라이언트가 접속하면, 먼저 접속한 쪽의 연결이 끊긴다.", "O", "Client ID는 브로커 안에서 유일해야 합니다. 두 기기가 같은 ID를 쓰면 서로를 끊으며 계속 끊겼다 붙는 장애가 생깁니다.", "w7"], ["주소창에 localhost:8000을 입력하면 어느 기기에서 입력하든 내 노트북의 서버를 가리킨다.", "X", "localhost는 '입력한 그 기기 자신'을 가리킵니다. 친구 휴대폰에서 입력하면 친구 휴대폰을 가리키므로, 다른 사람이 쓰게 하려면 인터넷에서 접속 가능한 주소와 서버가 필요합니다.", "w9"], ["AWS에서 VPC는 하나의 리전에 속하고, 서브넷 하나는 하나의 AZ에 속한다.", "O", "VPC는 한 Region 안의 가상 네트워크이며, 그 안을 나눈 서브넷은 각각 하나의 Availability Zone에 배치됩니다.", "w9"], ["Availability Zone(AZ)은 서울·도쿄처럼 서로 다른 지리적 지역을 의미한다.", "X", "서울처럼 클라우드가 운영되는 지리적 지역은 Region입니다. AZ는 한 리전 안에서 장애 영향을 줄이도록 분리한 데이터센터 구역입니다.", "w9"], ["10.x.x.x, 172.16~31.x.x, 192.168.x.x는 사설 IP 범위로, 인터넷에서 직접 찾아올 수 없다.", "O", "사설 IP는 한 네트워크 안에서만 쓰는 주소(아파트 단지 안의 '101동 1203호')이고, 공인 IP는 인터넷 전체에서 유일한 주소(도로명 주소)입니다.", "w9"], ["10.0.10.0/24는 10.0.0.0/16 범위 안에 포함되는 더 작은 주소 범위이며, 10.0.10.5는 이 /24 서브넷에 속한다.", "O", "/16은 앞 16비트(10.0) 고정, /24는 앞 24비트(10.0.10) 고정입니다. 10.0.10.5는 10.0.10으로 시작하므로 앱 서브넷에 속합니다.", "w9"], ["라우팅 테이블에서 목적지가 여러 행에 해당하면 0.0.0.0/0처럼 더 넓은 범위의 경로가 우선한다.", "X", "더 구체적인(prefix가 긴) 경로가 우선합니다. DB 10.0.20.5는 10.0.0.0/16과 0.0.0.0/0에 모두 해당하지만 /16(local)이 우선합니다.", "w9"], ["Public Subnet과 Private Subnet은 라우팅 테이블에 0.0.0.0/0 → IGW 경로가 있는지 여부로 구분된다.", "O", "이름표가 아니라 라우팅 테이블의 한 줄이 차이를 만듭니다. IGW 경로가 있으면 Public, NAT 또는 경로가 없으면 Private Subnet입니다.", "w9"], ["NAT Gateway를 사용하면 외부 인터넷에서 Private Subnet의 API 서버로 새 연결을 시작할 수 있다.", "X", "NAT Gateway는 내부 서버가 밖으로 나가는(Outbound) 연결만 시작할 수 있게 하는 출구입니다. 응답은 돌아오지만 외부에서 새 연결을 시작할 수는 없습니다.", "w9"], ["로드 밸런서를 사용하면 뒤의 서버를 늘리거나 교체해도 사용자는 같은 대표 주소로 계속 접속할 수 있다.", "O", "사용자는 로드 밸런서 주소 하나만 알면 되고, 로드 밸런서가 정상인 서버들에 요청을 나눠 보냅니다.", "w9"], ["로드 밸런서는 상태 확인(health check)을 통과한 정상 서버로만 요청을 보낸다.", "O", "서버를 두 AZ에 나눠 두는 Multi-AZ 배치와 함께 쓰면 한 서버가 멈춰도 다른 서버가 요청을 받습니다. 단, DB와 외부 호출 경로의 장애 대비는 따로 설계해야 합니다.", "w9"], ["Security Group은 Stateful이므로 허용된 인바운드 연결에 대한 응답 트래픽은 별도 규칙 없이 자동으로 허용된다.", "O", "Security Group은 리소스(네트워크 인터페이스)에 적용하는 가상 방화벽이며, 허용된 연결의 응답을 자동 허용합니다.", "w9"], ["DB(PostgreSQL 5432) 보안 그룹은 관리 편의를 위해 인터넷 전체(0.0.0.0/0)에 열어 두는 것이 권장된다.", "X", "DB 포트 5432는 API 서버의 요청에만 허용해야 합니다. 예시 설계는 LB는 443(인터넷), API는 8000(LB에서만), DB는 5432(API에서만)입니다.", "w9"], ["Network ACL은 서브넷 단위로 적용되며, 규칙 번호 순으로 허용·거부를 판단하고 양방향 규칙을 모두 확인해야 한다.", "O", "Security Group은 리소스 단위·Stateful인 반면, Network ACL은 서브넷 단위이며 응답 방향 규칙도 직접 확인해야 합니다.", "w9"], ["AWS에서 /24 서브넷을 만들면 256개 IP 주소를 모두 서버에 할당할 수 있다.", "X", "/24는 2⁸ = 256개 주소이지만 AWS가 5개를 예약하므로 실제로 사용할 수 있는 주소는 251개입니다.", "w9"], ["VPC Flow Logs에는 HTTP 요청 본문(Body)까지 기록되므로 요청 내용을 분석할 수 있다.", "X", "Flow Logs에는 IP, 포트, ACCEPT/REJECT 같은 흐름 정보만 기록되고 요청 본문은 담기지 않습니다. 차단 여부를 좁히는 데 사용합니다.", "w9"]], "abbr": [["2FA", ["Two-Factor Authentication"], ["w6"], 3, "", [], 0], ["ACL", ["Access Control List"], ["w7"], 3, "누가 어떤 토픽에 읽기/쓰기를 할 수 있는지 정한 규칙 (pattern write devices/%c/#).", [], 1], ["AES", ["Advanced Encryption Standard"], ["w6"], 3, "가장 널리 쓰이는 대칭키 블록 암호. TLS에서는 AES-GCM 형태로데이터 암호화에 쓴다.", [], 0], ["API", ["Application Programming Interface"], ["w5", "w6", "w7"], 3, "프로그램끼리 기능·데이터를 주고받기 위해 약속된 인터페이스. 서버 코드자체가 아니라 팀(시스템) 사이의 경계선이다.", [10, 21, 55, 65], 1], ["BLE", ["Bluetooth Low Energy"], ["w7"], 3, "근거리(~수십 m)·저전력 무선 기술. 대부분 잠들어 있다가 짧은 간격에만 깨어 통신한다.", [77], 0], ["CA", ["Certificate Authority"], ["w6"], 3, "인증서를 발급하고 서명하는 신뢰 기관 (Let's Encrypt, DigiCert, Sectigo 등).", [36], 0], ["CORS", ["Cross-Origin Resource Sharing"], ["w5", "w6", "w7"], 3, "서버가 응답 헤더로 특정 Origin의 cross-origin 읽기를 허용해 SOP를 완화하는 메커니즘. 보안 장치가 아니라 완화 장치다.", [25, 26, 71], 1], ["CRUD", ["Create · Read · Update · Delete"], ["w5"], 3, "데이터 조작 4가지. 각각 POST · GET · PUT/PATCH · DELETE에 대응한다.", [], 0], ["CSRF", ["Cross-Site Request Forgery"], ["w5", "w6"], 3, "쿠키 자동 첨부를 악용해 사용자가 모르게 요청을 보내게 하는 공", [], 0], ["DNS", ["Domain Name System"], ["w5"], 3, "도메인 이름 → IP. 위임(Root → TLD → 권한) + 캐시(TTL)", [], 0], ["HMAC", ["Hash-based Message Authentication Code"], ["w6"], 3, "", [], 0], ["HSTS", ["HTTP Strict Transport Security"], ["w6"], 3, "Strict-Transport-Security 헤더로 “이 사이트는 일정 기간HTTPS로만 접속하라”고 브라우저에 지시. SSL Strip을 막는다.", [38], 0], ["HTTPS", ["HyperText Transfer Protocol Secure"], ["w5", "w6"], 3, "TLS로 암호화된 통로 위의 HTTP. 기본 포트 443. URL 경로·쿼리·헤더·Body가 모두 암호화된다.", [8, 35, 37, 38], 0], ["ICE", ["Interactive Connectivity Establishment"], ["w7"], 3, "가능한 주소 후보를 모아 후보 쌍을 시험하고, 성공한 경로를 고르는 절차.", [], 0], ["IDOR", ["Insecure Direct Object Reference"], ["w6"], 3, "URL·파라미터의 id만 바꿔 남의 데이터에 접근되는 취약점. 인증은 됐지만 소유권 검사가 빠진 경우.", [56], 0], ["JSON", ["JavaScript Object Notation"], ["w5", "w7"], 3, "이름–값 쌍과 배열로 데이터를 표현하는 경량 텍스트 형식. REST API의 기본 표현 형식.", [9, 16], 1], ["JWT", ["JSON Web Token"], ["w5", "w6"], 3, "header.payload.signature 세 부분을 점으로 이은 서명된 토큰. 서버는 저장소 조회 없이 서명만 검증한다. ‘홀로그램 입장권’ 비유.", [49, 50, 51], 1], ["LB", ["Load Balancer"], ["w5", "w7"], 3, "여러 서버에 요청을 나눠 주는 장치 (L4/L7)", [], 0], ["LWT", ["Last Will and Testament"], ["w7"], 3, "CONNECT 때 등록해 두면, 클라이언트가 비정상으로 사라질 때 브로커가 대신 발행하는 메시지 (예: status = offline).", [84], 1], ["MFA", ["Multi-Factor Authentication"], ["w6"], 3, "서로 다른 종류의 인증 요소를 둘 이상 조합하는 것. 비밀번호 + 보안 질문은 MFA가 아니다.", [41], 0], ["MITM", ["Man-In-The-Middle"], ["w6"], 3, "통신 중간에 끼어들어 엿보거나 바꾸는 공격. 인증서 검증으로 막는다.", [], 0], ["MQTT", ["Message Queuing Telemetry Transport"], ["w7"], 3, "TCP 위의 경량 Publish/Subscribe 메시징 프로토콜. 고정 헤더 최소 2 B. 1999년 위성 원격 감시용으로 시작.", [77, 78, 79, 80, 81, 82, 85], 1], ["NAT", ["Network Address Translation"], ["w7"], 3, "Private ↔ Public 주소 변환. 나가야 돌아온다", [], 0], ["OAuth", ["Open Authorization"], ["w5", "w6"], 3, "비밀번호를 넘기지 않고 제3자 앱에 scope가 제한된 권한을 위임하는 인가 프레임워크. ‘발레파킹 키’ 비유.", [53, 54], 0], ["OIDC", ["OpenID Connect"], ["w6"], 3, "OAuth 2.0 위에 ‘인증’을 얹은 표준. 사용자 신원을 담은 ID Token(JWT)을 함께 발급한다 (“구글로 로그인”).", [], 0], ["OTP", ["One-Time Password"], ["w6"], 3, "한 번만 쓰는 코드.", [], 0], ["P2P", ["Peer-to-Peer"], ["w7"], 3, "서버를 거치지 않고 두 단말이 직접 데이터를 주고받는 구조.", [76], 0], ["PFS", ["Perfect Forward Secrecy"], ["w6"], 3, "서버 개인키가 나중에 유출돼도 과거 트래픽은 안전", [], 0], ["QoS", ["Quality of Service"], ["w7"], 3, "MQTT 메시지가 얼마나 확실히 전달되는지의 단계 (0·1·2). 높을수록 왕복이 늘어난다.", [82], 1], ["REST", ["Representational State Transfer"], ["w5"], 3, "Roy Fielding(2000)이 웹의 확장성을 6가지 제약으로 정리한 아키텍처 스타일. 프로토콜이 아니며 HTTP 그 자체도 아니다.", [1, 2, 3, 21], 1], ["RTT", ["Round-Trip Time"], ["w5", "w6", "w7"], 3, "요청이 갔다가 응답이 돌아오는 시간. TCP 1-RTT + TLS 1.3 1-RTT 후 첫 HTTP 요청이 나간다.", [], 0], ["SDP", ["Session Description Protocol"], ["w7"], 3, "코덱·미디어 종류·암호화 지문 등 “어떻게 통화할지”를 적은 텍스트 설명서.", [], 0], ["SNI", ["Server Name Indication"], ["w6"], 3, "한 IP에 여러 도메인이 있을 때 어떤 도메인의 인증서가 필요한지ClientHello에 적어 보내는 값.", [], 0], ["SOP", ["Same-Origin Policy"], ["w5", "w7"], 3, "다른 Origin의 응답을 JS가 '읽는 것'을 막는 브라우저 규칙. 요청을 '보내는 것'은 원래 가능하다.", [], 0], ["SQLi", ["SQL Injection"], ["w6"], 3, "입력이 SQL 문법의 일부가 되어 쿼리가 바뀌는 공격 (admin' --).", [], 0], ["SSE", ["Server-Sent Events"], ["w5", "w7"], 3, "HTTP 응답을 끝내지 않고 이벤트를 텍스트로 계속 흘려보내는 서버→클라이언트단방향 Push 방식.", [61, 62, 63, 64, 66], 1], ["STUN", ["Session Traversal Utilities for NAT"], ["w7"], 3, "“밖에서 보면 너의 주소는 이것”을 알려 주는 가벼운 서버. 공인 IP:포트 확인용.", [76], 0], ["TCP", ["Transmission Control Protocol"], ["w5", "w7"], 3, "연결형 · 신뢰성 L4. 3-way handshake, Seq/ACK, 재전송, 흐름·혼잡 제어", [74], 0], ["TLS", ["Transport Layer Security"], ["w5", "w6", "w7"], 3, "TCP 위에서 기밀성·무결성·서버 인증을 제공하는 프로토콜. SSL의 후속이며 현재 1.2·1.3을 쓴다.", [30, 31, 32, 69], 0], ["TOTP", ["Time-based One-Time Password"], ["w6"], 3, "공유 비밀값 + 현재 시각(30초 단위)을 해시해 6자리 코드를 만드는 방식. 네트워크 없이 앱에서 생성된다.", [], 0], ["TURN", ["Traversal Using Relays around NAT"], ["w7"], 3, "P2P가 불가능할 때 모든 미디어를 대신 중계하는 서버. 확실하지만 대역폭 비용이크다.", [], 0], ["UDP", ["User Datagram Protocol"], ["w7"], 3, "비연결 · 비신뢰 L4. 8바이트 헤더, 생략으로 빠름 (DNS · 스트리밍 · QUIC)", [], 0], ["URI", ["Uniform Resource Identifier"], ["w5"], 3, "자원을 식별하는 문자열. URI는 '명사(자원)'를, Method는 '동사(행위)'를담당한다.", [3, 6, 8, 9, 11], 0], ["URL", ["Uniform Resource Locator"], ["w5"], 3, "scheme://host:port/path?query#fragment — host만 DNS로 감", [56], 1], ["WebRTC", ["Web Real-Time Communication"], ["w7"], 3, "브라우저 간 음성·영상·데이터를 P2P로 직접 주고받는 표준 기술. UDP 기반.", [74, 75], 0], ["WS", ["WebSocket"], ["w7"], 3, "ws는 평문(80), wss는 TLS 암호화(443). 운영에서는 반드시 wss.", [], 0], ["WSS", ["WebSocket Secure"], ["w7"], 3, "", [], 0], ["XSS", ["Cross-Site Scripting"], ["w5", "w6"], 3, "사용자 입력이 HTML에 섞여 공격자 스크립트가 다른 사용자의브라우저에서 실행되는 공격. ‘게시판의 마법 쪽지’ 비유.", [37], 0], ["AAA", ["Authentication, Authorization, Accounting"], ["w6"], 2, "", [], 0], ["ABAC", ["Attribute-Based Access Control"], ["w6"], 2, "학과·시간·위치·기기 같은 속성 조합으로 판단한다 (“학기 중, 교내망에서만 성적 입력”).", [], 0], ["AEAD", ["Authenticated Encryption with Associated Data"], ["w6"], 2, "암호화와 무결성 검증을 한 번에 하는 방식 (AES-GCM, ChaCha20-Poly1305). TLS 1.3은 AEAD만 쓴다.", [], 0], ["AuthN", ["Authentication"], ["w6"], 2, "", [], 0], ["AuthZ", ["Authorization"], ["w6"], 2, "“가진 사람이 주인”인 토큰. Authorization: Bearer <token>으로 보낸다. 훔치면 그대로 쓸 수 있다.", [], 0], ["CDN", ["Content Delivery Network"], ["w5", "w7"], 2, "사용자 가까운 곳에 콘텐츠를 캐시해 지연을 줄이는 서버망", [], 0], ["CRL", ["Certificate Revocation List"], ["w6"], 2, "폐기된 인증서 목록", [], 0], ["CSP", ["Content Security Policy"], ["w6"], 2, "허용된 출처의 스크립트·리소스만 실행·로드하도록 하는 응답 헤더. XSS 피해를 줄인다.", [], 0], ["DH", ["Diffie–Hellman"], ["w6"], 2, "", [], 0], ["ECC", ["Elliptic Curve Cryptography"], ["w6"], 2, "타원곡선 기반 공개키 암호와 서명 방식. RSA보다 짧은 키로 같은강도를 낸다 (ES256).", [], 0], ["ECDHE", ["Elliptic Curve Diffie–Hellman Ephemeral", "Elliptic Curve Diffie-Hellman Ephemeral"], ["w6"], 2, "연결마다 일회용 키를 만드는 키 교환 → Forward Secrecy", [], 0], ["ECDSA", ["Elliptic Curve Digital Signature Algorithm"], ["w6"], 2, "타원곡선 전자서명", [], 0], ["ES256", ["ECDSA Signature with SHA-256"], ["w6"], 2, "", [], 0], ["gRPC", ["gRPC Remote Procedure Call", "Google Remote Procedure Call"], ["w5"], 2, "HTTP/2 위에서 Protobuf(바이너리)로 함수를 호출하는 방식. 빠르고 타입이 강해 마이크로서비스 내부 통신에 쓴다.", [], 0], ["HATEOAS", ["Hypermedia As The Engine Of Application State"], ["w5"], 2, "응답 안에 다음에 할 수 있는 행동의 링크를 포함하는 원칙 (\"links\": {\"courses\": \"/students/10/courses\"}). 실무에서는 흔히 생략한다.", [], 0], ["HOL", ["Head-of-Line (Blocking)"], ["w7"], 2, "앞의 하나가 막혀 뒤가 전부 대기 (HTTP/2의 TCP HOL)", [], 0], ["HTML", ["HyperText Markup Language"], ["w5"], 2, "웹 페이지 문서 형식 — 과거 서버 렌더링 응답", [9], 1], ["HTTP", ["HyperText Transfer Protocol"], ["w5", "w7"], 2, "웹의 응용 계층 요청/응답 프로토콜. 시작줄 + 헤더 + 빈 줄 + 본문", [1, 4, 58, 62], 1], ["IoT", ["Internet of Things"], ["w5", "w7"], 2, "센서·액추에이터 등 사물이 네트워크로 데이터를 주고받는 시스템.", [77], 1], ["MAC", ["Message Authentication Code"], ["w6"], 2, "비밀키와 해시로 만든 ‘검증 태그’ . 키를 아는 쪽만 만들고 검증할수 있다 (JWT HS256, 웹훅 서명).", [], 0], ["mTLS", ["mutual Transport Layer Security"], ["w6", "w7"], 2, "서버뿐 아니라 클라이언트도 인증서로 신원을 증명하는 TLS. IoT·서버 간 통신에 쓴다.", [], 0], ["OAS", ["OpenAPI Specification"], ["w5"], 2, "REST API의 경로·파라미터·Schema·응답을 YAML/JSON으로 기술하는명세 표준 (현재 3.1).", [], 0], ["OCSP", ["Online Certificate Status Protocol"], ["w6"], 2, "인증서 폐기 여부 실시간 조회", [], 0], ["PKCE", ["Proof Key for Code Exchange"], ["w6"], 2, "앱이 code_verifier의 해시(code_challenge)를 먼저 보내고, 토큰 교환 때 원래 값을 보여 준다. 코드를 가로채도 토큰을 못 받는다.", [], 0], ["PKI", ["Public Key Infrastructure"], ["w6"], 2, "", [], 0], ["RBAC", ["Role-Based Access Control"], ["w6"], 2, "역할(student · professor · admin)에 권한을 묶어 판단한다.", [], 0], ["RMM", ["Richardson Maturity Model"], ["w5"], 2, "Richardson 성숙도 0~3: POX → 자원 URI → Method·상태 코드 → HATEOAS", [], 0], ["RPC", ["Remote Procedure Call"], ["w5"], 2, "원격 함수 호출 스타일 — 동사 중심 (REST와 대비)", [], 0], ["RS256", ["RSA Signature with SHA-256"], ["w6"], 2, "개인키로 서명, 공개키로 검증. 여러 서비스가 공개키만으로 독립검증할 수 있어 OAuth·OIDC에 쓰인다.", [], 0], ["RSA", ["Rivest–Shamir–Adleman"], ["w6"], 2, "큰 수의 소인수분해 어려움에 기반한 공개키 알고리즘. 인증서 서명·키에 널리 쓰인다.", [], 0], ["SAN", ["Subject Alternative Name"], ["w6"], 2, "인증서가 유효한 도메인 목록 — 접속 도메인과 일치해야 함", [], 0], ["SSL", ["Secure Sockets Layer"], ["w6"], 2, "TLS의 옛 이름·이전 버전. 모든 버전이 폐기되었지만 ‘SSL 인증서’처럼 관용적으로 남아 있다.", [38], 0], ["SSO", ["Single Sign-On"], ["w6"], 2, "한 번 로그인으로 여러 서비스를 이용하는 구조. OIDC·SAML로구현한다.", [], 0], ["WAF", ["Web Application Firewall"], ["w6"], 2, "", [], 0], ["6LoWPAN", ["IPv6 over Low-Power Wireless Personal Area Networks"], ["w7"], 1, "저전력 무선망에서 IPv6 패킷을 압축해 쓰는 기술.", [], 0], ["ASGI", ["Asynchronous Server Gateway Interface"], ["w5"], 1, "Python 비동기 웹 서버와 애플리케이션 사이의 표준 인터페이스.", [], 0], ["BCP", ["Best Current Practice"], ["w6"], 1, "", [], 0], ["CAPTCHA", ["Completely Automated Public Turing test to tell Computers and Humans Apart"], ["w6"], 1, "사람과 봇을 구분하는 테스트. 연속 실패 시 추가한다.", [], 0], ["CoAP", ["Constrained Application Protocol"], ["w7"], 1, "UDP 기반의 경량 REST 프로토콜. 헤더 4 B, Observe로 서버 Push도 가능. 초저전력 기기용.", [], 0], ["CSWSH", ["Cross-Site WebSocket Hijacking"], ["w7"], 1, "Origin을 검사하지 않는 WebSocket 서버에 공격자 페이지가 사용자의 쿠키로연결해 대화를 탈취하는 공격.", [], 0], ["DB", ["Database"], ["w5"], 1, "데이터베이스", [10, 12, 18, 22], 1], ["DoS", ["Denial of Service"], ["w7"], 1, "", [], 0], ["DTLS", ["Datagram Transport Layer Security"], ["w7"], 1, "UDP용 TLS. WebRTC에서 암호화 키 교환에 쓰이며 모든 미디어는 필수 암호화된다.", [], 0], ["FIDO", ["Fast IDentity Online"], ["w6"], 1, "기기의 개인키로 서명해 로그인하는 표준. 피싱 사이트에서는 서명이 동작하지 않는다.", [], 0], ["GATT", ["Generic Attribute Profile"], ["w7"], 1, "BLE 연결 후 데이터를 Service·Characteristic 계층으로 정리해 주고받는 규칙.", [], 0], ["GCM", ["Galois/Counter Mode"], ["w6"], 1, "", [], 0], ["GUID", ["Globally Unique Identifier"], ["w7"], 1, "", [], 0], ["HS256", ["HMAC with SHA-256"], ["w6"], 1, "하나의 비밀키로 서명·검증. 발급·검증 서버가 같은 키를 공유한다. 키는 최소 256비트 무작위 값.", [], 0], ["ISO", ["International Organization for Standardization"], ["w5"], 1, "국제표준화기구", [], 0], ["JS", ["JavaScript"], ["w5"], 1, "이름–값 쌍과 배열로 데이터를 표현하는 경량 텍스트 형식. REST API의 기본 표현 형식.", [29], 1], ["JSP", ["JavaServer Pages"], ["w5"], 1, "Java 서버 페이지 렌더링", [], 0], ["JWE", ["JSON Web Encryption"], ["w6"], 1, "", [], 0], ["JWS", ["JSON Web Signature"], ["w6"], 1, "서명만 한 JWT(일반적인 형태) / 내용까지 암호화한 JWT.", [], 0], ["KDF", ["Key Derivation Function"], ["w6"], 1, "", [], 0], ["LLM", ["Large Language Model"], ["w5", "w7"], 1, "대규모 언어 모델", [66], 0], ["LoRaWAN", ["Long Range Wide Area Network"], ["w7"], 1, "수 km~15 km, 수 kbps 이하의 초저전력 장거리 통신. 농업·계량기에 쓴다.", [], 0], ["LTE-M", ["Long Term Evolution for Machines"], ["w7"], 1, "", [], 0], ["MCU", ["Microcontroller Unit", "Multipoint Control Unit"], ["w7"], 1, "서버가 영상들을 합성해 하나로 보내는 구조. 클라이언트는 편하지만 서버 CPU부담이 크다.", [], 0], ["MIME", ["Multipurpose Internet Mail Extensions"], ["w5", "w7"], 1, "type/subtype 형태로 데이터 형식을 나타내는 이름 (application/json, multipart/form-data).", [], 0], ["NB-IoT", ["Narrowband Internet of Things"], ["w7"], 1, "이동통신망 기반 저전력 IoT 통신. 스마트 미터·물류 추적에 쓴다.", [], 0], ["ORM", ["Object-Relational Mapping"], ["w5"], 1, "DB 테이블을 객체로 다루게 해 주는 도구. SQL을 직접 쓰지 않고 조회·수정한다.", [], 0], ["OWASP", ["Open Worldwide Application Security Project"], ["w6"], 1, "웹 보안 지침을 공개하는 비영리 단체 / 가장 중요한 웹 보안 위험10가지 목록.", [], 0], ["PBKDF2", ["Password-Based Key Derivation Function 2"], ["w6"], 1, "", [], 0], ["POX", ["Plain Old XML"], ["w5"], 1, "URI 하나, POST 하나로 모든 일을 처리 (POST /api{\"action\":\"getStudent\"}). HTTP를 단순 운반 수단으로만 쓴다.", [], 0], ["RFC", ["Request for Comments"], ["w5", "w6", "w7"], 1, "인터넷 표준 문서", [], 0], ["RTC", ["Real-Time Communication"], ["w7"], 1, "", [], 0], ["SCTP", ["Stream Control Transmission Protocol"], ["w7"], 1, "DataChannel이 DTLS 위에서 쓰는 전송 프로토콜. 신뢰성·순서 보장 여부를 선택할 수 있다.", [], 0], ["SFU", ["Selective Forwarding Unit"], ["w7"], 1, "서버가 받은 스트림을 디코딩 없이 골라 전달. 업로드 1개, 다운로드 N−1개. 대부분 화상회의의 표준.", [], 0], ["SHA", ["Secure Hash Algorithm"], ["w6"], 1, "256비트 해시값을 만드는 대표 해시 함수. 파일 검증·서명에 쓰지만, 너무 빨라서 비밀번호 저장용으로는 부적합.", [42], 0], ["SHA-1", ["Secure Hash Algorithm 1"], ["w7"], 1, "256비트 해시값을 만드는 대표 해시 함수. 파일 검증·서명에 쓰지만, 너무 빨라서 비밀번호 저장용으로는 부적합.", [], 0], ["sid", ["Session ID"], ["w6"], 1, "의미 없는 긴 무작위 번호. 이 값만 있으면 그 사용자로 인정되므로 비밀번호처럼 보호한다.", [], 0], ["SPA", ["Single Page Application"], ["w5"], 1, "HTML은 한 번만 받고 이후에는 JS가 fetch()로 JSON만 받아 화면을 바꾸는 구조 (React·Vue).", [], 0], ["SQL", ["Structured Query Language"], ["w5"], 1, "DB 질의 언어", [37, 57], 1], ["SRTP", ["Secure Real-time Transport Protocol"], ["w7"], 1, "음성·영상을 암호화해 UDP로 전송하는 프로토콜.", [], 0], ["SSR", ["Server-Side Rendering"], ["w5"], 1, "서버가 템플릿과 DB로 완성된 HTML 페이지를 만들어 응답하는 구조 (PHP·JSP·Django Template). 클릭마다 페이지 전체를 새로 받는다.", [], 0], ["TTFT", ["Time To First Token"], ["w7"], 1, "LLM 답변의 첫 글자가 보이기까지의 시간. 스트리밍(SSE)으로 체감 지연을 줄인다.", [], 0], ["UI", ["User Interface"], ["w5"], 1, "사용자 화면", [21], 0], ["UUID", ["Universally Unique Identifier"], ["w7"], 1, "Service·Characteristic의 식별 번호. 표준은 16비트 축약형(0x180D)을 쓴다.", [], 0], ["WebAuthn", ["Web Authentication"], ["w6"], 1, "", [], 0], ["XHR", ["XMLHttpRequest"], ["w5"], 1, "브라우저 비동기 요청 API (fetch 이전)", [], 0], ["XML", ["eXtensible Markup Language"], ["w5"], 1, "태그 기반 데이터 형식", [], 0], ["YAML", ["YAML Ain't Markup Language"], ["w5"], 1, "들여쓰기 기반 설정·명세 형식", [], 0]]};
const FOX = D.ox;            // [statement, 'O'|'X', explanation, week]
const FA = D.abbr;           // [abbr, [full forms], [weeks], tier, meaning, [ox numbers], in final-project guide]
const WEEKS = ['w5', 'w6', 'w7', 'w9'];
const AWEEKS = ['w5', 'w6', 'w7'];   // 용어(약어)는 REST API(5주)부터, 클라우드(9주)는 출제 안 함
const WL = { w5: '5주 REST API', w6: '6주 인증·보안', w7: '7주 실시간·IoT', w9: '9주 클라우드' };
const WS = { w5: '5주', w6: '6주', w7: '7주', w9: '9주' };
const TIER = { 3: ['★★★', '핵심'], 2: ['★★', '중요'], 1: ['★', '참고'] };
const rng = () => rngFrom((Date.now() ^ (Math.random() * 1e9)) >>> 0);
const setOf = k => new Set(LS.get(k, []));
function mark(prefix, key, ok) { const W = setOf(prefix + '.wrong'), K = setOf(prefix + '.ok'); if (ok) { W.delete(key); K.add(key); } else { W.add(key); K.delete(key); } LS.set(prefix + '.wrong', [...W]); LS.set(prefix + '.ok', [...K]); }
const oxW = k => (FOX[k] || [])[3];
const abbrOfOX = n => FA.filter(a => a[5].includes(n));
const oxChip = a => (a[5].length ? `<span class="ft-ox">OX ${a[5].join('·')}번</span>` : '') + (a[6] ? '<span class="ft-ox pj">프로젝트</span>' : '');

const abNorm = s => String(s).toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]/g, '').replace(/s$/, '');
function abCheck(input, forms) {
  const a = abNorm(input); if (!a) return false;
  return forms.some(f => abNorm(f) === a || String(f).toLowerCase().replace(/[^a-z0-9]/g, '').replace(/s$/, '') === a);
}
function abHL(full, ab) {
  const s = String(full), letters = ab.replace(/[^a-z0-9]/gi, '').toLowerCase(), mk = new Set(); let pos = 0;
  const strong = j => /[A-Z0-9]/.test(s[j]) || j === 0 || /[\s\-–·:,(+/]/.test(s[j - 1]);
  for (const c of letters) {
    let j = -1;
    for (let t = pos; t < s.length; t++) if (s[t].toLowerCase() === c && strong(t)) { j = t; break; }
    if (j < 0) for (let t = pos; t < s.length; t++) if (s[t].toLowerCase() === c) { j = t; break; }
    if (j < 0) break; mk.add(j); pos = j + 1;
  }
  return [...s].map((ch, j) => mk.has(j) ? `<b class="ini">${esc(ch)}</b>` : esc(ch)).join('');
}
const abFull = r => r[1].map(f => abHL(f, r[0])).join(' <span class="cm">/</span> ');
const relChips = n => { const rel = abbrOfOX(n); return rel.length ? `<div class="ft-rel">이 문장의 약어 ${rel.map(a => `<span title="${esc(a[1].join(' / '))}"><b>${esc(a[0])}</b> = ${esc(a[1][0])}</span>`).join('')}</div>` : ''; };
const AL = FA.map((a, k) => ({ k, key: a[0], a, tier: a[3], weeks: a[2], ox: a[5].length > 0, pj: !!a[6] }));

/* ---------- OX practice (100 given questions) ---------- */
function mountOXF(host) {
  let sel = LS.get('fx.weeks', WEEKS.slice()), order = LS.get('fx.order', 'seq'), set = [], i = 0, picks = {};
  const box = document.createElement('div'); host.appendChild(box);
  function newSet(onlyWrong) {
    const W = setOf('fx.wrong'); let p = FOX.map((r, k) => k).filter(k => sel.includes(oxW(k)));
    if (onlyWrong) p = p.filter(k => W.has(k));
    set = order === 'seq' && !onlyWrong ? p : rng().shuffle(p); i = 0; picks = {}; draw();
  }
  function answer(v) { const k = set[i]; if (k == null || picks[k]) return; picks[k] = v; mark('fx', k, FOX[k][1] === v); draw(); }
  function draw() {
    const W = setOf('fx.wrong'), K = setOf('fx.ok'), done = set.filter(k => picks[k]), right = done.filter(k => picks[k] === FOX[k][1]).length;
    let h = `<div class="lab oxq"><div class="lab-head"><span class="tag">OX 100</span>교수님이 준 기말 예상 OX — 시험에 그대로 나온다 · 해설은 자료 원문</div>
<div class="lab-ctl">${WEEKS.map(w => `<div class="ctl tog"><input type="checkbox" id="fx-${w}" ${sel.includes(w) ? 'checked' : ''}><label for="fx-${w}">${WS[w]} (${FOX.filter(r => r[3] === w).length})</label></div>`).join('')}
<div class="abseg">${[['seq', '번호순'], ['mix', '섞기']].map(([m, l]) => `<button class="btn sm ${order === m ? 'pri' : ''}" data-order="${m}">${l}</button>`).join('')}</div>
<button class="btn" data-new>처음부터</button><button class="btn" data-wrong ${W.size ? '' : 'disabled'}>틀린 것만 (${W.size})</button></div><div class="lab-out">
<div class="ab-prog one"><div class="ab-tier t3"><span>맞힌 문항</span><div class="oxprog"><i style="width:${K.size}%"></i></div><b class="mono">${K.size}/100</b></div></div>`;
    if (!set.length) h += '<p>선택한 범위에 문항이 없다.</p>';
    else if (i < set.length) {
      const k = set[i], r = FOX[k], p = picks[k];
      h += `<div class="oxbar"><div class="oxprog"><i style="width:${done.length / set.length * 100}%"></i></div><span class="mono">${i + 1} / ${set.length} · 정답 ${right}</span></div>
<div class="oxcard"><div class="oxmeta"><b class="mono">문제 ${k + 1}</b> · ${WL[r[3]]}${W.has(k) && !p ? ' · <b style="color:var(--bad)">지난번에 틀림</b>' : ''}</div><div class="oxq-t">${esc(r[0])}</div>
<div class="oxbtn"><button data-ox="O" class="o ${p ? (r[1] === 'O' ? 'right' : p === 'O' ? 'wrong' : 'dim') : ''}" ${p ? 'disabled' : ''}>O</button><button data-ox="X" class="x ${p ? (r[1] === 'X' ? 'right' : p === 'X' ? 'wrong' : 'dim') : ''}" ${p ? 'disabled' : ''}>X</button></div>`;
      if (p) h += `<div class="model"><div class="mh">${p === r[1] ? '⭕ 정답' : '❌ 오답'} — 정답은 ${r[1]}</div>${esc(r[2])}${relChips(k + 1)}</div><div style="margin-top:12px"><button class="btn pri" data-next>${i + 1 < set.length ? '다음 ▶ (Enter)' : '결과 ▶'}</button></div>`;
      h += '</div>';
    } else {
      const wr = set.filter(k => picks[k] && picks[k] !== FOX[k][1]);
      h += `<div class="big">${right} / ${done.length}</div><p class="cm">${WEEKS.filter(w => set.some(k => oxW(k) === w)).map(w => { const a = set.filter(k => oxW(k) === w && picks[k]); return `${WS[w]} ${a.filter(k => picks[k] === FOX[k][1]).length}/${a.length}`; }).join(' · ')}</p>`;
      if (wr.length) h += `<div class="oxrev">${wr.map(k => `<div><div class="oxq-t" style="font-size:15.5px"><b class="mono">${k + 1}.</b> ${esc(FOX[k][0])} <b class="mono">→ ${FOX[k][1]}</b></div><div class="cm" style="font-size:14px">${esc(FOX[k][2])}</div></div>`).join('')}</div>`;
      h += `<div style="margin-top:10px;display:flex;gap:8px"><button class="btn pri" data-new>다시</button>${wr.length ? '<button class="btn" data-wrong>틀린 것만</button>' : ''}</div>`;
    }
    box.innerHTML = h + '</div></div>';
    const rd = () => { sel = WEEKS.filter(w => box.querySelector('#fx-' + w).checked); if (!sel.length) sel = WEEKS.slice(); LS.set('fx.weeks', sel); };
    box.querySelectorAll('.lab-ctl input').forEach(c => c.onchange = () => { rd(); newSet(false); });
    box.querySelectorAll('[data-order]').forEach(b => b.onclick = () => { order = b.dataset.order; LS.set('fx.order', order); rd(); newSet(false); });
    box.querySelectorAll('[data-new]').forEach(b => b.onclick = () => { rd(); newSet(false); });
    box.querySelectorAll('[data-wrong]').forEach(b => b.onclick = () => { rd(); newSet(true); });
    box.querySelectorAll('[data-ox]').forEach(b => b.onclick = () => answer(b.dataset.ox));
    const nx = box.querySelector('[data-next]'); if (nx) nx.onclick = () => { i++; draw(); };
  }
  document.addEventListener('keydown', e => {
    if (!box.isConnected || i >= set.length || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    const r = box.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const k = e.key.toLowerCase();
    if (!picks[set[i]] && (k === 'o' || k === '0')) { answer('O'); e.preventDefault(); }
    else if (!picks[set[i]] && k === 'x') { answer('X'); e.preventDefault(); }
    else if (picks[set[i]] && (k === 'enter' || k === 'arrowright')) { i++; draw(); e.preventDefault(); }
  });
  newSet(false);
}

/* ---------- OX answer sheet ---------- */
function mountKeyF(host) {
  let f = 'all', cur = -1;
  const box = document.createElement('div'); host.appendChild(box);
  function draw() {
    const W = setOf('fx.wrong'), show = FOX.map((r, k) => k).filter(k => f === 'all' || (f === 'O' || f === 'X' ? FOX[k][1] === f : f === 'wrong' ? W.has(k) : oxW(k) === f));
    let h = `<div class="lab"><div class="lab-head"><span class="tag">정답표</span>번호를 누르면 문제 · 해설 · 문장 속 약어</div><div class="lab-ctl"><div class="ctl"><label for="fk-f">보기</label><select id="fk-f">${[['all', '전체 100'], ['O', '정답 O만'], ['X', '정답 X만'], ['wrong', '내가 틀린 것'], ...WEEKS.map(w => [w, WL[w]])].map(([v, l]) => `<option value="${v}" ${f === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div><span class="mono cm" style="margin-left:auto">O ${FOX.filter(r => r[1] === 'O').length} · X ${FOX.filter(r => r[1] === 'X').length}${W.size ? ` · 내 오답 ${W.size}` : ''}</span></div><div class="lab-out">`;
    h += `<div class="qkey">${show.map(k => `<button data-k="${k}" class="${FOX[k][1] === 'O' ? 'o' : 'x'}${k === cur ? ' cur' : ''}${W.has(k) ? ' wr' : ''}"><span>${k + 1}</span><b>${FOX[k][1]}</b></button>`).join('') || '<p class="cm">해당 문항이 없다.</p>'}</div>`;
    if (cur >= 0) { const r = FOX[cur]; h += `<div class="model"><div class="mh">문제 ${cur + 1} · ${WL[r[3]]} — 정답 ${r[1]}</div><div class="oxq-t" style="font-size:16px;margin-bottom:6px">${esc(r[0])}</div>${esc(r[2])}${relChips(cur + 1)}</div>`; }
    else h += `<p class="cm" style="margin:10px 0 0;font-size:13.5px">빨간 테두리 = 이 브라우저에서 틀린 적 있는 문항. 문제 1~29는 5주, 30~57은 6주, 58~85는 7주, 86~100은 9주 내용이다.</p>`;
    box.innerHTML = h + '</div></div>';
    box.querySelector('#fk-f').onchange = e => { f = e.target.value; cur = -1; draw(); };
    box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { cur = cur === +b.dataset.k ? -1 : +b.dataset.k; draw(); });
  }
  draw();
}

/* ---------- Abbreviation → full name ---------- */
function mountAbbrF(host) {
  let tiers = LS.get('fa.tiers', [3]), sel = LS.get('fa.weeks', AWEEKS.slice()).filter(w => AWEEKS.includes(w)), mode = LS.get('fa.mode', 'learn'), only = LS.get('fa.only', ''), deck = [], i = 0, st = [], hide = true;
  if (!sel.length) sel = AWEEKS.slice();
  if (!['learn', 'write', 'table'].includes(mode)) mode = 'learn';
  const box = document.createElement('div'); host.appendChild(box);
  const inScope = r => tiers.includes(r.tier) && r.weeks.some(w => sel.includes(w)) && (only !== 'ox' || r.ox) && (only !== 'pj' || r.pj);
  function newDeck(onlyWrong) {
    const W = setOf('fa.wrong'), K = setOf('fa.ok'), R = rng(); let p = AL.filter(inScope); if (onlyWrong) p = p.filter(r => W.has(r.key));
    const rank = r => (W.has(r.key) ? 0 : K.has(r.key) ? 2 : 1) * 10 + (3 - r.tier) * 2 + (r.ox || r.pj ? 0 : 1);
    deck = R.shuffle(p).sort((a, b) => rank(a) - rank(b)); st = deck.map(() => ({ v: '', ok: null, open: false })); i = 0; draw();
  }
  function progress(K) {
    return `<div class="ab-prog">${[3, 2, 1].map(t => { const a = AL.filter(r => r.tier === t), k = a.filter(r => K.has(r.key)).length; return `<div class="ab-tier t${t}"><span>${TIER[t][0]} ${TIER[t][1]}</span><div class="oxprog"><i style="width:${a.length ? k / a.length * 100 : 0}%"></i></div><b class="mono">${k}/${a.length}</b></div>`; }).join('')}</div>`;
  }
  function draw() {
    const W = setOf('fa.wrong'), K = setOf('fa.ok');
    let h = `<div class="lab oxq"><div class="lab-head"><span class="tag">약어</span>5·6·7주 용어표에 실린 약어 ${FA.length}개 → 영문 원래 이름 · 9주(클라우드)는 출제 안 함 · ★★★ 핵심과 OX · 프로젝트에 나온 약어부터</div>
<div class="lab-ctl">${[3, 2, 1].map(t => `<div class="ctl tog"><input type="checkbox" id="fa-t${t}" ${tiers.includes(t) ? 'checked' : ''}><label for="fa-t${t}">${TIER[t][0]} ${TIER[t][1]} (${AL.filter(r => r.tier === t).length})</label></div>`).join('')}
<div class="ctl"><label for="fa-wk">주차</label><select id="fa-wk"><option value="all">전체</option>${AWEEKS.map(w => `<option value="${w}" ${sel.length === 1 && sel[0] === w ? 'selected' : ''}>${WL[w]}</option>`).join('')}</select></div>
<div class="ctl"><label for="fa-only">좁히기</label><select id="fa-only">${[['', '좁히지 않음'], ['ox', `OX에 나온 약어만 (${AL.filter(r => r.ox).length})`], ['pj', `기말 프로젝트에 나온 약어만 (${AL.filter(r => r.pj).length})`]].map(([v, l]) => `<option value="${v}" ${only === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
<div class="abseg">${[['learn', '외우기'], ['write', '쓰기 시험'], ['table', '한눈에 표']].map(([m, l]) => `<button class="btn sm ${mode === m ? 'pri' : ''}" data-mode="${m}">${l}</button>`).join('')}</div>
<button class="btn" data-new>섞기</button><button class="btn" data-wrong ${W.size ? '' : 'disabled'}>틀린 것만 (${W.size})</button></div><div class="lab-out">${progress(K)}`;
    if (mode === 'table') {
      const list = AL.filter(inScope);
      h += `<div style="display:flex;gap:8px;align-items:center;margin:0 0 8px"><button class="btn sm" data-hide>${hide ? '원래 이름 보이기' : '원래 이름 가리기'}</button><span class="cm" style="font-size:13px">${list.length}개${hide ? ' · 가려진 칸을 누르면 하나씩 보인다' : ''}</span></div>`;
      h += `<div class="ft-scroll">` + [3, 2, 1].filter(t => list.some(r => r.tier === t)).map(t => `<h4 class="ab-th t${t}">${TIER[t][0]} ${TIER[t][1]}</h4><div class="ab-tbl">${list.filter(r => r.tier === t).map(r => `<div class="${W.has(r.key) ? 'wr' : K.has(r.key) ? 'kn' : ''}"><b class="mono">${esc(r.key)}</b><div><div class="ab-full ${hide ? 'veil' : ''}" data-veil>${abFull(r.a)}</div><div class="ab-mean">${esc(r.a[4])} ${oxChip(r.a)}</div></div></div>`).join('')}</div>`).join('') + '</div>' + (list.length ? '' : '<p>선택한 범위에 약어가 없다.</p>');
    } else if (!deck.length) h += '<p>선택한 범위에 약어가 없다. 중요도나 주차를 넓혀 보자.</p>';
    else if (i < deck.length) {
      const r = deck[i], s = st[i];
      h += `<div class="oxbar"><div class="oxprog"><i style="width:${i / deck.length * 100}%"></i></div><span class="mono">${i + 1} / ${deck.length}</span></div>
<div class="oxcard"><div class="oxmeta"><span class="ab-badge t${r.tier}">${TIER[r.tier][0]} ${TIER[r.tier][1]}</span> ${r.weeks.map(w => WS[w]).join(', ')} ${oxChip(r.a)}${W.has(r.key) && s.ok == null ? ' · <b style="color:var(--bad)">지난번에 틀림</b>' : ''}</div><div class="ab-big mono">${esc(r.key)}</div>`;
      const card = `<div class="ab-full big">${abFull(r.a)}</div><div class="ab-mean">${esc(r.a[4])}</div>`;
      if (mode === 'learn') {
        if (!s.open) h += `<p class="cm" style="margin:0 0 10px;font-size:14px">원래 이름을 머릿속으로 말해 본 뒤 펼친다.</p><button class="btn pri" data-open>펼치기 (Space)</button>`;
        else h += card + (s.ok == null ? `<div class="ab-self"><button class="btn ok" data-self="1">알았다 ✓ (1)</button><button class="btn no" data-self="0">헷갈렸다 ✗ (2)</button></div>` : `<div style="margin-top:10px"><button class="btn pri" data-next>다음 ▶</button></div>`);
      } else {
        h += `<input type="text" class="ab-in" data-in value="${esc(s.v)}" ${s.ok != null ? 'disabled' : ''} autocomplete="off" spellcheck="false" placeholder="원래 이름을 영어로 · Enter로 채점">`;
        if (s.ok != null) h += `<div class="model"><div class="mh">${s.ok ? '⭕ 정답' : '❌ 오답'}${!s.ok ? ' <button class="btn sm" data-ov>맞은 걸로</button>' : ''}</div>${card}</div><div style="margin-top:10px"><button class="btn pri" data-next>다음 ▶</button></div>`;
        else h += `<div style="margin-top:10px;display:flex;gap:8px"><button class="btn pri" data-chk>채점</button><button class="btn" data-skip>모르겠다</button></div>`;
      }
      h += '</div>';
    } else { const ok = st.filter(s => s.ok).length; h += `<div class="big">${ok} / ${deck.length}</div><p>${deck.length - ok ? `틀린 ${deck.length - ok}개는 다음 판에 맨 앞에 나온다.` : '이 범위는 전부 외웠다. ★★로 넓혀 보자.'}</p><button class="btn pri" data-new>다시 섞기</button>`; }
    box.innerHTML = h + '</div></div>';
    const rd = () => { tiers = [3, 2, 1].filter(t => box.querySelector('#fa-t' + t).checked); if (!tiers.length) tiers = [3]; const v = box.querySelector('#fa-wk').value; sel = v === 'all' ? AWEEKS.slice() : [v]; only = box.querySelector('#fa-only').value; LS.set('fa.tiers', tiers); LS.set('fa.weeks', sel); LS.set('fa.only', only); };
    box.querySelectorAll('.lab-ctl input, .lab-ctl select').forEach(c => c.onchange = () => { rd(); newDeck(false); });
    box.querySelectorAll('[data-new]').forEach(b => b.onclick = () => { rd(); newDeck(false); });
    box.querySelector('[data-wrong]').onclick = () => { rd(); if (mode === 'table') mode = 'learn'; newDeck(true); };
    box.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; LS.set('fa.mode', mode); rd(); newDeck(false); });
    const hb = box.querySelector('[data-hide]'); if (hb) hb.onclick = () => { hide = !hide; draw(); };
    box.querySelectorAll('[data-veil]').forEach(v => v.onclick = () => v.classList.remove('veil'));
    const next = () => { i++; draw(); const n = box.querySelector('[data-in]') || box.querySelector('[data-open]'); if (n) n.focus({ preventScroll: true }); };
    const op = box.querySelector('[data-open]'); if (op) op.onclick = () => { st[i].open = true; draw(); };
    box.querySelectorAll('[data-self]').forEach(b => b.onclick = () => res(b.dataset.self === '1'));
    const inp = box.querySelector('[data-in]');
    if (inp) { inp.oninput = () => st[i].v = inp.value; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (st[i].ok == null) res(abCheck(inp.value, deck[i].a[1])); } }; }
    const c = box.querySelector('[data-chk]'); if (c) c.onclick = () => res(abCheck(inp.value, deck[i].a[1]));
    const sk = box.querySelector('[data-skip]'); if (sk) sk.onclick = () => res(false);
    const ov = box.querySelector('[data-ov]'); if (ov) ov.onclick = () => res(true);
    const nx = box.querySelector('[data-next]'); if (nx) nx.onclick = next;
    box._next = next;
  }
  function res(ok) { st[i].ok = ok; mark('fa', deck[i].key, ok); draw(); const n = box.querySelector('[data-next]'); if (n) n.focus({ preventScroll: true }); }
  document.addEventListener('keydown', e => {
    if (!box.isConnected || mode !== 'learn' || i >= deck.length || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    const r = box.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const s = st[i];
    if (!s.open && (e.key === ' ' || e.key === 'Enter')) { s.open = true; draw(); e.preventDefault(); }
    else if (s.open && s.ok == null && (e.key === '1' || e.key === '2')) { res(e.key === '1'); e.preventDefault(); }
    else if (s.ok != null && (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === ' ')) { box._next(); e.preventDefault(); }
  });
  newDeck(false);
}

/* ---------- Essay: explain the final project (highest points) ---------- */
const ESSAY_Q = '기말 프로젝트가 무엇을 위한 것이고, 무엇을 해야 하는지 전반적으로 설명하시오.';
const K = (label, re) => [label, re];
const EP = [
  { h: '① 목적', hint: '무엇을 · 왜', kw: [
    K('스마트 캠퍼스 IoT', /스마트\s*캠퍼스|IoT/i), K('수집 · 저장', /수집|저장/), K('경보 · 제어', /경보|제어/),
    K('docker compose', /docker|도커|compose|컴포즈/i), K('장애 원인 계층 진단', /계층|진단|장애|고장/)] },
  { h: '② 구성 · 선택 이유', hint: '기술마다 역할과 왜', kw: [
    K('MQTT', /MQTT/i), K('발행/구독 — 기기와 앱 분리', /발행.?구독|pub.?sub|분리|몰라도/i), K('브로커', /mosquitto|브로커|broker/i),
    K('FastAPI', /FastAPI/i), K('비동기 — 수신·저장과 제공을 한 서버에서', /비동기|async|백그라운드|한\s*(서버|프로세스)/i), K('저장 경로 / 조회·화면 경로 분리', /경로|라우터|REST|API/i),
    K('DB', /DB|데이터베이스|SQL/i), K('대시보드', /대시보드|dashboard|화면/i), K('SSE — 서버→브라우저 단방향', /SSE|단방향|폴링/i)] },
  { h: '③ 할 일', hint: '저장 · 상태 · 경보 · 명령', kw: [
    K('검증', /검증|깨진/), K('중복 제거', /중복/), K('LWT · stale', /LWT|stale/i), K('구간당 경보 1건', /구간/), K('명령 ack · 멱등성', /ack|멱등|Idempotency/i)] },
  { h: '④ 권한 (JWT)', hint: '왜 JWT, 어떻게 나누나', kw: [
    K('JWT', /JWT|토큰/i), K('서버 서명 → 위조 불가', /서명|위조/), K('role 을 토큰에', /role|역할|클레임|claim/i),
    K('세션 저장 없이 요청마다 검증', /세션|stateless|무상태|매\s*요청|요청마다/), K('viewer / manager · 403', /viewer|manager|403/i)] },
  { h: '⑤ 평가', hint: '점수 구조', kw: [
    K('고장 주입', /고장\s*주입|고장|fault/i), K('자동 채점 70', /자동\s*채점|채점기|70/), K('설계 문서 30', /설계\s*문서|보고서|30/)] },
  { h: '⑥ 순서', hint: '여유 있으면 한 줄', opt: true, kw: [
    K('키트 clone', /키트|kit|clone|클론/i), K('sim.yaml 학번', /sim\.yaml|학번/i), K('깃 push 후 채점', /깃|git|push|푸시/i)] },
];
// 시험지에 손으로 쓸 답안 — [[ ]] 는 꼭 들어가야 할 핵심어 (빈칸 연습에 쓴다)
const PAPER = [
  ['① 목적', '[[스마트 캠퍼스 IoT]] 데이터를 [[수집 · 저장]] · [[경보]] · [[제어]]하는 서비스를 [[docker compose]]로 직접 구현 → 장애 시 원인 [[계층]]을 진단하는 능력'],
  ['② 구성 · 이유', '센서 —[[MQTT]]→ [[브로커]]: [[발행/구독]]이라 기기와 앱이 서로 몰라도 되는 가벼운 IoT 통신<br>[[FastAPI]] 앱: [[비동기]]라 MQTT 수신 → 검증 → [[DB]] 저장(쓰기 경로)과 REST API · 화면 제공(읽기 경로)을 한 서버에서 나눠 처리<br>[[대시보드]]는 [[SSE]]: 서버 → 브라우저 [[단방향]]이면 충분해 폴링보다 가볍게 실시간'],
  ['③ 할 일', '[[검증]] · [[중복 제거]] 후 모든 데이터 저장, [[LWT]](끊김) · [[stale]](무소식)으로 상태, [[구간당 경보 1건]], 명령은 응답 없는 발행/구독이라 [[ack]] · [[멱등성]]으로 확인'],
  ['④ 권한', '[[JWT]]: 서버가 [[서명]]해 [[role]]을 담은 토큰 → 위조 불가, [[세션]] 저장 없이 요청마다 검증 → role 이 [[viewer]]면 제어 요청 [[403]]'],
  ['⑤ 평가', '[[고장 주입]] [[자동 채점 70]] + [[설계 문서 30]]'],
  ['⑥ 순서', '(여유 있으면) 키트 clone → sim.yaml 에 학번 → mosquitto · sim · app 컨테이너 → app 개발 → 깃 push 후 채점'],
];
// 같은 내용을 줄글로 — 여섯 문장
const PROSE = '기말 프로젝트는 스마트 캠퍼스 IoT 센서 데이터를 수집·저장하고 이상 시 경보, 환기장치 제어까지 하는 서비스를 docker compose로 직접 구현해, 장애가 나면 원인 계층을 진단하는 능력을 기르는 것이 목적이다. 센서는 발행/구독 방식의 가벼운 MQTT로 브로커에 보내므로 기기와 앱이 서로를 몰라도 되고, FastAPI 앱은 비동기로 MQTT 수신·검증·DB 저장(쓰기 경로)을 백그라운드에서 처리하면서 같은 서버에서 REST API와 대시보드 화면(읽기 경로)을 제공한다. 대시보드는 서버에서 브라우저로 가는 단방향이면 충분하므로 폴링보다 가벼운 SSE로 실시간 값을 받는다. 앱은 검증과 중복 제거를 거쳐 모든 데이터를 저장하고, LWT와 stale로 기기 상태를, 구간당 1건으로 경보를 판정하며, 응답이 없는 발행/구독 위에서 명령은 ack와 멱등성으로 확인한다. 권한은 서버가 서명한 JWT에 role을 담아 위조할 수 없고 세션 저장 없이 요청마다 검증되므로, role이 viewer인 제어 요청은 403으로 거부한다. 평가는 고장을 주입하는 자동 채점 70점과 설계 문서 30점이다.';
const paperLine = (t, blank) => esc(t).replace(/&lt;br&gt;/g, '<br>').replace(/\[\[(.+?)\]\]/g, (m, w) => blank ? `<button class="es-blank" data-w="${w}">${'＿'.repeat(Math.min(6, Math.max(2, Math.ceil(w.length / 2))))}</button>` : `<b>${w}</b>`);
const paperHTML = blank => `<div class="es-paper">${PAPER.map(([h, t]) => `<div><b class="es-mh">${h}</b><span>${paperLine(t, blank)}</span></div>`).join('')}</div>`;
const proseHTML = () => `<div class="es-prose"><b class="es-mh">줄글 버전 (6문장)</b><p>${esc(PROSE)}</p></div>`;
const MODEL_FULL = [
  ['① 목적', '센서 시뮬레이터가 보내는 <b>스마트 캠퍼스 IoT</b> 데이터를 <b>수집 · 저장</b>하고, 이상을 <b>경보</b>하고, 환기장치를 <b>제어</b>하는 서비스를 한 명이 설계 · 구현 · 진단하는 개인 프로젝트다. 클라우드 없이 노트북의 <b>docker compose</b> 하나로 기기 → 브로커 → 백엔드 → DB → 웹을 모두 만든다. compose 를 쓰는 이유는 명령 하나로 같은 구성을 어디서나 재현할 수 있고, 컨테이너끼리 IP 대신 <b>서비스 이름</b>으로 찾으며, 밖에는 앱 포트 하나만 열어 공격 면을 줄일 수 있기 때문이다. 핵심은 “돌아가는가”보다 각 구간을 설명하고 <b>고장이 나면 어느 계층</b>인지 좁혀 고치는 능력이다.'],
  ['② MQTT · 브로커 — 왜, 무슨 역할', '센서는 <b>MQTT</b>로 Mosquitto <b>브로커</b>에 발행한다. MQTT 는 헤더가 작고 연결 하나를 오래 유지하는 <b>발행/구독</b> 방식이라, 작은 기기가 자주 보내기에 HTTP 보다 가볍다. 발행자와 구독자가 서로의 주소를 몰라도 되므로 기기를 늘리거나 앱을 다시 띄워도 서로 영향이 없다(<b>느슨한 결합</b>). 토픽을 <code>prefix/방/종류/기기</code> 계층으로 두면 앱은 <code>+</code> 와일드카드 한 줄로 전체를 구독하고, 방 이름을 코드에 적지 않아도 된다. 자주 오는 측정값은 QoS 0, 명령 · 문 상태처럼 놓치면 안 되는 것은 QoS 1, 끊김은 <b>LWT</b>(브로커가 대신 보내는 유언), 마지막 상태는 retain 으로 다룬다. 브로커는 익명을 막고 계정 + <b>ACL</b>로 “누가 어떤 토픽을 읽고 쓸 수 있는지”를 제한한다.'],
  ['② FastAPI — 저장 경로와 시각화 경로를 어떻게 나누나', '<b>FastAPI</b> 는 <b>비동기(asyncio)</b> 웹 프레임워크라, 한 프로세스 안에서 수천 건의 MQTT 메시지 처리와 여러 브라우저의 SSE 연결 유지를 동시에 해낼 수 있다. 그래서 앱 하나가 두 경로를 나눠 맡는다. <b>쓰기 경로</b>: 시작할 때(lifespan) 띄운 백그라운드 작업이 MQTT 를 구독해 메시지를 큐에 넣고 → 검증 → 중복 제거 → DB 저장 → 상태 · 경보 판정까지 한다(HTTP 요청과 무관). <b>읽기 · 시각화 경로</b>: <code>/api/v1/…</code> 라우터가 DB 를 조회해 JSON 을 돌려주고, <code>/events</code> 는 SSE 로 새 값을 밀어 주며, <code>/</code> 에는 대시보드 정적 파일을 얹는다. 브라우저는 브로커에 직접 붙지 않고 <b>앱만 거치므로</b> 인증 · 검증을 한곳에서 지킬 수 있다. 덤으로 요청 형식 검사(틀리면 422)와 <code>Depends</code> 로 인증 · 권한 검사를 경로마다 붙이기 쉽다.'],
  ['② DB · SSE — 왜', '<b>DB</b>(SQLite)는 앱이 다시 시작돼도 기록이 남게 하고, <code>(device_id, seq)</code> <b>기본 키</b>로 같은 메시지가 두 번 저장되는 것을 DB 차원에서 막는다. 과제가 허락하는 “간단한 DB” 라 파일 하나로 충분하고, WAL 모드로 쓰는 중에도 읽을 수 있다. 대시보드는 서버 → 브라우저 <b>단방향</b> 갱신만 필요하므로(명령은 따로 POST) 양방향인 WebSocket 보다 단순하고, 몇 초마다 묻는 폴링보다 빠르고 가벼운 <b>SSE</b>를 쓴다. 일반 HTTP 라 프록시 · 인증을 그대로 쓰고, 끊기면 브라우저가 알아서 다시 붙는다.'],
  ['③ 할 일 — 무엇을, 왜', '깨진 · 범위 밖 메시지는 <b>검증</b>에서 버리고, 같은 seq 는 <b>중복 제거</b>해 화면에 보이든 안 보이든 <b>모든 센서 데이터</b>를 저장한다(쓰레기 값이 경보 · 그래프를 오염시키지 않게). 기기 상태는 두 가지로 본다: 소켓이 갑자기 끊기면 브로커의 <b>LWT</b>로 offline, 연결은 살아 있는데 소식만 끊기면(LWT 가 안 옴) 마지막 수신 후 30초가 지나 <b>stale</b>. 경보는 조건이 이어지는 <b>구간 하나에 1건</b>만 내 같은 사건으로 알림이 쏟아지지 않게 한다. 환기장치 명령은 발행/구독에 “응답” 이 없으므로 <b>cmd_id</b>로 요청과 <b>ack</b>를 짝짓고, ack 가 없으면 기기 데이터의 state 로 확인해 15초 안에 답한다. 재시도해도 두 번 실행되지 않도록 <b>Idempotency-Key</b>(멱등성)를 쓴다.'],
  ['④ 권한 — 왜 JWT, 어떻게 나누나', '로그인하면 서버가 <code>{sub, role, exp}</code> 를 담은 <b>JWT</b>를 비밀 키로 <b>서명</b>해 준다. 브라우저는 이후 요청마다 <code>Authorization: Bearer</code> 로 토큰을 보내고, 서버는 서명만 확인하면 되므로 <b>세션 저장소 없이(stateless)</b> 누가 어떤 <b>role</b> 인지 알 수 있다. 토큰 내용을 바꾸면 서명이 맞지 않아 <b>위조할 수 없고</b>, exp 로 수명도 제한된다. 그래서 role 하나로 권한을 나눈다: 조회 경로는 viewer 이상이면 통과, 제어 경로(<code>POST …/commands</code>)는 <code>require_manager</code> 가 role 을 확인해 <b>viewer 면 403</b>. 토큰이 없거나 틀리면 401(누군지 모름), 누군지는 알지만 권한이 없으면 403 으로 구분한다. EventSource 는 헤더를 못 붙여 SSE 는 <code>?token=</code> 으로 같은 토큰을 쓴다.'],
  ['⑤ 평가', '<b>자동 채점 70 + 설계 문서 30</b>. 채점기는 브로커를 따로 구독해 원본을 기록하고, 끊김 · 멈춤 · 중복 · 깨진 메시지 · 폭주 · 이상치 · ack 없음 같은 <b>고장을 주입</b>한 뒤 내 API 를 저장률 · 감지 시간 · 경보 F1 · SSE 지연 같은 숫자로 잰다. 실제 채점은 방 이름 · 정원 · 시점이 바뀌므로 하드코딩하면 안 되고, 자가 채점은 <b>깃에 올린 저장소의 clone 사본</b>으로 한다. 설계 문서에는 아키텍처 · 신뢰성 설계 · <b>설계 선택(고른 것 · 대안 · 버린 이유)</b> · 리포트 해석과 UI 캡처가 들어간다.'],
  ['⑥ 순서', 'docker · git · python 3.10 이상 확인 → network-final-kit clone → sim.yaml 에 학번 → mosquitto · sim · app 컨테이너 → 내 저장소의 app 디렉토리에서 API + DB + 대시보드 개발 → 깃 push 후 공개 채점 → W16 제출.'],
];
const TECH = T(['기술', '역할', '왜 이걸 쓰나', '대안과 비교'], [
  ['<b>MQTT</b> + Mosquitto', '센서 → 앱, 앱 → 환기장치 전달', '가벼운 발행/구독 — 기기와 앱이 서로 몰라도 됨 · 토픽 와일드카드 · QoS · LWT · retain', 'HTTP 로 기기가 직접 POST 하면 연결 비용이 크고 앱 주소에 묶인다'],
  ['<b>FastAPI</b>', '쓰기 경로(MQTT → 검증 → DB)와 읽기 경로(REST · SSE · 화면)를 한 서버에서', '비동기라 MQTT 처리와 SSE 연결을 동시에 · 형식 검사(422) · Depends 로 인증', '동기 서버는 SSE 연결마다 스레드가 묶인다'],
  ['<b>DB</b> (SQLite)', '측정값 · 경보 · 명령 기록', '재시작해도 남음 · 기본 키로 중복 차단 · 파일 하나라 간단', '메모리만 쓰면 재시작 때 사라지고 중복을 직접 막아야 한다'],
  ['<b>SSE</b>', '새 값 · 경보 · 상태를 브라우저로', '서버 → 브라우저 단방향이면 충분 · 일반 HTTP · 자동 재연결', '폴링은 늦고 요청이 많다, WebSocket 은 양방향이라 과하다'],
  ['<b>JWT</b>', '로그인 상태 · role 전달', '서버 서명으로 위조 불가 · 세션 저장 없이 요청마다 검증 · role 로 viewer / manager 구분', '세션 방식은 서버가 세션 저장소를 따로 관리해야 한다'],
  ['<b>docker compose</b>', '브로커 · 시뮬레이터 · 앱을 한 번에', '명령 하나로 재현 · 서비스 이름으로 통신 · 공개 포트 1개', '직접 설치는 환경마다 달라 채점에서 재현이 안 될 수 있다'],
]);
const ESSAY_N = EP.filter(p => !p.opt).reduce((s, p) => s + p.kw.length, 0);
function essayScore(text) { return EP.map(p => p.kw.map(([l, re]) => re.test(text))); }
function essayReport(text, compact) {
  const sc = essayScore(text), hit = sc.filter((_, i) => !EP[i].opt).flat().filter(Boolean).length;
  let h = `<div class="es-sum"><b class="mono">${hit} / ${ESSAY_N}</b> 핵심어 · ${text.trim().length}자</div><div class="es-parts">`;
  h += EP.map((p, i) => { const k = sc[i].filter(Boolean).length; return `<div class="es-part"><div class="es-ph"><b>${p.h}${p.opt ? ' <span class="cm">(선택)</span>' : ''}</b><span class="mono">${k}/${p.kw.length}</span></div><div class="oxprog"><i style="width:${k / p.kw.length * 100}%"></i></div><div class="es-kw">${p.kw.map(([l], j) => `<span class="${sc[i][j] ? 'ok' : 'no'}">${sc[i][j] ? '✓' : '·'} ${esc(l)}</span>`).join('')}</div></div>`; }).join('');
  return h + '</div>' + (compact ? '' : '<p class="cm" style="font-size:13px;margin:6px 0 0">핵심어가 들어 있는지만 보는 자가 점검이다. 기술 이름만 쓰지 말고 “왜 쓰는지 · 무슨 역할인지” 를 짧게 붙이자.</p>');
}
const fullHTML = () => `<div class="es-model">${MODEL_FULL.map(([h, p]) => `<div><b class="es-mh">${h}</b><p>${p}</p></div>`).join('')}</div>`;
const modelHTML = () => paperHTML(false) + proseHTML() + `<details class="es-det" style="margin-top:8px"><summary>자세한 버전 (이해용, 시험지엔 위 답안만)</summary>${fullHTML()}</details>`;
function mountEssay(host) {
  let text = LS.get('fs.draft', ''), shown = false, skel = LS.get('fs.skel', true), res = false, mode = 'write';
  const box = document.createElement('div'); host.appendChild(box);
  function draw() {
    let h = `<div class="lab oxq"><div class="lab-head"><span class="tag">서술형 연습</span>시험지 답안은 ①~⑤ 한두 줄씩 — 기술마다 “왜 · 역할” 을 붙여서, 빈칸으로 외우고 안 보고 써 본다</div>
<div class="lab-ctl"><div class="abseg">${[['blank', '빈칸으로 외우기'], ['write', '안 보고 쓰기']].map(([m, l]) => `<button class="btn sm ${mode === m ? 'pri' : ''}" data-mode="${m}">${l}</button>`).join('')}</div>`;
    if (mode === 'write') h += `<div class="ctl tog"><input type="checkbox" id="fs-sk" ${skel ? 'checked' : ''}><label for="fs-sk">뼈대 ①~⑤ 보이기</label></div><button class="btn pri" data-chk>핵심어 점검</button><button class="btn" data-model>${shown ? '답안 닫기' : '시험지 답안 보기'}</button><button class="btn" data-clr>지우기</button>`;
    else h += `<button class="btn" data-reveal>모두 보기</button><button class="btn" data-hideall>다시 가리기</button>`;
    h += `</div><div class="lab-out"><div class="oxq-t" style="margin-bottom:8px">${ESSAY_Q}</div>`;
    if (mode === 'blank') h += `<p class="cm" style="font-size:13.5px;margin:0 0 8px">빈칸을 머릿속으로 채운 뒤 눌러서 확인한다.</p>${paperHTML(true)}`;
    else h += `${skel ? `<div class="es-skel">${EP.map(p => `<span><b>${p.h}</b> ${p.hint}</span>`).join('')}</div>` : ''}<textarea class="es-ta" data-ta spellcheck="false" placeholder="①~⑤ 번호를 붙여 줄마다 핵심어 + 왜 (자동 저장)">${esc(text)}</textarea><div data-res>${res ? essayReport(text) : ''}</div>${shown ? modelHTML() : ''}`;
    box.innerHTML = h + '</div></div>';
    box.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; draw(); });
    box.querySelectorAll('.es-blank').forEach(b => b.onclick = () => { b.textContent = b.dataset.w; b.classList.add('on'); });
    const rv = box.querySelector('[data-reveal]'); if (rv) rv.onclick = () => box.querySelectorAll('.es-blank').forEach(b => { b.textContent = b.dataset.w; b.classList.add('on'); });
    const hd = box.querySelector('[data-hideall]'); if (hd) hd.onclick = draw;
    const ta = box.querySelector('[data-ta]'); if (!ta) return;
    ta.oninput = () => { text = ta.value; LS.set('fs.draft', text); if (res) box.querySelector('[data-res]').innerHTML = essayReport(text); };
    box.querySelector('#fs-sk').onchange = e => { skel = e.target.checked; LS.set('fs.skel', skel); draw(); };
    box.querySelector('[data-chk]').onclick = () => { res = true; box.querySelector('[data-res]').innerHTML = essayReport(text); };
    box.querySelector('[data-model]').onclick = () => { shown = !shown; draw(); };
    box.querySelector('[data-clr]').onclick = () => { text = ''; LS.set('fs.draft', ''); res = false; draw(); };
  }
  draw();
}
const PJ_TRACE = { title: '기말 프로젝트 한 장 — 값 하나가 센서에서 화면까지, 명령은 같은 길을 거꾸로', rowH: 86,
  nodes: [{ id: 'sim', label: 'sensor-sim', sub: '센서 6종 + 환기장치 · 코드 수정 금지', icon: 'iot', x: .02, y: 1 }, { id: 'mq', label: 'Mosquitto', sub: '브로커 · 계정 + ACL', icon: 'broker', x: .28, y: 1 }, { id: 'app', label: 'FastAPI 앱', sub: '직접 구현 · 포트 8000 하나', icon: 'server', x: .55, y: 1 }, { id: 'db', label: 'DB', sub: '측정값 · 경보 · 명령', icon: 'db', x: .55, y: 2 }, { id: 'br', label: '브라우저', sub: '로그인 · 그래프 · 환기 버튼', icon: 'browser', x: .85, y: 1 }, { id: 'gr', label: '채점기', sub: '원본을 따로 구독 · 고장 주입', icon: 'user', x: .28, y: 0 }],
  links: [['sim', 'mq', { label: 'MQTT 1883 (내부)' }], ['mq', 'app', { label: '구독 · cmd 발행' }], ['app', 'db', { label: 'SQL' }], ['app', 'br', { label: 'HTTP · REST · SSE :8000' }], ['gr', 'mq', { dash: true, label: 'grader 계정' }]],
  events: [
    { from: 'sim', to: 'mq', label: 'PUB …/r302/co2/co2-01', color: 'l7', pkt: [{ L: 'L7', n: 'MQTT PUBLISH', f: [['topic', 'inu/s7a68/r302/co2/co2-01'], ['payload', '{"device_id":"co2-01","seq":1,"data":{"co2":937}}'], ['QoS', '0']] }], say: '<b>수집</b>의 출발점. 토픽 = <code>prefix/방/종류/기기</code>. prefix는 학번으로 정해지고, 방 이름은 채점 때 바뀌니 코드에 적지 않는다.' },
    { from: 'mq', to: 'app', label: '→ 구독 prefix/+/+/+', color: 'ok', pkt: [{ L: 'L7', n: 'MQTT PUBLISH', f: [['topic', 'inu/s7a68/r302/co2/co2-01'], ['매칭된 구독', 'inu/s7a68/+/+/+']] }], say: '브로커는 내용을 보지 않는다 — 중복 · 깨진 메시지도 그대로 온다. 걸러 내는 일은 <b>앱의 몫</b>.' },
    { from: 'app', to: 'app', label: '검증 · 중복 제거 · 경보 판정', color: 'l4', say: '① 깨진 JSON · 범위 밖 값 → 버림 ② 같은 <b>(device_id, seq)</b> → 한 번만 ③ 조건이 이어지는 <b>구간당 경보 1건</b> ④ 마지막 수신 시각으로 <b>stale</b> 판정.' },
    { from: 'app', to: 'db', label: 'INSERT reading', color: 'l7', say: '<b>저장</b> — 화면에 보여 주는지와 관계없이 모든 센서의 데이터를 빠짐없이 저장해야 한다 (기기별 저장률로 채점).' },
    { from: 'app', to: 'br', label: 'SSE event: reading', color: 'l7', pkt: [{ L: 'L7', n: 'SSE 이벤트', f: [['경로', 'GET /api/v1/events?token=…'], ['event', 'reading'], ['data', '{"device_id":"co2-01","co2":937}']] }], say: '<b>실시간</b> — 앱이 브라우저로 밀어 준다. EventSource는 헤더를 못 붙이므로 토큰은 <code>?token=</code>. 지연 p95 2초가 만점 기준.' },
    { from: 'br', to: 'app', label: 'POST /devices/vent-01/commands', color: 'l7', pkt: [{ L: 'L7', n: 'HTTP 요청', f: [['요청줄', 'POST /api/v1/devices/vent-01/commands'], ['Authorization', 'Bearer <manager JWT>'], ['Idempotency-Key', 'k-123'], ['body', '{"action":"on"}']] }], say: '<b>제어</b> — manager만 가능. viewer 토큰이면 여기서 <b>403</b>. 같은 Idempotency-Key로 또 오면 같은 응답, MQTT 재발행 금지.' },
    { from: 'app', to: 'mq', label: 'PUB …/vent-01/cmd (QoS 1)', color: 'l7', pkt: [{ L: 'L7', n: 'MQTT PUBLISH', f: [['topic', 'inu/s7a68/r302/vent/vent-01/cmd'], ['payload', '{"cmd_id":"c-9","action":"on"}'], ['QoS', '1']] }], say: 'Pub/Sub 위에서 요청 · 응답을 만든다: <b>cmd_id</b>(상관 ID)로 나중에 올 ack와 짝짓는다.' },
    { from: 'mq', to: 'sim', label: '→ vent-01', color: 'ok', say: '환기장치가 명령을 받아 켜진다.' },
    { from: 'sim', to: 'mq', label: 'PUB …/vent-01/ack', color: 'ok', pkt: [{ L: 'L7', n: 'MQTT PUBLISH', f: [['topic', 'inu/s7a68/r302/vent/vent-01/ack'], ['payload', '{"cmd_id":"c-9","result":"ok","state":"on"}']] }], say: '결과 확인. 채점기는 ack를 없애거나(no-ack) 12초 늦게(slow-ack) 보내 본다.' },
    { from: 'app', to: 'br', label: '200 {result: acked}', color: 'ok', pkt: [{ L: 'L7', n: 'HTTP 응답', f: [['상태', '200'], ['body', '{"cmd_id":"c-9","result":"acked","state":"on"}']] }], say: '<b>15초 안에</b> acked / state_confirmed(ack 없이 데이터의 state로 확인) / failed 중 하나로 답한다.' },
    { from: 'sim', to: 'mq', label: '연결 끊김 ✕', color: 'bad', say: '채점기의 <b>drop</b> 고장. 기기가 인사 없이 끊긴다.' },
    { from: 'mq', to: 'app', label: 'LWT …/status = offline', color: 'bad', pkt: [{ L: 'L7', n: 'MQTT PUBLISH', f: [['topic', 'inu/s7a68/r302/co2/co2-01/status'], ['payload', 'offline'], ['retain', 'true']] }], say: '<b>LWT</b> — 브로커가 대신 offline을 보낸다 → 앱은 offline으로 표시. 반대로 <b>silent</b>(연결은 살아 있고 데이터만 멈춤)는 LWT가 안 오니 30초 무소식이면 앱이 직접 <b>stale</b>.' },
    { from: 'gr', to: 'app', label: 'GET /api/v1/readings · alerts', color: 'l7', say: '<b>자동 채점</b> — 채점기가 받은 원본과 내 API가 돌려준 값 · 상태 · 경보를 한 건씩 대조한다. 화면이 아니라 <b>데이터</b>로 점수를 매긴다.' },
  ] };

/* ---------- Mock final exam: OX (from the 100) + abbreviation full names ---------- */
const SIZES = { s: ['짧게', 30, 8], m: ['기본', 50, 15], l: ['실전', 100, 20] };   // + essay 1
function mountExamF(host) {
  let cfg = LS.get('fe.cfg', { size: 'm', weeks: WEEKS.slice() }), ex = LS.get('fe.cur', null), i = 0;
  if (!SIZES[cfg.size]) cfg.size = 'm';
  if (ex && ex.v !== 4) ex = null;
  const box = document.createElement('div'); host.appendChild(box);
  const save = () => LS.set('fe.cur', ex);
  function build() {
    const R = rng(), [, nOx, nAb] = SIZES[cfg.size], sel = cfg.weeks.length ? cfg.weeks : WEEKS;
    const pick = (arr, n, first) => R.shuffle(arr.filter(first)).concat(R.shuffle(arr.filter(x => !first(x)))).slice(0, n);
    const XW = setOf('fx.wrong'), XK = setOf('fx.ok');
    const oxPool = FOX.map((r, k) => k).filter(k => sel.includes(oxW(k)));
    const oxs = (nOx >= oxPool.length ? R.shuffle(oxPool) : R.shuffle(pick(oxPool, nOx, k => XW.has(k) || !XK.has(k)))).map(k => ({ t: 'ox', k, pick: null }));
    const AW = setOf('fa.wrong'), AK = setOf('fa.ok'), asel = sel.filter(w => AWEEKS.includes(w)), ap = AL.filter(r => r.tier >= 2 && r.weeks.some(w => (asel.length ? asel : AWEEKS).includes(w)));
    const need = nAb * 3, n3 = Math.ceil(need * 0.75);
    const pri = r => AW.has(r.key) || (!AK.has(r.key) && (r.ox || r.pj));
    const a3 = pick(ap.filter(r => r.tier === 3), n3, pri);
    const aSel = R.shuffle(a3.concat(pick(ap.filter(r => !a3.includes(r)), need - a3.length, pri)));
    const abs = []; for (let k = 0; k < nAb && aSel.length >= (k + 1) * 3; k++) abs.push({ t: 'ab', keys: aSel.slice(k * 3, k * 3 + 3).map(r => r.k), ans: [], ov: [], checked: false });
    ex = { v: 4, size: cfg.size, weeks: sel, items: oxs.concat(abs, [{ t: 'es', text: '', checked: false, model: false }]) }; i = 0; save(); draw();
  }
  const abOk = (it, j) => it.ov[j] != null ? it.ov[j] : abCheck(it.ans[j] || '', FA[it.keys[j]][1]);
  const grade = it => it.t === 'ox' ? (it.pick && it.pick === FOX[it.k][1] ? 1 : 0) : it.t === 'es' ? (it.checked ? essayScore(it.text).flat().filter(Boolean).length : 0) : (it.checked ? it.keys.filter((_, j) => abOk(it, j)).length : 0);
  const maxOf = it => it.t === 'ab' ? it.keys.length : it.t === 'es' ? ESSAY_N : 1;
  const answered = it => it.t === 'ox' ? it.pick != null : it.checked;
  const TYPE = { ox: 'OX', ab: '약어 원래 이름', es: '서술형' };
  function draw() {
    let h = `<div class="lab oxq mt"><div class="lab-head"><span class="tag">기말 모의시험</span>OX(예상문제 100에서만) + 약어 원래 이름(5·6·7주) + 서술형 1 — 틀린 것 · 아직 못 맞힌 것 먼저</div>
<div class="lab-ctl"><div class="ctl"><label for="fe-size">분량</label><select id="fe-size">${Object.entries(SIZES).map(([k, v]) => `<option value="${k}" ${cfg.size === k ? 'selected' : ''}>${v[0]} · OX ${v[1]} + 약어 ${v[2]}×3 + 서술형 1</option>`).join('')}</select></div>
${WEEKS.map(w => `<div class="ctl tog"><input type="checkbox" id="fe-${w}" ${cfg.weeks.includes(w) ? 'checked' : ''}><label for="fe-${w}">${WS[w]}</label></div>`).join('')}
<button class="btn pri" data-new>새 시험지</button></div><div class="lab-out">`;
    if (!ex) { h += '<p>분량과 범위를 고르고 <b>새 시험지</b>를 누르면 시작한다. OX는 예상문제 100에서만 나오고, “실전”은 범위 안의 100문항을 전부 섞어 낸다. 약어는 5·6·7주에서 한 문항에 3개씩 — ★★★ 75% 이상, 나머지는 ★★에서만. 마지막은 <b>서술형 1문항(기말 프로젝트 설명)</b>.</p>'; box.innerHTML = h + '</div></div>'; bind(); return; }
    const its = ex.items;
    h += `<div class="mt-comp"><span>OX <b>${its.filter(x => x.t === 'ox').length}</b></span><span>약어 <b>${its.filter(x => x.t === 'ab').length}</b> <i>(×3 = ${its.filter(x => x.t === 'ab').length * 3}개)</i></span><span>서술형 <b>${its.filter(x => x.t === 'es').length}</b></span><span class="mt-past">${ex.weeks.map(w => WS[w]).join(' · ')}</span></div>`;
    h += `<div class="oxdots">${its.map((r, k) => `<button data-go="${k}" class="${k === i ? 'cur' : answered(r) ? (grade(r) >= maxOf(r) ? 'ok' : grade(r) > 0 ? 'part' : 'no') : ''} t-${r.t}">${k + 1}</button>`).join('')}<button data-go="${its.length}" class="${i >= its.length ? 'cur' : ''}" style="width:auto;padding:0 8px">결과</button></div>`;
    if (i < its.length) {
      const it = its[i], first = its.findIndex(x => x.t === it.t), last = its.length - 1 - [...its].reverse().findIndex(x => x.t === it.t);
      h += `<div class="oxcard"><div class="oxmeta">${TYPE[it.t]} ${i - first + 1}/${last - first + 1}${it.t === 'ox' ? ` · <b class="mono">문제 ${it.k + 1}</b> · ${WS[oxW(it.k)]}` : ''}</div>`;
      if (it.t === 'ox') {
        const r = FOX[it.k], p = it.pick;
        h += `<div class="oxq-t">${esc(r[0])}</div><div class="oxbtn"><button data-ox="O" class="o ${p ? (r[1] === 'O' ? 'right' : p === 'O' ? 'wrong' : 'dim') : ''}" ${p ? 'disabled' : ''}>O</button><button data-ox="X" class="x ${p ? (r[1] === 'X' ? 'right' : p === 'X' ? 'wrong' : 'dim') : ''}" ${p ? 'disabled' : ''}>X</button></div>`;
        if (p) h += `<div class="model"><div class="mh">${p === r[1] ? '⭕ 정답' : '❌ 오답'} — 정답은 ${r[1]}</div>${esc(r[2])}</div>`;
      } else if (it.t === 'es') {
        h += `<div class="oxq-t">${ESSAY_Q}</div><p class="cm" style="font-size:13.5px;margin:0 0 8px">배점이 가장 높은 문항. ①목적 ②구성 · 이유 ③할 일 ④권한 ⑤평가를 한두 줄씩.</p><textarea class="es-ta" data-es ${it.checked ? 'disabled' : ''} spellcheck="false" placeholder="답안을 쓴 뒤 제출">${esc(it.text)}</textarea>`;
        if (!it.checked) h += `<div style="margin-top:10px"><button class="btn pri" data-essub>제출 · 핵심어 점검</button></div>`;
        else h += essayReport(it.text, true) + `<div style="margin-top:8px"><button class="btn sm" data-esm>${it.model ? '모범 답안 닫기' : '모범 답안 보기'}</button></div>` + (it.model ? modelHTML() : '');
      } else {
        h += `<div class="oxq-t">다음 약어의 원래 이름(full name)을 모두 적으시오.</div><div class="ab-rows">${it.keys.map((k, j) => { const a = FA[k], ok = abOk(it, j); return `<div class="ab-row ${it.checked ? (ok ? 'ok' : 'no') : ''}"><b class="mono">${esc(a[0])}</b><input type="text" data-ab="${j}" value="${esc(it.ans[j] || '')}" ${it.checked ? 'disabled' : ''} autocomplete="off" spellcheck="false" placeholder="영문 원래 이름">${it.checked ? `<div class="ab-ans">${ok ? '⭕' : '❌'} ${abFull(a)} <span class="cm">· ${TIER[a[3]][0]}</span>${!ok ? ` <button class="btn sm" data-ov="${j}">맞은 걸로</button>` : it.ov[j] ? ` <button class="btn sm" data-ov="${j}">취소</button>` : ''}</div>` : ''}</div>`; }).join('')}</div>`;
        if (!it.checked) h += `<div style="margin-top:10px"><button class="btn pri" data-abchk>채점</button> <span class="cm" style="font-size:13px">대소문자 · 띄어쓰기 · 하이픈 · 괄호 속 보충 설명은 무시한다</span></div>`;
      }
      if (answered(it)) h += `<div style="margin-top:12px"><button class="btn pri" data-go="${i + 1}">${i + 1 < its.length ? '다음 문제 ▶' : '결과 보기 ▶'}</button></div>`;
      h += '</div>';
    } else {
      const sum = f => its.filter(f).reduce((s, x) => s + grade(x), 0), mx = f => its.filter(f).reduce((s, x) => s + maxOf(x), 0);
      const rows = [['OX', x => x.t === 'ox'], ['약어 원래 이름 (개수)', x => x.t === 'ab'], ['서술형 (핵심어 자가 점검)', x => x.t === 'es']];
      const tot = sum(x => x.t !== 'es'), tmx = mx(x => x.t !== 'es'), un = its.filter(x => !answered(x)).length;
      h += `<div class="big" style="margin-bottom:4px">${tot} / ${tmx}</div><p class="mono cm" style="margin:0 0 10px">OX + 약어 ${Math.round(tot / tmx * 100)}%${un ? ` · 안 푼 문제 ${un}` : ''} · 서술형은 아래 표에 따로</p>`;
      h += T(['유형', '점수', '정답률'], rows.filter(([, f]) => its.some(f)).map(([l, f]) => [l, `${sum(f)} / ${mx(f)}`, `${Math.round(sum(f) / Math.max(1, mx(f)) * 100)}%`]));
      h += `<p class="cm" style="font-size:14px">OX 주차별 — ${WEEKS.filter(w => its.some(x => x.t === 'ox' && oxW(x.k) === w)).map(w => { const r = its.filter(x => x.t === 'ox' && oxW(x.k) === w); return `${WS[w]} ${r.filter(x => grade(x)).length}/${r.length}`; }).join(' · ')}</p>`;
      const wr = its.filter(x => x.t !== 'es' && answered(x) && grade(x) < maxOf(x));
      if (wr.length) h += `<p><b>다시 볼 문제 ${wr.length}개</b> — 각 연습과 다음 시험지에 먼저 나온다</p><div class="oxrev">${wr.map(x => x.t === 'ox' ? `<div><div class="oxq-t" style="font-size:15.5px"><b class="mono">${x.k + 1}.</b> ${esc(FOX[x.k][0])} <b class="mono">→ ${FOX[x.k][1]}</b></div><div class="cm" style="font-size:14px">${esc(FOX[x.k][2])}</div></div>` : `<div><div class="oxq-t" style="font-size:15.5px">${x.keys.filter((_, j) => !abOk(x, j)).map(k => `<b class="mono">${esc(FA[k][0])}</b> = ${esc(FA[k][1][0])}`).join('<br>')}</div></div>`).join('')}</div>`;
      h += `<div style="margin-top:10px"><button class="btn pri" data-new>새 시험지</button></div>`;
    }
    box.innerHTML = h + '</div></div>'; bind();
  }
  function bind() {
    box.querySelectorAll('[data-new]').forEach(b => b.onclick = () => { cfg = { size: box.querySelector('#fe-size').value, weeks: WEEKS.filter(w => box.querySelector('#fe-' + w).checked) }; if (!cfg.weeks.length) cfg.weeks = WEEKS.slice(); LS.set('fe.cfg', cfg); build(); });
    box.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { i = +b.dataset.go; draw(); });
    if (!ex || i >= ex.items.length) return;
    const it = ex.items[i];
    box.querySelectorAll('[data-ox]').forEach(b => b.onclick = () => ans(b.dataset.ox));
    box.querySelectorAll('[data-ab]').forEach(inp => { inp.oninput = () => { it.ans[+inp.dataset.ab] = inp.value; save(); }; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const n = box.querySelector(`[data-ab="${+inp.dataset.ab + 1}"]`); if (n) n.focus(); else chk(); } }; });
    const ac = box.querySelector('[data-abchk]'); if (ac) ac.onclick = chk;
    const et = box.querySelector('[data-es]'); if (et) et.oninput = () => { it.text = et.value; save(); };
    const eb = box.querySelector('[data-essub]'); if (eb) eb.onclick = () => { it.checked = true; save(); draw(); };
    const em = box.querySelector('[data-esm]'); if (em) em.onclick = () => { it.model = !it.model; save(); draw(); };
    box.querySelectorAll('[data-ov]').forEach(b => b.onclick = () => { const j = +b.dataset.ov; it.ov[j] = it.ov[j] ? null : true; mark('fa', FA[it.keys[j]][0], abOk(it, j)); save(); draw(); });
    function chk() { it.checked = true; it.keys.forEach((k, j) => mark('fa', FA[k][0], abOk(it, j))); save(); draw(); }
  }
  function ans(v) { const it = ex && ex.items[i]; if (!it || it.t !== 'ox' || it.pick != null) return; it.pick = v; mark('fx', it.k, FOX[it.k][1] === v); save(); draw(); }
  document.addEventListener('keydown', e => {
    if (!box.isConnected || !ex || i >= ex.items.length || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    const r = box.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const it = ex.items[i], k = e.key.toLowerCase();
    if (it.t === 'ox' && !it.pick && (k === 'o' || k === '0')) { ans('O'); e.preventDefault(); }
    else if (it.t === 'ox' && !it.pick && k === 'x') { ans('X'); e.preventDefault(); }
    else if ((k === 'enter' || k === 'arrowright') && answered(it)) { i++; draw(); e.preventDefault(); }
  });
  draw();
}

const cnt = (arr, f) => arr.filter(f).length;
const PJ_ZONES = T(['구간', '프로토콜 · 포트', '찾는 이름', '인증 · 권한', '고장 증상'], [
  ['센서 → 브로커', 'MQTT · 1883 (내부망만)', 'mosquitto', '계정 sim + ACL (자기 토픽 쓰기)', 'drop → LWT offline · silent → 무소식'],
  ['브로커 → 앱', 'MQTT 구독 <code>prefix/+/+/+</code>', 'mosquitto', '계정 bridge + ACL (읽기 · cmd 쓰기)', 'dup · burst · malformed 그대로 전달'],
  ['앱 → DB', 'SQL', 'db (서비스 이름)', '포트 비공개', '중복 저장 · 누락'],
  ['앱 → 브라우저', 'HTTP · REST · SSE · <b>8000 하나만 공개</b>', 'localhost:8000', 'JWT (SSE는 <code>?token=</code>) · viewer / manager', 'SSE 지연 · 401 · 403'],
  ['앱 → 환기장치', 'MQTT cmd (QoS 1) → ack', '…/vent-01/cmd · ack', 'manager만 · Idempotency-Key', 'no-ack · slow-ack'],
]);
const PJ_TODO = T(['할 일', '규칙 (숫자는 바꾸지 않는다)'], [
  ['수집', '<code>prefix/+/+/+</code> 구독 · 재접속하면 on_connect에서 다시 구독 · 방 이름은 받은 토픽에서 읽는다'],
  ['검증 · 저장', '같은 (device_id, seq)는 한 번만 · 깨진 JSON / 범위 밖 값은 저장 · 경보 · SSE 제외 · <b>모든 센서 데이터를 빠짐없이 저장</b>'],
  ['기기 상태', '<b>offline</b> = LWT · <b>stale</b> = online인데 30초 무소식 (vent 90초, door 제외) · 그 밖은 <b>online</b>'],
  ['경보', '조건이 이어지는 <b>구간당 1건</b>, 구간 시작 30초 안 · 기준 시각은 서버가 받은 시각'],
  ['실시간', '<code>GET /api/v1/events?token=</code> SSE — reading · alert · status'],
  ['API 계약', 'health · login · devices · readings(seq 오름차순, cursor) · alerts · commands · events — 401 · 403 · 404 · 422'],
  ['제어', 'manager만 · cmd_id로 ack 짝짓기 · <b>15초 안에</b> acked / state_confirmed / failed · 같은 Idempotency-Key면 재발행 금지'],
  ['보안 · 계정', '로그인 → JWT · <b>viewer</b>(보기만) · <b>manager</b>(전체) 두 계정 · viewer 제어 → <b>403</b> · 익명 MQTT 거부 · .env는 깃 제외'],
  ['대시보드', '로그인 후 방별 최신값 · 기기 상태 · 그래프 · 경보 · 환기 버튼 (viewer는 버튼 없음) — <b>UI도 보고서 평가에 들어간다</b>'],
]);
const PJ_SCORE = T(['평가', '내용'], [
  ['<b>자동 채점 70</b>', '기동 · 계약 / 데이터 품질(저장률 99%) / 상태 판정(offline 10초 · stale 40초) / 경보 F1 / 제어 / 보안(공개 포트 1개 · 익명 거부) — 고장을 넣고 <b>데이터로</b> 잰다'],
  ['<b>설계 문서 30</b>', '본문 4쪽(아키텍처 · 신뢰성 설계 · 설계 선택 · 리포트 해석) + 실행 화면 캡처 8장 (대시보드 · 경보 · 제어 · 보안)'],
  ['공개판 ≠ 실제', '실제 채점은 방 · 정원 · 이상치 시점 · 고장 순서가 바뀐다 → 하드코딩 금지 · 자가 채점 만점이어도 실전은 다를 수 있다'],
  ['자가 채점', '로컬 폴더가 아니라 <b>깃에 올린 저장소를 clone한 사본</b>으로 (.env 없이 뜨는지 확인)'],
  ['그 밖', '구술평가 없음(이의 제기 면담만) · AI_LOG.md 5건 이상, AI가 틀린 사례 2건 이상'],
]);
const PJ_STEPS = `<div class="hflow">${[['1', 'docker · git · <b>python ≥ 3.10</b> 확인'], ['2', '<b>network-final-kit</b> clone'], ['3', 'sim.example.yaml을 복사해 <b>sim.yaml</b> → student_id = <b>내 학번</b>'], ['4', '<b>mosquitto · sim · app</b> 각각 컨테이너로'], ['5', '내 깃 저장소 생성 · 키트 복사 · <b>app 디렉토리</b>에서 개발'], ['6', '공개 채점기 → 낮은 항목 고치기 → W16 제출']].map(([n, t]) => `<div class="fl-step"><b>${n}</b><span>${t}</span></div>`).join('<span class="fl-arr">→</span>')}</div>`;
addWeek({ id: 'fn', num: 'F', short: '기말', title: '기말 대비 — OX 100 · 약어 · 서술형', range: 'OX 5·6·7·9주 · 약어 5·6·7주',
  lead: '기말 필기(12/7)는 <b>OX · 용어(약어의 원래 이름) · 서술형 1문항</b>. OX는 미리 준 <b>예상문제 100개가 그대로</b>, 약어는 <b>5주(REST API)부터 7주까지</b>(9주 클라우드는 안 나온다), 서술형은 <b>기말 프로젝트를 전반적으로 설명</b>하는 문제로 <b>배점이 가장 높다</b>.',
  sections: [
{ id: 'fn.guide', title: '기말 공부 지도', slides: '기말 필기 · 보강 설명',
  blocks: [
    T(['유형', '나오는 범위', '이 탭에서'], [['OX', '예상문제 100 그대로 (5 · 6 · 7 · 9주)', 'F.2 연습 · F.3 정답표'], ['용어 (약어 → 원래 이름)', '<b>5 · 6 · 7주 용어표에 실린 약어만</b> — 9주(클라우드) 제외', 'F.4 중요도순 외우기 · 쓰기'], ['<b>서술형 1문항</b> (배점 최고)', '<b>기말 프로젝트</b>가 무엇을 위한 것이고 무엇을 해야 하는가', 'F.5 한 장 정리 · F.7 써 보기']]),
    T(['범위', 'OX 예상문제', '약어 ★★★', '약어 ★★', '약어 ★', 'OX에 나온 약어'], WEEKS.map(w => [WL[w], `${cnt(FOX, r => r[3] === w)}문항`].concat(AWEEKS.includes(w) ? [cnt(FA, a => a[2][0] === w && a[3] === 3), cnt(FA, a => a[2][0] === w && a[3] === 2), cnt(FA, a => a[2][0] === w && a[3] === 1), cnt(FA, a => a[2][0] === w && a[5].length)] : ['<span class="cm">출제 안 함</span>', '', '', ''])).concat([['<b>합계</b>', '<b>100</b>', `<b>${cnt(FA, a => a[3] === 3)}</b>`, cnt(FA, a => a[3] === 2), cnt(FA, a => a[3] === 1), `<b>${cnt(FA, a => a[5].length)}</b>`]])),
    H.key(`<b>약어 중요도 기준</b><br>★★★ 핵심 (${cnt(FA, a => a[3] === 3)}개) = 강의의 중심 프로토콜 · 보안 개념 (REST · JWT · OAuth · XSS · CSRF · IDOR · SSE · MQTT · QoS · LWT · STUN · TURN …)<br>★★ 중요 (${cnt(FA, a => a[3] === 2)}개) = 설명에 함께 나오는 약어 · OX 문장에 나온 약어<br>★ 참고 (${cnt(FA, a => a[3] === 1)}개) = 제품 · 도구 이름과 일반 약어<br><span class="ft-ox pj">프로젝트</span> 표시 = 기말 프로젝트 안내서에도 나오는 약어 (${cnt(FA, a => a[6])}개) — 서술형을 쓸 때 그대로 쓰인다.`),
    `<ol><li><b>서술형</b>(F.5 → F.7) — 배점이 가장 크다. 시험지 답안(①목적 ②구성 · 기술 선택 이유 ③할 일 ④권한(JWT) ⑤평가)을 빈칸으로 외우고, 안 보고 써 본 뒤 핵심어 점검.</li><li><b>OX 100</b>(F.2)을 번호순으로 한 바퀴, 틀린 것만 다시 돌려서 0개가 될 때까지. <b>정답표</b>(F.3)로 O/X만 빠르게 훑는다.</li><li><b>약어</b>(F.4) — ★★★만 켜고 “외우기” → “쓰기 시험”. “OX에 나온 약어만” · “기말 프로젝트에 나온 약어만”으로 좁힐 수도 있다.</li><li><b>모의시험</b>(F.8)으로 OX + 약어 + 서술형을 한 번에.</li></ol>`,
    H.note('기록은 이 브라우저에 저장되고, 연습과 모의시험이 같은 기록을 쓴다 — 틀린 문제는 어디서든 다음에 먼저 나온다.'),
  ] },
{ id: 'fn.ox', title: '기말 OX 예상문제 100', slides: '네트워크__기말_OX100.xlsx', tag: '그대로 출제', blocks: [{ mount: mountOXF }] },
{ id: 'fn.key', title: 'OX 100 정답표', slides: 'O 50 · X 50', tag: '정답', blocks: [{ mount: mountKeyF }] },
{ id: 'fn.abbr', title: '약어 → 원래 이름 (중요도순)', slides: '용어표 Week5 · 6 · 7', tag: '용어', blocks: [{ mount: mountAbbrF }] },
{ id: 'fn.proj', title: '서술형 대비 — 기말 프로젝트 한 장 정리', slides: '기말 프로젝트 안내서 · 보강 설명', tag: '배점 최고',
  blocks: [
    H.key(`<b>예상 문제</b> — “${ESSAY_Q}”<br>답안은 <b>① 목적</b> → <b>② 구성 · 기술 선택 이유</b> → <b>③ 할 일</b> → <b>④ 권한(JWT)</b> → <b>⑤ 평가</b>. 기술 이름만 늘어놓지 말고 <b>“왜 이걸 쓰고, 무슨 역할인지”</b>를 한 구절씩 붙인다.`),
    H.cards([['① 목적', 'IoT 데이터를 <b>수집 · 저장 · 경보 · 제어</b>하는 서비스를 docker compose 로 직접. 진짜 목표 = <b>고장 난 계층을 찾아 고치기</b>', ''], ['② 구성 · 이유', '<b>MQTT</b>(발행/구독 — 기기와 앱 분리) → 브로커 → <b>FastAPI</b>(비동기 — 쓰기 경로 · 읽기 경로를 한 서버에서) → DB, 대시보드는 <b>SSE</b>(단방향 실시간)', 'L7'], ['③ 할 일', '검증 · 중복 제거 · LWT / stale · 구간 경보 · 명령은 ack · 멱등성 (발행/구독엔 응답이 없어서)', ''], ['④ 권한', '<b>JWT</b>: 서버 서명이라 위조 불가 · 세션 없이 요청마다 검증 · <b>role</b> 로 viewer(조회) / manager(제어) → viewer 제어 403', 'L7'], ['⑤ 평가', '<b>자동 채점 70</b>(고장 주입 · 데이터로 측정) + <b>설계 문서 30</b>', '']]),
    { trace: PJ_TRACE },
    { h3: '구간표 — 센서에서 브라우저까지' }, PJ_ZONES,
    { h3: '③ 할 일 — 앱이 지켜야 하는 규칙' }, PJ_TODO,
    H.warn('데모 기준 (보강 설명): <b>viewer · manager 두 계정</b>(아이디 · 비밀번호)이 있어야 하고, viewer가 권한이 필요한 동작을 하면 <b>거부</b>. 브라우저에서 <b>로그인 후 데이터를 보는 화면</b>. 화면에 보여 주는지와 관계없이 <b>모든 센서 데이터는 빠짐없이 저장</b>.'),
    { h3: '④ 평가 — 화면이 아니라 데이터로' }, PJ_SCORE,
    { h3: '⑤ 진행 순서 (보강 설명 예시)' }, PJ_STEPS,
    { h3: '기술 선택 이유 — 왜 이걸 쓰고, 무슨 역할인가' }, TECH,
    { h3: '모범 답안 — 시험지용' },
    `<div class="es-short"><b>시험지에 쓸 답안</b> <span class="cm" style="font-size:13px">— 굵은 글씨가 꼭 들어갈 핵심어. 기술마다 “왜 쓰는지 · 무슨 역할” 을 한 구절씩 붙인다</span>${paperHTML(false)}${proseHTML()}</div>`,
    { mount: el => { const d = document.createElement('details'); d.className = 'es-det'; d.innerHTML = `<summary>자세한 버전 (이해용 — 시험지엔 위 답안만)</summary>${fullHTML()}`; el.appendChild(d); } },
  ] },
{ id: 'fn.sim', title: '내 앱 안에서 무슨 일이 일어나나 — 고장 주입 시뮬레이터', slides: 'yuuundj/network-final · app/*.py', tag: '인터랙티브',
  blocks: [
    H.key('내 저장소(<code>yuuundj/network-final</code>)의 <b>실제 처리 순서와 숫자</b>를 그대로 옮긴 시뮬레이터다. 기기 카드를 눌러 고르고 고장을 넣거나, 시나리오를 골라 보자. 메시지 하나가 <b>on_message → parse_topic → validate_reading → insert_reading → registry → alerts → SSE</b>를 지나며 어디서 걸러지고 무엇이 바뀌는지, 아래 표와 함수 호출 기록이 실시간으로 보여 준다.'),
    { mount: el => window.mountProjSim ? window.mountProjSim(el) : (el.textContent = '시뮬레이터를 불러오지 못했다.') },
    H.note('시간은 가상 시계다 (×3 기본, stale 30초 · 문 120초를 보려면 ×10 · ×30). imu 는 실제로 초당 5건이지만 보기 쉽게 1초에 1건으로 줄였다. 방 이름은 예시이고, 실제 앱은 받은 토픽 · payload 에서 읽는다.'),
    { h3: '내 앱 점검 결과 (2026-12-06, 채점기 1.3.1)' },
    T(['점검', '결과'], [
      ['공개 채점 (clone 사본)', '<b>70 / 70</b> — 기동 · 계약 15 · 데이터 품질 15 · 상태 10 · 경보 15 · 제어 10 · 보안 5'],
      ['hidden 채점 (새 salt · seed 58)', '<b>70 / 70</b> — 저장률 100% (3,594건) · 경보 7구간 모두 탐지 · 오경보 · 중복 0 · stale 23초 · offline 2초'],
      ['대시보드', '로그인 → 학번 · prefix 표시 · 방별 카드 · 그래프 · 경보 · 제어 이력, viewer 는 ON/OFF 없음'],
      ['남은 위험 (작음)', '<code>GET /devices</code> 가 일반 <code>def</code> 라 스레드에서 돌며 상태를 다시 계산 → SSE 큐에 스레드 밖에서 넣고, 기기가 막 추가될 때 dict 순회가 겹칠 수 있다. <code>async def</code> 로 바꾸면 사라진다'],
      ['면담에서 설명할 것', 'stale 기준에 깨진 메시지(activity)도 넣은 이유 — 계약은 “데이터 없음” 이라 해석 여지가 있다 · 재시작 감지(seq 는 뒤로, ts 는 앞으로) 는 계약 밖의 추가 기능'],
      ['자동 채점 밖', '설계 문서 30점(본문 4쪽 + 캡처 8장)은 저장소에 없다 → PDF 로 따로 낸다'],
    ]),
  ] },
{ id: 'fn.essay', title: '서술형 써 보기', slides: '안 보고 쓰고 → 핵심어 점검', tag: '서술형', blocks: [{ mount: mountEssay }] },
{ id: 'fn.exam', title: '기말 모의시험', slides: 'OX + 약어 + 서술형', tag: '실전', blocks: [{ mount: mountExamF }] },
] });
})();
