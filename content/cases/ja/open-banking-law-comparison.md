---
id: "open-banking-law-comparison"
name: "オープンバンキング規制：法域横断的比較"
date: "2026-03-16"
nationality: "グローバル"
occupation: ["法的分析", "比較法", "金融規制"]
image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Euro_bank_notes_centered_%2850s%2C_100s%2C_500s%29%2C_maestro_card%2C_master_card_%E2%80%94_Mattes_2006-05-12.jpg"
imageCredit: "User:Mattes, <a href=\"https://commons.wikimedia.org/wiki/File:Euro_bank_notes_centered_(50s,_100s,_500s),_maestro_card,_master_card_%E2%80%94_Mattes_2006-05-12.jpg\">Wikimedia Commons</a>, Public domain"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Open_banking"
lastUpdated: "2026-03-16"
---

## 概要

オープンバンキング規制は、標準化されたアプリケーション・プログラミング・インターフェース（API）を通じて、従来の銀行とサードパーティプロバイダー（TPP）間の金融データ共有を義務付けまたは促進するものであり、金融サービスの競争環境を根本的に再形成している。規制アプローチは、欧州連合のPayment Services Directive 2（PSD2、Directive (EU) 2015/2366）およびその後継であるPSD3（2023年提案）に基づく包括的な立法的義務から、米国の消費者金融保護局（CFPB）のDodd-Frank法第1033条を実施するPersonal Financial Data Rights Ruleに基づく進化する枠組み、韓国のCredit Information Use and Protection Act（신용정보의 이용 및 보호에 관한 법률、マイデータ・イニシアティブ）に基づく先進的なデータ共有義務まで多岐にわたる。ドイツはEU加盟国として、Payment Services Supervision Act（Zahlungsdiensteaufsichtsgesetz、ZAG）を通じてPSD2を実施する一方、その強力な銀行セクターがコンプライアンス実務およびAPI標準の策定の双方に影響を与えてきた。これらの枠組みは、消費者の同意、データポータビリティ、API標準化、責任配分、競争政策といった相互に関連する課題に取り組んでおり、金融包摂、イノベーション、プライバシーに対して重大な影響を持っている。

## 比較表

| 側面 | 韓国 | 米国 | ドイツ | EU |
|------|------|------|--------|-----|
| **主要法令** | Credit Information Use and Protection Act（マイデータ）；Electronic Financial Transactions Act | Dodd-Frank Act § 1033；CFPB Personal Financial Data Rights Rule（2024年） | ZAG（PSD2実施）；KWG | PSD2（Directive 2015/2366）；PSD3/PSR（2023年提案） |
| **規制モデル** | 強制API共有；政府主導のマイデータ | 強制アクセス権；進化する連邦規則 | 強制（PSD2）；専用インターフェースによるXS2A | 強制；顧客許可によるデータアクセス |
| **データ範囲** | 包括的（銀行、保険、証券、通信、公的データ） | 対象データプロバイダーが保有する金融データ | 支払口座データ；PSD2の範囲 | 支払口座データ；PSD3/FIDAにより拡大 |
| **API標準** | マイデータAPI標準（金融保安院） | 単一標準なし；業界標準としてFDX | Berlin Group NextGenPSD2；独自API | 単一EU標準なし；Berlin Group、STET、UK OBIE |
| **同意枠組み** | 明示的同意；マイデータ同意の一元管理 | 消費者の承認；撤回権 | GDPR + PSD2の明示的同意；SCA | PSD2第94条に基づく明示的同意；GDPRとの整合 |
| **規制当局** | 金融委員会（FSC）；金融監督院（FSS） | CFPB；OCC；連邦準備制度理事会 | BaFin；ドイツ連邦銀行 | EBA；各国所管当局 |
| **無権限取引の責任** | 金融機関が初期負担 | データアクセスの提供者；§ 1033規則に基づき進化中 | 決済サービスプロバイダー（PSD2第73-74条） | 支払人のPSP；無権限取引に対する限定的責任（50ユーロ） |

