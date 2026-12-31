---
id: "encryption-law-comparison"
name: "암호화와 백도어: 관할권별 비교 법률 분석"
date: "2026-03-11"
nationality: "비교법"
occupation: ["기술법", "국가안보법", "프라이버시법"]
image: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Enigma_%28crittografia%29_-_Museo_scienza_e_tecnologia_Milano.jpg"
imageCredit: "Alessandro Nassiri, <a href=\"https://commons.wikimedia.org/wiki/File:Enigma_(crittografia)_-_Museo_scienza_e_tecnologia_Milano.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Encryption"
lastUpdated: "2026-03-11"
---

## 요약

암호화와 백도어 -- 통신과 데이터를 보호하기 위한 암호화 시스템의 사용을 규율하는 법적·정책적 체계와 암호화된 정보에 대한 정부의 예외적 접근 요구 -- 는 보안, 프라이버시, 법 집행 역량 간의 가장 지속적인 긴장 중 하나를 대표하는 기술법의 핵심 쟁점이다. 한국은 클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률과 개인정보 보호법(PIPA)을 통해 암호화를 규율하며, PIPA는 민감한 개인정보 및 주민등록번호에 대한 암호화를 의무화하고 있고, 국가정보원(NIS)은 한국암호모듈검증프로그램(KCMVP)을 통해 암호화 표준을 관리하며, 통신비밀보호법은 법원 허가를 받은 합법적 통신 감청의 체계를 확립한다. 미국은 1990년대 이후 반복되는 "암호 전쟁"을 경험해 왔으며, 1994년 통신지원법(CALEA, 47 U.S.C. Sections 1001-1010)이 통신사업자에게 합법적 감청 역량을 가능하게 하는 시스템 설계를 요구하고, 2016년 샌버나디노 총격범의 아이폰 강제 복호화를 둘러싼 Apple 대 FBI 분쟁에서 전권법(All Writs Act, 28 U.S.C. Section 1651)이 원용되었으며, EARN IT법(여러 의회에서 재발의)은 종단간 암호화를 배포하면서 스캐닝 메커니즘이 없는 플랫폼에 대해 Section 230 보호를 위협한다; 수정헌법 제4조는 암호화된 데이터에 대한 정부 접근에 헌법적 제약을 부과한다. 독일의 법적 체계는 통신사업자에게 합법적 감청 역량 유지를 요구하되 암호화 백도어를 의무화하지는 않는 전기통신법(Telekommunikationsgesetz, TKG), 정부 배포 감시 소프트웨어를 통한 출발지 통신 감시(Quellen-TKU)를 허가하는 연방형사경찰법(Bundeskriminalamtgesetz, BKAG), 그리고 연방정보보안청(BSI)을 암호화 표준 권한 기관으로 확립하는 BSI법을 포함한다. EU 차원에서는 유럽인권재판소(ECHR)가 Podchasov v. Russia (2024)에서 암호화가 제8조 프라이버시권을 보호한다고 인정하였고, 아동성착취물규정(CSAR) 제안은 암호화된 통신의 클라이언트측 스캐닝에 관한 격렬한 논쟁을 촉발하였으며, EU 사이버보안법은 강력한 암호화를 보안 기준으로 촉진하고 있다.

## 비교표

| 요소 | 한국 | 미국 | 독일 | ECHR / EU |
|------|------|------|------|-----------|
| **암호화 의무** | 개인정보에 필수(PIPA); KCMVP 표준 | 일반적 의무 없음; 분야별 적용(HIPAA, GLBA) | GDPR 제32조(적절한 보안); BSI 표준 | GDPR 제32조; NIS2 지침 암호화 요건 |
| **합법적 감청 의무** | 통신비밀보호법; 법원 허가 | CALEA; 사업자 감청 역량 요구 | TKG 제170조; 감청 역량 요구 | EU 전자증거규정(2023/1543) |
| **백도어 의무** | 명시적 의무 없음 | 의무 없음; 논쟁 중(CALEA, EARN IT) | 의무 없음; 정부 정책으로 반대 | 의무 없음; ECHR가 일반적 약화에 반대 |
| **강제 복호화** | 형사소송법에 따른 법원 명령 | 전권법; 수정헌법 제5조 제한 | 형사소송법(StPO) 규정; 대안으로 출발지 TKU | 국내법에 따라 상이; ECHR 비례성 적용 |
| **키 에스크로/분할 키** | 요구되지 않음 | 제안 후 기각(Clipper Chip, 1993) | 요구되지 않음 | 요구되지 않음 |
| **수출 통제** | 바세나르 협정 이행 | EAR(이중용도); 바세나르 협정 | EU 이중용도규정(2021/821); 바세나르 | EU 이중용도규정(2021/821) |
| **암호화 표준 기관** | NIS(KCMVP); KISA | NIST; NSA(기밀 표준) | BSI(연방정보보안청) | ENISA(EU 사이버보안청) |