## 韓国

### 法的枠組み

韓国は、マイデータ（마이데이터）イニシアティブを通じて、世界で最も先進的なオープンバンキング・オープンファイナンス体制の一つを構築し、データポータビリティを銀行業を超えて保険、証券、通信、政府サービスにまで拡大している：

- **Credit Information Use and Protection Act（신용정보의 이용 및 보호에 관한 법률、2020年改正）：** 韓国のマイデータ体制の基盤となる法律であり、オープンファイナンスを可能にするために2020年に包括的に改正された：
  - **第2条――定義：** 「個人信用情報」を広範に定義し、金融取引記録、信用評価、保険・証券データ、その他財務的に関連する個人データを包含する。
  - **第22条の9――マイデータ事業：** マイデータ事業ライセンスカテゴリー（개인신용정보 전송요구권）を設立し、認可された事業者が複数の金融機関からの消費者許可データを利用して、データの集約、分析、パーソナライズされた金融サービスの提供を行うことを認可する。
  - **第33条の2――データポータビリティの権利（전송요구권）：** 個人に対し、データ保有者（銀行、保険会社、証券会社）から認可されたマイデータ事業者または本人に対して、標準化された電子形式で個人信用情報の送信を要求する権利を付与する。
  - **第39条の3――API標準：** 金融委員会に対し、金融機関間の相互運用性を確保するため、データ送信のためのAPI標準および技術仕様を定める権限を付与する。
- **Electronic Financial Transactions Act（전자금융거래법）：** 電子決済サービスを規律し、マイデータ体制を補完する決済開始および口座情報サービスの法的枠組みを確立する。
- **Financial Innovation Support Special Act（금융혁신지원 특별법、2019年）：** 革新的な金融サービスのための規制サンドボックスを設立し、フィンテック企業が最長4年間の緩和された規制条件下でオープンバンキングアプリケーションをテストすることを可能にする。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Government_Complex_Seoul_Main_Building.jpg/1280px-Government_Complex_Seoul_Main_Building.jpg" alt="政府ソウル庁舎本館" loading="lazy" />
<figcaption>韓国のオープンバンキング制度を所管する金融委員会が入る政府ソウル庁舎。<span class="credit">Seoul Institute, <a href="https://commons.wikimedia.org/wiki/File:Government_Complex_Seoul_Main_Building.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

### 主要原則

韓国のマイデータシステムは2021年12月1日に正式に開始され、金融委員会がマイデータ事業者のライセンス付与および監督を管轄している。2025年時点で、従来の銀行、フィンテックスタートアップ、テクノロジー企業を含む60以上の事業者がマイデータ事業ライセンスを保有している。このシステムは、韓国金融決済院（KFTC、금융결제원）が運営する集中型APIインフラを使用し、データ交換のための標準化されたインターフェースを提供している。

マイデータ体制は、欧州やアメリカの同等の制度と比較して、データ範囲において顕著に広範である：

- **フェーズ1（2021-2022年）：** 銀行取引データ、クレジットカードデータ、保険データ。
- **フェーズ2（2023-2024年）：** 証券データ、通信データ、公共料金データ。
- **フェーズ3（2025-2026年）：** 医療データ、政府行政データに拡大し、包括的な個人データポータビリティエコシステムへ向かう。

金融保安院（FSI、금융보안원）はマイデータAPI標準を公表・維持しており、OAuth 2.0認証を備えたJSON形式のRESTful APIを義務付け、対象となるすべての金融機関に専用APIエンドポイントの実装を要求している。

### 注目すべき事例