## 한국

### 법적 체계

한국의 암호화 접근법은 필수적 개인정보 보호 암호화 요건과 국가 안보 및 법 집행을 위한 합법적 접근 규정을 균형 있게 조화시킨다.

**개인정보 보호법(PIPA):** PIPA는 전송 중 및 저장 중인 개인정보에 대한 암호화를 의무화한다. 제24조의2는 주민등록번호의 암호화를 요구하며, 개인정보보호위원회의 기술적·관리적 보호조치 가이드라인은 최소 암호화 기준(저장 데이터에 AES-128 이상; 전송 데이터에 TLS 1.2 이상)을 명시한다. 미준수 시 과태료가 부과된다.

**한국암호모듈검증프로그램(KCMVP):** 국가정보원(NIS)이 관리하는 KCMVP는 정부 정보 시스템에 사용되는 암호 모듈에 대한 검증 요건을 확립한다. 이 프로그램은 미국의 CMVP/FIPS 140 체계와 유사하며, 한국 개발 암호 알고리즘(SEED, ARIA, LEA, HIGHT)과 국제적으로 인정된 알고리즘(AES, RSA)의 사용을 요구한다.

### 합법적 감청

**통신비밀보호법:** 이 법률은 합법적 통신 감청의 법적 체계를 확립한다. 주요 규정:

- **법원 허가:** 실시간 통신 감청은 서울고등법원 또는 지정된 지방법원의 허가를 요하며, 신청서에 대상, 목적, 범위 및 기간을 명시해야 한다.
- **기간 제한:** 감청 허가는 2개월로 제한되며, 계속적 필요성을 소명하면 추가 2개월씩 갱신할 수 있다.
- **사후 통지:** 통신 감청의 대상자에게는 일반적으로 수사 종료 후 통지해야 하나, 국가안보 사건에서는 통지가 연기될 수 있다.
- **통신사업자 의무:** 서비스 제공자는 합법적 감청 명령에 협조해야 하며, 감청을 위한 기술적 설비를 제공해야 한다.

### 암호화 정책 입장

한국은 암호화 백도어 또는 키 에스크로 시스템을 의무화하는 법률을 제정하지 않았다. 정부의 정책 입장은 개인정보 보호를 위한 강력한 암호화를 지지하면서, 서비스 제공자에게 향한 법적 절차를 통한 합법적 접근과 필요시 암호화 프로토콜을 약화시키기보다 단말을 대상으로 하는 포렌식 역량을 유지하는 것을 선호한다.

## 미국

### 법적 체계

미국은 1990년대 "암호 전쟁"부터 현재의 종단간 암호화를 둘러싼 분쟁에 이르기까지 암호화 정책에 관한 가장 오래되고 공개적인 논쟁을 경험해 왔다.

**통신지원법(CALEA, 47 U.S.C. Sections 1001-1010, 1994):** CALEA는 통신사업자에게 허가된 전자 감시가 수행될 수 있도록 장비, 시설 및 서비스를 설계하도록 요구한다. 사업자는 통신과 통화 식별 정보를 분리하고 감청할 수 있어야 한다. 다만 CALEA는 명시적으로(Section 1002(b)(3)), 사업자가 암호화를 제공하고 복호화에 필요한 정보를 보유하지 않는 한 암호화된 통신의 복호화에 대해 사업자가 책임을 지지 않는다고 규정한다.