- **FSCマイデータライセンス取消し――バンクサラダ（2024年）：** FSCは、脆弱性評価により集約された消費者金融データが同意された保存期間を超えて保存されていたことが判明し、Credit Information Act第20条の2に違反していたとして、主要マイデータ事業者バンクサラダ（뱅크샐러드）に対し是正警告を発した。
- **トスのデータポータビリティ拡大事例（2023年）：** トス（비바리퍼블리카）はFSCに対し、マイデータ枠組みの下で送信可能なデータの範囲を保険証券の詳細および証券ポートフォリオデータに拡大することを請願し、成功裏にフェーズ2の展開を加速させた。
- **KB国民銀行APIコンプライアンス命令（2023年）：** FSSは、KB国民銀行の専用インターフェースがマイデータAPI技術仕様で求められる99.5%の可用性基準を一貫して満たせなかったことを受け、Electronic Financial Transactions Actに基づく是正命令を課し、APIパフォーマンスの改善を命じた。

## 米国

### 連邦枠組み

米国は、CFPBによるDodd-Frank Act第1033条の実施を通じて、強制的なオープンバンキング枠組みへと移行してきた：

- **Dodd-Frank Wall Street Reform and Consumer Protection Act、第1033条（12 U.S.C. § 5533）：** 2010年に制定された第1033条は、対象事業者（銀行、信用組合、ノンバンク金融会社）が消費者の要求に応じて、当該対象事業者から取得した消費者金融商品またはサービスに関する情報（取引データ、口座残高情報、口座からの支払いを開始するために必要な情報を含む）を消費者に利用可能にしなければならないと規定する。
- **CFPB Personal Financial Data Rights Rule（最終規則、2024年10月）：** CFPBは、第1033条に基づく待望の施行規則を最終化し、以下を確立した：
  - **対象データ：** 取引情報、口座残高データ、支払開始情報、消費者金融商品に適用される条件。機密商業情報、独自アルゴリズム、不正防止のために収集された情報は除外される。
  - **対象データプロバイダー：** 預金取扱機関、ノンバンク金融機関、クレジットカード発行者、消費者金融データを管理するその他の事業者。資産規模に基づく段階的実施。
  - **サードパーティアクセス：** 認可されたサードパーティは、消費者の明示的なインフォームド・コンセントに基づき、開発者インターフェース（API）を通じて消費者金融データにアクセスできる。本規則は、サードパーティに対し、データ収集を認可された目的に「合理的に必要な」範囲に限定することを要求する。
  - **消費者の承認と撤回：** 消費者はデータアクセスを積極的に承認しなければならず、いつでも承認を撤回できる。承認は毎年更新する必要があり、再承認には消費者の積極的な行動が求められる。
  - **データセキュリティ：** 対象データプロバイダーおよび認可されたサードパーティは、Gramm-Leach-Bliley Act（15 U.S.C. § 6801）のセーフガードを含む適用法に一致するセキュリティ慣行を維持しなければならない。
  - **実施タイムライン：** 最大規模のデータプロバイダー（資産5,000億ドル超）は2026年4月までに遵守；中規模機関は2027年まで；小規模機関は2028-2030年まで。
- **Gramm-Leach-Bliley Act（GLBA、15 U.S.C. §§ 6801-6809）：** オープンバンキングのデータ共有と相互作用する金融プライバシーおよびデータセキュリティ要件を確立し、金融機関に対し管理的、技術的、物理的なセーフガードを通じて消費者金融情報を保護することを要求する。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Consumer_Financial_Protection_Bureau_%2853844898134%29.jpg/1280px-Consumer_Financial_Protection_Bureau_%2853844898134%29.jpg" alt="ワシントンD.C.の消費者金融保護局(CFPB)本部" loading="lazy" />
<figcaption>ドッド・フランク法第1033条に基づき消費者の金融データアクセスを規律する消費者金融保護局(CFPB)の本部。<span class="credit">ajay_suresh, <a href="https://commons.wikimedia.org/wiki/File:Consumer_Financial_Protection_Bureau_(53844898134).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

### 業界標準

単一の義務付けられたAPI標準がない中、米国のオープンバンキングエコシステムは業界主導の標準化に依拠してきた：