**Apple 대 FBI (2016):** 가장 저명한 암호화 분쟁은 FBI가 전권법(All Writs Act, 28 U.S.C. Section 1651)에 따라 샌버나디노 총격범 Syed Rizwan Farook의 아이폰 보안 기능을 우회하는 소프트웨어를 개발하도록 Apple에 법원 명령을 요청했을 때 발생하였다. Apple은 백도어 도구를 만드는 것이 모든 아이폰 사용자의 보안을 위험에 빠뜨릴 것이라고 주장하며 저항하였다. FBI가 제3자 도구를 통해 접근을 확보하면서 사건은 소각하였으나, 근본적인 법적·정책적 쟁점은 미해결 상태로 남아 있다.

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/FBI_Headquarters_-_J._Edgar_Hoover_Building_%2853840035941%29.jpg/1280px-FBI_Headquarters_-_J._Edgar_Hoover_Building_%2853840035941%29.jpg" alt="워싱턴 D.C.의 FBI 본부 J. 에드거 후버 빌딩." loading="lazy" />
<figcaption>워싱턴 D.C.의 FBI 본부 J. 에드거 후버 빌딩.<span class="credit">ajay_suresh, <a href="https://commons.wikimedia.org/wiki/File:FBI_Headquarters_-_J._Edgar_Hoover_Building_(53840035941).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

### 헌법적 체계

**수정헌법 제4조:** 수정헌법 제4조의 불합리한 수색 및 압수에 대한 보호는 암호화된 데이터에 대한 정부 접근을 제약한다. Riley v. California (573 U.S. 373, 2014)에서 연방대법원은 경찰이 일반적으로 휴대전화의 디지털 내용을 수색하기 위해 영장이 필요하다고 만장일치로 판시하였다. Carpenter v. United States (585 U.S. 296, 2018)에서 법원은 과거 기지국 위치 정보에 대한 접근이 영장을 요하는 수색에 해당한다고 판시하였다.

**수정헌법 제5조:** 수정헌법 제5조의 자기부죄 거부 특권은 강제 복호화에 대해 불확실한 한계를 형성한다. 법원은 피의자에게 비밀번호 제공이나 생체 인증 해제를 강제하는 것이 수정헌법 제5조에 의해 보호되는 "진술"에 해당하는지에 대해 의견이 나뉘어 있다. In re Grand Jury Subpoena Duces Tecum (670 F.3d 1335, 11th Cir. 2012)에서 법원은 강제 복호화가 수정헌법 제5조에 의해 보호되는 진술적 통신에 해당할 수 있다고 판시하였다.

### EARN IT법

EARN IT법(Eliminating Abusive and Rampant Neglect of Interactive Technologies Act)은 여러 의회에서 발의되었으며, 위원회가 수립한 모범 관행의 준수를 조건으로 플랫폼의 Section 230 면책을 부여하되, 잠재적으로 종단간 암호화와 양립할 수 없는 콘텐츠 스캐닝 요건을 포함할 수 있다. 비판자들은 이 법안이 사실상 암호화 백도어를 의무화한다고 주장하며; 옹호자들은 아동 성착취물 탐지에 실패한 플랫폼을 대상으로 한다고 주장한다. 이 법안은 2026년 현재 제정되지 않았다.

### 수출 통제

수출관리규정(EAR, 15 C.F.R. Parts 730-774)은 암호화 기술의 수출을 규제한다. 1990년대 후반 "암호 전쟁" 이후의 규제 완화에 따라 대부분의 상용 암호화 소프트웨어는 면허 예외 ENC에 따라 수출이 가능하다. 산업보안국(BIS)이 바세나르 협정에 따른 이중용도 기술 수출 통제를 이행하면서 이러한 통제를 관리한다.

## 독일

### 법적 체계

독일은 강력한 암호화를 지지하면서 대안적 합법적 접근 메커니즘을 개발하는 원칙적 입장을 채택하였다.

**연방정부 암호화 정책:** 독일의 디지털 아젠다 및 사이버보안 전략 문서는 시민, 기업 및 정부를 위한 강력한 암호화의 중요성을 일관되게 확인해 왔다. 연방내무부는 독일이 "세계 최고의 암호화 거점"(Verschlusselungsstandort Nr. 1)이 되어야 한다고 천명하였다. 이 정책 입장은 다른 수단을 통한 합법적 접근을 지지하면서 의무적 백도어에 반대한다.

**전기통신법(Telekommunikationsgesetz, TKG):** TKG 제170조는 통신 서비스 제공자에게 합법적 통신 감청(Telekommunikationsuberwachung, TKU)을 위한 기술적 역량을 유지하도록 요구한다. 그러나 이 의무는 제공자 자체의 네트워크에 적용되며, 사용자나 제3자 애플리케이션이 배포한 종단간 암호화를 해제하거나 약화시키도록 제공자에게 요구하지 않는다.