- **Financial Data Exchange（FDX）：** 70以上の金融機関およびデータアグリゲーターが採用するFDX API標準を策定した非営利業界コンソーシアム。FDX 6.0（2024年）はCFPB第1033条への完全準拠を支援する。
- **スクリーンスクレイピングの段階的廃止：** CFPB規則は、スクリーンスクレイピング（認証情報ベースのデータ集約）からAPIベースのアクセスへの移行を事実上義務付け、長年のセキュリティおよび信頼性の懸念に対応する。データプロバイダーは、商業的に合理的なパフォーマンス基準を備えた開発者インターフェースを維持しなければならない。

### 注目すべき事例

- **CFPB v. TransUnion（2024年）：** CFPBは、TransUnionがFair Credit Reporting Act（FCRA）の要求に基づき消費者に対する正確な金融データアクセスを提供しなかったとして執行措置を追及し、第1033条枠組みに基づくデータポータビリティ義務への影響を与えた。
- **Plaid, Inc. 訴訟（2021-2023年）：** 複数の集団訴訟において、米国の主要データアグリゲーション仲介業者であるPlaidが、銀行のログイン画面を模倣した欺瞞的なインターフェースを通じて消費者の銀行認証情報を収集し、消費者が承認した以上のデータにアクセスしていたと申し立てられた。Plaidは2022年に統合集団訴訟において5,800万米ドルで和解した。
- **Capital One対データアグリゲーター紛争（2020-2023年）：** Capital Oneによるデータアグリゲーターのスクリーンスクレイピングアクセスのブロック、およびその後のAPIベースアクセスに関する交渉は、銀行のデータ管理と消費者のデータポータビリティ権の間の緊張関係を浮き彫りにし、CFPBの規則策定プロセスに直接影響を与えた。
- **Consumer Financial Data Rights規則策定訴訟（2025年）：** 銀行業界団体（American Bankers Association、Bank Policy Institute）はCFPBの第1033条規則に法的異議を申し立て、同規則がCFPBの制定法上の権限を超越し、特に無料でのデータアクセス提供義務に関して不合理なコンプライアンス負担を課していると主張した。

## ドイツ

### 法的枠組み

ドイツは、EUのオープンバンキング枠組みを国内法を通じて実施しており、その銀行セクターの特徴――商業銀行、貯蓄銀行（Sparkassen）、協同組合銀行（Genossenschaftsbanken）の三本柱体制を含む――が実施の動態を形成している：

- **Payment Services Supervision Act（Zahlungsdiensteaufsichtsgesetz、ZAG）：** PSD2をドイツ国内法に置換し、以下を含む決済サービスの規制枠組みを確立する：
  - **ZAG第1条第1項――決済サービス：** 口座情報サービス（Kontoinformationsdienste）および決済開始サービス（Zahlungsauslösedienste）――PSD2によって創設された2つの新しいサービスカテゴリー――を含む規制対象の決済サービスを定義する。
  - **ZAG第48条――支払口座へのアクセス（XS2A）：** PSD2第66条（決済開始）および第67条（口座情報）を実施し、口座管理決済サービスプロバイダー（ASPSP）に対し、認可されたサードパーティプロバイダーに専用インターフェースまたは（それが不十分な場合は）顧客向けインターフェース（フォールバックメカニズム）を通じてアクセスを許可することを要求する。
  - **ZAG第49条――強力な顧客認証（SCA）：** PSD2のSCA要件を実施し、電子決済取引および口座アクセスに多要素認証を要求する。