### 출발지 통신 감시(Quellen-TKU)

**연방형사경찰법(BKAG) 및 형사소송법(StPO):** 독일법은 출발지 통신 감시(Quellen-Telekommunikationsuberwachung, Quellen-TKU) -- 대상자의 기기에 정부 감시 소프트웨어(일반적으로 "국가 트로이목마" 또는 Staatstrojaner로 불림)를 배포하여 암호화 전 또는 복호화 후 통신을 감청하는 것 -- 를 허가한다. 이 접근법은 종단간 암호화의 강도를 인정하면서 단말에서의 정보 접근을 추구한다.

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Bundesverfassungsgericht_Karlsruhe.jpg/1280px-Bundesverfassungsgericht_Karlsruhe.jpg" alt="카를스루에의 독일 연방헌법재판소." loading="lazy" />
<figcaption>카를스루에의 독일 연방헌법재판소.<span class="credit">Asmodea Oaktree, <a href="https://commons.wikimedia.org/wiki/File:Bundesverfassungsgericht_Karlsruhe.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

**StPO 제100a조 제1항 제3호:** 특정 사실이 법률에 열거된 특히 중대한 범죄에 대한 혐의를 입증하고, 당해 범죄의 수사가 그렇지 않으면 현저히 곤란하거나 무의미할 경우 Quellen-TKU를 허가한다.

**온라인 수색에 관한 연방헌법재판소(BVerfG) 판결:** 연방헌법재판소는 두 건의 획기적 판결에서 국가의 해킹을 다루었다:
- **정보기술시스템 기본권(BVerfGE 120, 274, 2008년 2월 27일):** 법원은 기본법 제2조 제1항 및 제1조 제1항으로부터 정보기술시스템의 기밀성 및 무결성에 대한 새로운 기본권(Grundrecht auf Gewahrleistung der Vertraulichkeit und Integritat informationstechnischer Systeme)을 도출하여 컴퓨터 시스템에 대한 국가 접근에 엄격한 비례성 요건을 확립하였다.
- **BVerfG 2021년 7월 20일 판결(연방경찰법):** 법원은 Quellen-TKU 및 온라인 수색을 허가하는 연방경찰법 규정이 비례성에 어긋난다고 판시하며, 더 구체적인 위협 기준과 강화된 사법적 감독을 요구하였다.

### BSI와 암호화 표준

연방정보보안청(Bundesamt fur Sicherheit in der Informationstechnik, BSI)은 암호화에 관한 기술 지침과 권고를 개발한다. BSI TR-02102는 정부 및 핵심 기반시설 사용을 위한 권장 암호 알고리즘과 키 길이를 명시한다. BSI는 백도어 없는 강력한 암호화를 기본적인 사이버보안 조치로 일관되게 권고한다.

## ECHR & EU

### 유럽인권재판소

**Podchasov v. Russia (사건번호 33696/19, 2024년 2월 13일 판결):** 획기적 판결에서 법원은 메시징 서비스에 정보기관을 위한 메시지 복호화를 요구하는 러시아 법률이 협약 제8조를 위반한다고 판시하였다. 법원은 특정 대상에 대한 감시를 위해 모든 사용자의 암호화를 약화시키도록 요구하는 것은 "민주사회에서 필요한" 것이 아니라고 판시하였다. 주요 판시 사항:

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg/1280px-Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg" alt="유럽인권재판소가 자리한 스트라스부르의 인권 빌딩." loading="lazy" />
<figcaption>유럽인권재판소가 자리한 스트라스부르의 인권 빌딩.<span class="credit">Gzen92, <a href="https://commons.wikimedia.org/wiki/File:Cour_europ%C3%A9enne_des_droits_de_l%27homme_(Strasbourg)_(2).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

- 암호화는 통신의 비밀을 보호하며, 나아가 표현의 자유를 포함한 다른 협약상 권리를 보호한다.
- 복호화 역량의 요구는 모든 사용자의 암호화를 약화시키는 것으로, 이는 비례적이지 않다.
- 덜 침해적인 대안(표적화된 감시 조치)이 존재하며, 이를 우선적으로 사용해야 한다.
- 러시아 체계에서의 적절한 보호장치의 부재가 위반을 가중시켰다.

**텔레그램 관련 사건:** 회사가 복호화 키 제공을 거부한 후 러시아 정부의 텔레그램 메신저 차단 시도(2018-2020)는 ECHR와 관련된 중요한 소송을 발생시켰다. 텔레그램이 키를 제공하지 않은 채 차단이 결국 해제되었지만, 이 사건은 복호화 의무 집행의 실질적·법적 어려움을 보여주었다.

### EU 정책 입장

암호화에 대한 EU의 입장은 보안 기관과 프라이버시 옹호자 간의 긴장 속에서 변화해 왔다:

**이사회 암호화 결의(2020년 12월):** EU 이사회는 "암호화를 통한 보안과 암호화에도 불구한 보안"이라는 결의를 채택하여, 강력한 암호화의 중요성을 인정하면서 "합법적 접근" 해결책을 촉구하였다. 이 결의는 백도어 의무화에는 이르지 않았지만 접근을 가능하게 하는 기술적 해결책에 대한 정치적 압력을 시사하였다.

**NIS2 지침(Directive (EU) 2022/2555):** 네트워크 및 정보 보안 지침은 핵심 분야의 주체에게 적절한 보안 조치를 이행하도록 요구하며, 암호화를 주요 보호 조치로 식별한다. 이 지침은 암호화를 약화시키기보다 촉진한다.

### 아동성착취물규정(CSAR) 제안

유럽위원회의 2022년 CSAR 제안은 메시징 서비스 제공자에게 암호화 전 암호화된 메시지의 클라이언트측 스캐닝을 통해 아동성착취물(CSAM)을 탐지하고 신고하도록 요구할 수 있다. 이 제안은 다음으로부터 반대에 직면하였다:

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Berlaymont_building_2015.jpg/1280px-Berlaymont_building_2015.jpg" alt="브뤼셀의 유럽연합 집행위원회 본부 베를레몽 빌딩." loading="lazy" />
<figcaption>브뤼셀의 유럽연합 집행위원회 본부 베를레몽 빌딩.<span class="credit">Andersen Pecorone, <a href="https://commons.wikimedia.org/wiki/File:Berlaymont_building_2015.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

- **유럽데이터보호감독관:** 이 제안이 기본권과 양립할 수 없다고 비판하였다.
- **유럽의회:** 암호화된 통신의 일반적 스캐닝에 반대하면서 제안을 크게 수정하였다.
- **기술계:** 300명 이상의 학자가 클라이언트측 스캐닝이 종단간 암호화를 근본적으로 훼손한다는 공개 서한에 서명하였다.

2026년 현재, 유럽의회가 암호화의 약화를 요구하지 않는 표적화된 대안을 옹호하면서 협상이 계속되고 있다.

### EU 사이버보안법(Regulation (EU) 2019/881)

사이버보안법은 ENISA(EU 사이버보안청)를 EU의 상설 사이버보안 기관으로 설립하고 유럽 사이버보안 인증 체계를 창설한다. 이 법률은 GDPR 제32조의 적절한 기술적·조직적 보안 조치 요건에 부합하여 강력한 암호화를 기본적인 보안 조치로 촉진한다.

## 비교 분석

### 백도어 의무

검토된 어떤 관할권도 명시적인 암호화 백도어 의무를 제정하지 않았다. 미국이 CALEA의 감청 역량 요건과 Apple 대 FBI 분쟁을 통해 가장 가까이 다가갔다. 독일은 정책적으로 백도어에 명시적으로 반대하였다. ECHR의 Podchasov 판결은 46개 유럽평의회 회원국에 걸쳐 백도어 의무에 대한 중대한 법적 장애물을 형성한다. 한국의 입장은 개인정보 보호를 위한 강력한 암호화 촉진을 통해 암묵적으로 백도어를 거부한다.

### 대안적 접근 전략

관할권들은 암호화를 해제하지 않으면서 암호화된 정보에 접근하기 위한 서로 다른 전략을 발전시켜 왔다:
- **독일:** 단말을 대상으로 하는 출발지 통신 감시(Quellen-TKU).
- **미국:** 제3자 포렌식 도구; 합법적 해킹; 법적 절차를 통한 강제 공개.
- **한국:** 제공자 협력 의무; 포렌식 기술.
- **EU:** 클라이언트측 스캐닝 제안(논쟁 중); 전자증거규정.