- **German Banking Act（KWG）：** BaFinは、KWGのライセンス枠組みの下でオープンバンキングサービスを提供する決済機関およびフィンテック企業を監督する。
- **BGB §§ 675c-676c（決済サービス規定）：** 無権限取引の責任配分（§ 675u：重大な過失がない場合、消費者の負担は最大50ユーロでPSPが責任を負う）および情報提供義務を含む、決済サービス契約の民法上の枠組み。
- **GDPRおよびBDSG：** オープンバンキングに基づくデータ共有は、処理の適法性（第6条）、目的制限（第5条第1項(b)）、データ主体の権利（第15-22条）を含むGDPR要件に準拠しなければならない。PSD2の同意とGDPRの同意の交差は、重要なコンプライアンス上の課題となっている。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Bundesanstalt_f%C3%BCr_Finanzdienstleistungsaufsicht.jpg/1280px-Bundesanstalt_f%C3%BCr_Finanzdienstleistungsaufsicht.jpg" alt="ドイツ連邦金融監督庁(BaFin)の庁舎" loading="lazy" />
<figcaption>ドイツでオープンバンキングサービスを提供する決済機関を認可・監督する連邦金融監督庁(BaFin)。<span class="credit">Thomas Wolf (Der Wolf im Wald), <a href="https://commons.wikimedia.org/wiki/File:Bundesanstalt_f%C3%BCr_Finanzdienstleistungsaufsicht.jpg">Wikimedia Commons</a>, <a href="http://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></span></figcaption>
</figure>

### 主要原則

ドイツのPSD2実施は、いくつかの特徴的な要因によって形成されてきた：

1. **Berlin Group NextGenPSD2標準：** ドイツは、Berlin GroupのNextGenPSD2 API枠組みの推進力となっており、特にDeutsche Kreditwirtschaft（ドイツ銀行業界委員会）の共同運営インターフェースを通じてドイツの銀行に広く採用されている。
2. **強力な顧客認証（SCA）の実施：** ドイツの銀行はSCAソリューションに多大な投資を行い、アプリベースの認証（pushTAN）と生体認証を組み合わせたアプローチが主流となっている。ドイツ連邦銀行は、SCAの実施により2020年から2024年の間にドイツの決済不正損失が35%減少したと報告している。
3. **貯蓄銀行および協同組合銀行のコンプライアンス：** 900以上の個別機関からなるドイツの貯蓄銀行および協同組合銀行セクターの分散構造は、実施において独自の課題を提起した。集中型ITサービスプロバイダー（貯蓄銀行向けのFinanz Informatik；協同組合銀行向けのAtruvia）が共有APIインフラを開発し、規模の経済を達成した。

### 注目すべき事例

- **BaFin N26オープンバンキングコンプライアンス命令（2022年）：** BaFinは、デジタルバンクN26に対し、サードパーティプロバイダー向け専用インターフェースの不備を是正するよう命じた。同銀行のAPIの可用性が不十分（99%の目標を下回る）であり、認可された口座情報サービスプロバイダーへのアクセスを事実上拒否する不合理なレート制限を課していたことがZAG第48条違反と認定された。
- **連邦通常裁判所（BGH）スクリーンスクレイピング判決（2020年、XI ZR 535/18）：** BGHはPSD2に基づくスクリーンスクレイピングの移行期間について判断し、Commission Delegated Regulation (EU) 2018/389の技術要件を満たす専用インターフェースが完全に稼働する前に、銀行が認可された決済開始サービスプロバイダーによるスクリーンスクレイピングアクセスを一方的にブロックすることはできないと判示した。
- **ドイツ連邦銀行PSD2免除裁定（2023年）：** ドイツ連邦銀行は、PSD2 SCA免除の所管当局として、Delegated Regulation第18条に基づく取引リスク分析（TRA）免除の適用を明確にする決定を公表し、決済サービスプロバイダーの不正率が指定された閾値を下回っている場合、500ユーロ未満の低リスク取引についてSCAなしで進行することを認めた。
- **BaFinフィンテックライセンス手続き（2024年）：** BaFinは、オープンバンキングサービスの提供を求める複数のドイツのフィンテック企業に対し決済機関ライセンスを付与し、ZAGに基づくAPIベースの金融データ仲介業者の規制上の取扱いに関する先例を確立した。

## ECHR / EU枠組み