### 헌법적/인권적 제약

독일의 정보기술시스템 기본권(IT 시스템 무결성에 대한 기본권)과 ECHR의 Podchasov 판결은 암호화된 시스템에 대한 정부 접근에 가장 강력한 헌법적/인권적 제약을 제공한다. 미국의 수정헌법 제4조 및 제5조는 상당하지만 덜 절대적인 보호를 제공한다. 한국의 통신비밀보호법 체계는 사법적 허가 요건을 통한 절차적 보호를 제공한다.

### 수출 통제

네 관할권 모두 암호화 수출 통제를 위한 바세나르 협정 체계에 참여하나, 이행은 다양하다. 미국이 가장 광범위한 수출 통제 체제(EAR)를 갖고 있다. EU 이중용도규정(2021/821)은 회원국 간 통제를 조화시킨다. 한국은 전략물자교역법을 통해 바세나르를 이행한다.

## 연혁

| 연도 | 관할권 | 사건 |
|------|--------|------|
| 1993 | 미국 | Clipper Chip 키 에스크로 제안 발표; 최종 폐기 |
| 1994 | 미국 | CALEA 제정; 통신 감청 역량 요구 |
| 1999 | 미국 | "암호 전쟁" 이후 암호화 수출 통제 완화 |
| 2008 | 독일 | 연방헌법재판소: IT 시스템 무결성에 대한 기본권 확립 |
| 2014 | 미국 | Riley v. California: 휴대전화 수색에 영장 필요 |
| 2016 | 미국 | 샌버나디노 아이폰을 둘러싼 Apple 대 FBI 분쟁; 제3자 접근으로 소각 |
| 2018 | 미국 | Carpenter v. United States: 기지국 위치 정보에 영장 필요 |
| 2018 | 러시아 | 복호화 키 제공 거부 후 텔레그램 차단 |
| 2020 | EU | 이사회 암호화 결의: "암호화를 통한 그리고 암호화에도 불구한 보안" |
| 2021 | 독일 | 연방헌법재판소가 연방경찰법 Quellen-TKU 규정을 위헌 판결 |
| 2022 | EU | NIS2 지침 채택; 보안 조치로서 암호화 촉진 |
| 2022 | EU | CSAR 제안; 클라이언트측 스캐닝 논쟁 시작 |
| 2024 | ECHR | Podchasov v. Russia: 의무적 복호화가 제8조를 위반 |
| 2024 | 한국 | 개인정보보호위원회가 개인정보에 대한 암호화 요건 강화 |

## 참고 문헌

### 한국
- 통신비밀보호법. 출처: https://elaw.klri.re.kr/
- 개인정보 보호법. 출처: https://elaw.klri.re.kr/
- 국가정보원, 한국암호모듈검증프로그램(KCMVP). 출처: https://www.nis.go.kr/

### 미국
- Communications Assistance for Law Enforcement Act (CALEA), 47 U.S.C. Sections 1001-1010. 출처: https://www.law.cornell.edu/uscode/text/47/chapter-9/subchapter-I
- Riley v. California, 573 U.S. 373 (2014).
- Carpenter v. United States, 585 U.S. 296 (2018).
- In re Search of Apple iPhone, No. ED 15-0451M (C.D. Cal. 2016) (Apple 대 FBI).

### 독일
- BVerfG, BVerfGE 120, 274 (정보기술시스템 기본권), 2008년 2월 27일.
- Telekommunikationsgesetz (TKG) 제170조. 출처: https://www.gesetze-im-internet.de/tkg_2021/
- Strafprozessordnung (StPO) 제100a조. 출처: https://www.gesetze-im-internet.de/stpo/
- BSI TR-02102, "암호화 메커니즘." 출처: https://www.bsi.bund.de/

### ECHR & EU
- Podchasov v. Russia, 사건번호 33696/19, 유럽인권재판소 2024년 2월 13일 판결.
- EU 이사회, "암호화에 관한 결의," 2020년 12월 14일.
- Directive (EU) 2022/2555 (NIS2). 출처: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Regulation (EU) 2019/881 (사이버보안법). 출처: https://eur-lex.europa.eu/eli/reg/2019/881/oj