### 条約条文

欧州人権条約は、オープンバンキング規制に適用される基本原則を提供する：

- **第8条――私生活および家庭生活の尊重を受ける権利：** 金融データ共有は、私生活の構成要素としての個人データに対する第8条の保護に関係する。ECtHRは、金融情報が第8条により保護される個人データを構成することを認めている（M.N. and Others v. San Marino, 2015, App. No. 28005/12）。いかなる強制的データ共有体制も、第8条第2項の比例性要件を満たさなければならない。
- **第1議定書第1条――財産の保護：** 銀行が保有する金融データは、銀行（独自の事業情報として）と消費者（権利を有する個人データとして）の双方の「所有物」を構成し得る。オープンバンキング義務を通じたかかるデータの強制共有は第1議定書の保護に関わり、データ共有が正当な目的に資し、比例性を維持することが求められる。
- **第6条――公正な裁判を受ける権利：** オープンバンキング枠組みに基づく規制執行の対象となる消費者および金融機関は、規制決定の司法審査へのアクセスを含む公正な手続きを受ける権利を有する。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Piece_of_Berlin_Wall_in_front_of_the_European_Court_of_Human_Rights%2C_Strasbourg.jpg" alt="ストラスブールの欧州人権裁判所前に置かれたベルリンの壁の一部" loading="lazy" />
<figcaption>ストラスブールの欧州人権裁判所。条約第8条は個人の金融データのプライバシーを保護する。<span class="credit">francois from Strasbourg, france, <a href="https://commons.wikimedia.org/wiki/File:Piece_of_Berlin_Wall_in_front_of_the_European_Court_of_Human_Rights,_Strasbourg.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

### EU立法枠組み

- **PSD2（Directive (EU) 2015/2366）：** EUオープンバンキングの基盤法令であるPSD2は、2つの主要なイノベーションを導入した：(1)認可されたサードパーティプロバイダー（TPP）が口座情報サービス（AIS）を通じて消費者の支払口座データに（消費者の同意を得て）アクセスし、決済開始サービス（PIS）を通じて支払いを開始する権利；(2)電子決済のための強力な顧客認証（SCA）要件。PSD2は2019年9月14日以降、全EU加盟国で完全実施されており、SCA規定は2020年12月31日から適用されている（延長された移行期間の後）。
- **PSD3およびPayment Services Regulation（PSR）（2023年6月提案）：** 欧州委員会は、PSD2の認識された欠点に対処するため、改訂指令（PSD3）および直接適用される規則（PSR）によるPSD2の置換を提案した：
  - **強化されたAPIパフォーマンス基準：** PSRは、銀行がAPIパフォーマンスの低さを通じてTPPアクセスを「ソフトブロック」する問題に対処し、専用インターフェースの定量的パフォーマンス基準を義務付ける。
  - **IBAN/名前照合：** クレジットトランスファーの受取人照合の義務化により、詐欺を削減する。
  - **オープンファイナンスへの拡大：** PSD3/PSRが支払口座に焦点を当てる一方、提案されたFinancial Information Data Access（FIDA）規則はデータ共有を保険、年金、投資、信用データに拡大し、オープンバンキングからオープンファイナンスへの移行を実現する。
  - **責任枠組みの改革：** PSRは、無権限取引に関するASPSPとTPP間の責任配分を明確化し、機関間の紛争を招いたPSD2の曖昧さに対処する。
- **Financial Information Data Access（FIDA）規則（2023年6月提案）：** FIDAの提案は、オープンバンキングモデルを包括的なオープンファイナンス枠組みに拡大する：
  - 金融データの保有者（銀行、保険会社、投資会社、年金プロバイダー）に対し、標準化されたインターフェースを通じて認可された金融情報サービスプロバイダー（FISP）に消費者金融データを利用可能にすることを要求する。
  - 技術標準の策定、紛争解決、報酬体系の設定のための業界主導のガバナンス機関として「金融データ共有スキーム」を確立する。
  - 金融データ共有のセクター別規則を確立しつつ、GDPRのデータポータビリティ原則と整合する。
- **GDPR（Regulation (EU) 2016/679）：** GDPRのデータ保護枠組みはオープンバンキングと広範に交差する：
  - **第6条第1項(c)――法的義務：** 金融機関は、PSD2/PSR要件に基づくデータ共有の適法根拠として法的義務に依拠することができる。
  - **第20条――データポータビリティの権利：** PSD2のデータアクセス規定を補完するが、GDPRのデータポータビリティとPSD2のアクセス権の範囲は完全には一致しない。
  - **第7条――同意の条件：** データ共有の適法根拠が同意である場合、自由に与えられた、特定の、情報に基づく、明確な同意に関するGDPR要件が満たされなければならない。

### 主要判例および決定

- **EBA PSD2 APIパフォーマンスに関する意見（2023年）：** 欧州銀行監督機構は、EU全体の専用インターフェースの30%が許容可能なパフォーマンス基準を満たしていないとする意見を公表し、各国所管当局に対し非準拠の口座管理PSPに対する執行措置を講じることを勧告し、PSRへの定量的APIパフォーマンス基準の組み込みを支持した。
- **CJEU Case C-306/20, Heureka Group（2023年）：** 直接的なオープンバンキング事例ではないが、CJEUの競争法に基づくプラットフォームデータアクセスに関する判決は、支配的な金融機関が公正、合理的、かつ非差別的な条件でデータアクセスを提供する義務に関連する原則を確立した。
- **EDPB PSD2とGDPRの相互作用に関するガイドライン（2020年、Guidelines 06/2020）：** EDPBは、PSD2の同意要件とGDPRのデータ保護原則の相互作用を明確にするガイドラインを採択し、口座アクセスに関するPSD2の同意がGDPRの同意要件を自動的に満たすものではないこと、およびデータ最小化原則がTPPのデータ収集に適用されることを確立した。

## 比較分析

| 次元 | 韓国 | 米国 | ドイツ / EU | ECHR枠組み |
|------|------|------|-------------|------------|
| **規制の成熟度** | 先進的；2021年からマイデータが稼働 | 初期段階；第1033条規則が2024年に最終化 | 確立；2019年からPSD2；PSD3審議中 | 人権基準 |
| **データ範囲** | 最広範：銀行、保険、証券、通信、公的データ | 支払口座および金融商品データ | 支払口座（PSD2）；FIDAにより拡大中 | 私生活としての金融データ（第8条） |
| **API標準化** | 集中型マイデータAPI標準 | 市場主導（FDX）；政府による義務付けなし | Berlin Group NextGenPSD2；各国の差異あり | 該当なし |
| **スクリーンスクレイピング** | マイデータ事業者には禁止 | 第1033条規則により段階的廃止を義務付け | PSD2の下で禁止（専用インターフェース義務） | 該当なし |
| **競争への影響** | フィンテックの成長を加速；60以上のマイデータライセンス保有者 | 競争の増加が期待される；銀行の抵抗あり | 混合的：フィンテックの成長だが銀行も適応 | データにおける財産権（第1議定書） |
| **消費者の採用** | 高い；2025年時点で3,000万人以上のマイデータユーザー | 初期段階；規則の実施に依存 | 中程度；TPP利用は増加中 | 該当なし |

## 年表

| 年 | 法域 | 画期的出来事 |
|----|------|-------------|
| 2007 | EU | Payment Services Directive（PSD1）採択 |
| 2010 | 米国 | Dodd-Frank Act第1033条制定 |
| 2015 | EU | PSD2採択（Directive (EU) 2015/2366） |
| 2017 | 韓国 | マイデータのためのCredit Information Act改正プロセス開始 |
| 2018 | EU | PSD2置換期限（1月13日） |
| 2018 | ドイツ | PSD2の置換のためZAG改正 |
| 2019 | EU | PSD2のXS2AおよびSCA規定が発効（9月14日） |
| 2019 | 韓国 | Financial Innovation Support Special Act制定 |
| 2020 | 韓国 | マイデータのためCredit Information Actを包括改正 |
| 2020 | EU | PSD2/GDPRの相互作用に関するEDPBガイドライン |
| 2020 | ドイツ | BGHスクリーンスクレイピング移行判決 |
| 2021 | 韓国 | マイデータシステム正式開始（12月1日） |
| 2022 | 米国 | CFPBが第1033条規則策定を推進（SBREFA概要） |
| 2022 | ドイツ | BaFinがN26にAPIアクセスの改善を命令 |
| 2023 | EU | 欧州委員会がPSD3、PSR、FIDAを提案 |
| 2023 | EU | PSD2 APIパフォーマンスの欠陥に関するEBA意見 |
| 2023 | 韓国 | マイデータフェーズ2（証券・通信データ）開始 |
| 2024 | 米国 | CFPBがPersonal Financial Data Rights Ruleを最終化（10月） |
| 2025 | 米国 | 銀行業界による第1033条規則への法的異議 |
| 2025 | 韓国 | マイデータが3,000万人のユーザーに到達；フェーズ3計画中 |
| 2026 | 米国 | 最大規模のデータプロバイダーが第1033条規則を遵守しなければならない |
| 2026 | EU | PSD3/PSRの採択および置換期間開始が見込まれる |

## 参考文献

1. Directive (EU) 2015/2366 of the European Parliament and of the Council on payment services in the internal market (PSD2), OJ L 337, 23 December 2015.
2. European Commission, Proposal for a Regulation on payment services in the internal market (PSR), COM(2023) 367 final, 28 June 2023.
3. European Commission, Proposal for a Directive on payment services and electronic money services (PSD3), COM(2023) 366 final, 28 June 2023.
4. European Commission, Proposal for a Regulation on a framework for Financial Data Access (FIDA), COM(2023) 360 final, 28 June 2023.
5. United States, Dodd-Frank Wall Street Reform and Consumer Protection Act, Section 1033, 12 U.S.C. § 5533 (2010).
6. CFPB, "Personal Financial Data Rights; Final Rule," 89 Fed. Reg. [____], October 2024.
7. South Korea, Credit Information Use and Protection Act (신용정보의 이용 및 보호에 관한 법률), as amended 2020.
8. South Korea, Financial Innovation Support Special Act (금융혁신지원 특별법), 2019.
9. Zahlungsdiensteaufsichtsgesetz (ZAG), Federal Law Gazette I, 2017, as amended.
10. Commission Delegated Regulation (EU) 2018/389 supplementing PSD2 with regard to regulatory technical standards for strong customer authentication, OJ L 69, 13 March 2018.
11. EDPB, "Guidelines 06/2020 on the interplay of the Second Payment Services Directive and the GDPR," Version 2.0, 15 December 2020.
12. EBA, "Opinion on the Functioning of the PSD2 Access to Account Framework," EBA-Op-2023-01, 2023.
13. Regulation (EU) 2016/679 (General Data Protection Regulation), OJ L 119, 4 May 2016.
14. ECtHR, M.N. and Others v. San Marino, App. No. 28005/12, 7 July 2015.
15. BGH, Judgment of 18 March 2020, XI ZR 535/18, on PSD2 screen scraping transition.
16. Plaid, Inc., Class Action Settlement Agreement, No. 4:20-cv-03056 (N.D. Cal. 2022).
17. Financial Data Exchange (FDX), "FDX API Standard v6.0," 2024.
18. Korea Financial Telecommunications and Clearings Institute (KFTC), "MyData API Technical Specification," 2021, updated 2024.
19. Deutsche Bundesbank, "PSD2 Implementation Report," 2023.
20. Gramm-Leach-Bliley Act, 15 U.S.C. §§ 6801-6809.
