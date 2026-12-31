---
id: "digital-signatures-law-comparison"
name: "電子署名：法域横断的法的分析"
date: "2026-03-11"
nationality: "比較"
occupation: ["技術法", "契約法", "認証"]
image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Berlaymont_building_%28DSCF7542-DSCF7548%29.jpg/1280px-Berlaymont_building_%28DSCF7542-DSCF7548%29.jpg"
imageCredit: "Trougnouf (Benoit Brummer), <a href=\"https://commons.wikimedia.org/wiki/File:Berlaymont_building_(DSCF7542-DSCF7548).jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by/4.0\">CC BY 4.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Digital_signature"
lastUpdated: "2026-03-11"
---

## 概要

電子署名（전자서명）――署名者の身元および署名された電子文書の完全性を認証する暗号メカニズム――は、現代の商取引、行政、および法的取引の基盤となっている。韓国は包括的な電子署名立法の最も早い導入国の一つであり、1999年に電子署名法（전자서명법）を制定し、政府認定の公開鍵基盤（PKI）システムを確立した。この法律は2020年に根本的に改革され、政府認定証明書の独占が廃止され、ブロックチェーンベースや生体認証による署名を含むすべての形態の電子署名を承認する技術中立的な枠組みが導入された。米国は2つの補完的な法律文書を通じて電子署名に対処している。連邦のElectronic Signatures in Global and National Commerce Act（E-SIGN Act, 15 U.S.C. Sections 7001-7031、2000年制定）は州際商取引における電子署名の一般的な法的有効性を確立し、Uniform Electronic Transactions Act（UETA、1999年）は49州で採用され、一貫した州レベルの枠組みを提供している。加えて、Government Paperwork Elimination Act of 1998（GPEA）は連邦機関に電子署名の受入れを義務付けた。ドイツのアプローチはEUの電子識別・信頼サービスの枠組み、主としてeIDAS規則（Regulation (EU) No 910/2014）によって形成されており、ドイツはVertrauensdienstegesetz（VDG、信頼サービス法、2017年）を通じてこれを実施し、3段階の電子署名――簡易、先進、および適格――を確立している。適格電子署名（qualifizierte elektronische Signatur）はBGB第126a条に基づき手書き署名と同等の最高の法的効力を有する。欧州レベルでは、eIDAS規則がすべてのEU加盟国にわたる電子署名の統一的な法的枠組みを確立し、2024年4月に採択された改正eIDAS 2.0規則（Regulation (EU) 2024/1183）は欧州デジタルアイデンティティウォレットを導入し、電子属性証明および電子台帳にまで範囲を拡大している。

## 比較表

| 要素 | 韓国 | 米国 | ドイツ | ECHR / EU |
|------|------|------|--------|-----------|
| **主要法令** | 電子署名法（전자서명법、1999年、2020年改革） | E-SIGN Act (2000)；UETA (1999) | VDG (2017)；BGB第126a条 | eIDAS (Regulation 910/2014)；eIDAS 2.0 (Regulation 2024/1183) |
| **規制当局** | 科学技術情報通信部；韓国インターネット振興院（KISA） | NIST；各州務長官 | 連邦ネットワーク庁（Bundesnetzagentur） | 欧州委員会；各国監督機関 |
| **署名の段階** | 電子署名；公認電子署名（2020年廃止）；認定電子署名 | 電子署名（一般、技術中立的） | 簡易、先進、および適格電子署名 | 簡易、先進、および適格電子署名 |
| **最高の法的効力** | 信頼性が認められた電子署名 | 手書きと同等（E-SIGN Act同等性） | 適格電子署名＝手書き（BGB第126a条） | 適格電子署名＝手書き（eIDAS第25条第2項） |
| **PKI要件** | 2020年に政府PKI独占を廃止 | 義務的PKIなし；技術中立的 | VDGに基づく適格信頼サービスプロバイダー | eIDASに基づく適格信頼サービスプロバイダー |
| **越境相互承認** | 二国間協定；限定的な相互承認 | 連邦・州間；限定的な国際的承認 | eIDASに基づくEU域内自動承認 | EU域内完全相互承認（eIDAS第25条第3項） |
| **デジタルアイデンティティウォレット** | モバイル認証が拡大中 | 連邦デジタルアイデンティティウォレットなし | ドイツeIDカード（Personalausweis）；EUウォレット準備中 | 欧州デジタルアイデンティティウォレット（eIDAS 2.0） |
| **悪用に対する罰則** | 3年以下の懲役または3,000万ウォン以下の罰金 | 文脈により異なる；連邦詐欺法が適用 | VDGに基づく罰金；StGB第263a条に基づく刑事詐欺 | 加盟国が罰則を設定；eIDAS 2.0は効果的な制裁を要求 |

## 韓国

### 法的枠組み

韓国の電子署名立法は、同国の急速なデジタル変革と、デジタル基盤の確立に対する政府の積極的なアプローチを反映している。

**電子署名法（전자서명법、1999年）：** 韓国は1999年2月5日に電子署名法を制定し、世界で最も早い包括的な電子署名法の一つとした。元の法律は、科学技術情報通信部が指定する認可認証機関（CA）を通じて管理される政府認定デジタル証明書システム（공인인증서）を確立した。これらの政府認定証明書は、オンラインバンキング、電子政府サービス、保険、証券取引、およびその他多くのデジタル取引において事実上の義務的認証メカニズムとなった。

**旧制度の問題点：** 政府認定証明書システムは、ピーク時には3,600万以上のアクティブ証明書を持つほぼ普遍的な普及を達成したが、重大な批判を受けた。システムはActiveXブラウザプラグインを必要とし、セキュリティの脆弱性およびブラウザ互換性の問題を生じさせた。単一の技術（PKIベースの証明書）を事実上義務付け、認証方法のイノベーションを阻害した。中小企業および個人のユーザーはシステムが煩雑であると感じた。特に証明書をUSBドライブやハードドライブに保存する必要がある点が問題であった。

### 2020年改革

電子署名法は2020年12月10日に施行された根本的な改革を受け、法律制定以来最も重要な変更が実施された。

**政府認定証明書独占の廃止：** 「公認」（공인）と「私設」（사설）の電子署名の区別が撤廃された。すべての電子署名は、信頼性要件を満たす限り、同等の法的扱いを受けるようになった。

**技術中立的な枠組み：** 改革された法律は、基盤技術にかかわらず、電子文書に添付されまたは論理的に関連するあらゆる電子情報を有効な電子署名として承認する。これにより、ブロックチェーンベースの署名、生体認証、モバイルベースの署名、およびその他の新興技術が法的有効性を持つことが可能となった。

**認定電子署名サービス：** 「認定電子署名サービス」（인정 전자서명）の新たなカテゴリーが設けられ、プロバイダーは韓国インターネット振興院（KISA、한국인터넷진흥원）による運用・技術能力の政府評価を受けるが、独占的地位は付与されない。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Korea-Seoul-Yeouido-National_Assembly_Building-04.jpg/1280px-Korea-Seoul-Yeouido-National_Assembly_Building-04.jpg" alt="2020年の電子署名法改正で公認認証書の独占を廃止した韓国国会" loading="lazy" />
<figcaption>2020年の電子署名法改正で公認認証書の独占を廃止した韓国国会<span class="credit">Alain Seguin at Flickr , from Ottawa, Canada, <a href="https://commons.wikimedia.org/wiki/File:Korea-Seoul-Yeouido-National_Assembly_Building-04.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></span></figcaption>
</figure>

### 現在の状況

2020年の改革以降、KakaoTalk認証（Kakaoのモバイルプラットフォームを通じた）、Naver Sign、PASS（モバイル通信事業者を通じた）、および銀行アプリベースの署名を含む、複数の民間電子署名サービスが市場での認知を獲得した。2025年までに、モバイルベースの電子署名は新規署名認証イベントの70%以上を占め、旧政府認定証明書システムに取って代わった。

### 罰則

電子署名の偽造または悪用には、3年以下の懲役または3,000万ウォン以下の罰金の刑事罰が科される。セキュリティ基準の維持を怠った信頼サービスプロバイダーは、認定の停止を含む行政処分を受ける。

## 米国

### 法的枠組み

米国は、技術規制に対する市場主導型ソリューションの一般的な選好を反映し、技術中立的で最小限の規範的なアプローチを電子署名に対して採用した。

**E-SIGN Act (15 U.S.C. Sections 7001-7031, 2000)：** 2000年6月30日にクリントン大統領により署名されたElectronic Signatures in Global and National Commerce Actは、電子署名および記録が電子的形式であることのみを理由として法的効力を否定されないという中核的原則を確立する。同法は「電子署名」を「契約またはその他の記録に添付されもしくは論理的に関連し、かつ当該記録に署名する意図をもって人が実行しまたは採用した電子的な音声、シンボル、またはプロセス」と広く定義している。

**E-SIGNの主要規定：**
- 契約、署名、および記録は電子的形式であることのみを理由として法的効力を否定されない（第7001条(a)）。
- 電子記録に対する消費者の同意は肯定的かつ情報に基づくものでなければならず、特定の開示要件がある（第7001条(c)）。
- 遺言、遺言補足書、遺言信託、養子縁組および離婚文書、裁判所命令、ならびに公共サービスの解約、債務不履行、差押え、および製品リコールに関する通知を含む特定の文書は除外される（第7003条）。
- 本法はUETAの採用または同等の立法を通じて要件を修正する州の権限を保持する（第7002条）。

**Uniform Electronic Transactions Act（UETA、1999年）：** 統一法委員会により公布され、49州およびコロンビア特別区で採用されている（ニューヨーク州のみ独自のElectronic Signatures and Records Actを制定）。UETAは電子記録および署名の法的有効性を確立する並行規則を提供し、帰属、タイミング、およびエラー修正に関する詳細な規定を含む。

### 政府での使用

Government Paperwork Elimination Act（GPEA、1998年）は連邦機関に対し、紙の代替として情報の電子的提出、保持、または開示のオプションを提供することを要求した。2023年のFederal ESIGN Modernization Actは、連邦機関の電子署名使用に関する枠組みを更新し、進化する技術に政府の実務を適合させた。

### 分野別要件

| 分野 | 規制 | 署名要件 |
|------|------|----------|
| 金融サービス | SEC Rule 17a-4；FINRA規則 | 電子記録は書換不能な形式で保存されなければならない |
| 医療 | HIPAA (45 C.F.R. Part 162) | 医療取引における電子署名は認証を確保しなければならない |
| 不動産 | 各州記録法；UETAの例外 | 多くの州が電子公証を受入れ；45州以上でRemote Online Notarization (RON)法 |
| FDA規制 | 21 C.F.R. Part 11 | 医薬品・医療機器の文脈における電子署名は特定の認証要件を満たさなければならない |

### 司法の扱い

裁判所はE-SIGNおよびUETAに基づく電子署名の有効性を一貫して支持してきた。Specht v. Netscape Communications Corp. (306 F.3d 17, 2d Cir. 2002)において、裁判所は電子的な契約成立には合意の表明が必要であると判示し、クリックラップおよびブラウズラップ契約に関する基礎的判例を確立した。

## ドイツ

### 法的枠組み

ドイツの電子署名枠組みは、先駆的な国内アプローチからEU eIDAS規則との完全な統合へと発展した。

**署名法（Signaturgesetz, SigG、1997年）：** ドイツはEU加盟国の中で最初期に電子署名立法を制定し、1997年の署名法は非対称暗号に基づく電子署名および認可された認証サービスプロバイダーの枠組みを確立した。SigGはEU電子署名指令1999/93/ECを実施するため2001年に更新された。

**信頼サービス法（Vertrauensdienstegesetz, VDG、2017年）：** 2016年7月にeIDAS規則が発効したことを受け、ドイツはSigGをVDGに置き換え、eIDASの国内実施法とした。VDGは連邦ネットワーク庁（Bundesnetzagentur）を信頼サービスプロバイダーの監督機関に指定し、適格信頼サービスの行政的枠組みを確立している。

### 3段階の署名システム

ドイツはeIDASを実施し、3段階の電子署名を承認している。

**簡易電子署名（einfache elektronische Signatur）：** 他の電子データに添付されまたは論理的に関連する電子形式のデータであり、署名者が署名に使用するものである。これにはスキャンされた手書き署名、メール中の入力された氏名、およびこれに類する非公式の電子識別子が含まれる。法的効力：証拠として許容されるが、真正性の推定はない。

**先進電子署名（fortgeschrittene elektronische Signatur）：** 署名者に固有に紐づけられ、署名者を識別可能であり、署名者の単独の管理下にあるデータを使用して作成され、署名されたデータに紐づけられて後の変更が検出可能でなければならない。法的効力：より強い証拠価値；企業間取引で一般的に使用される。

**適格電子署名（qualifizierte elektronische Signatur, QES）：** 適格電子署名作成デバイスにより作成され、適格証明書に基づく先進電子署名である。BGB第126a条に基づき、適格電子署名は特定の法律行為に法律が要求する書面形式（Schriftform）を代替することができる。これが手書き署名と同等の法的効力を持つ唯一の段階である。

### 書面形式要件とBGB第126a条

ドイツ法は法的に重要な文書、すなわち一定の基準を超える雇用契約、商業賃貸契約、消費者信用契約、および保証宣言に対して、しばしば書面形式（Schriftform）を要求する。BGB第126a条は、書面形式が規定される場合に適格電子署名が手書き署名の要件を代替することを認めるが、すべての当事者が電子形式の使用に同意することを条件とする。

### ドイツeIDカード

ドイツ身分証明書（Personalausweis）は2010年以来、電子識別機能（eID-Funktion）を搭載し、電子政府サービスおよび民間部門のアプリケーションに対する安全なオンライン認証を可能にしている。2024年時点で、7,000万枚以上のドイツIDカードがeID機能を搭載しているが、オンライン認証の利用率は比較的低い水準にとどまっている。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/4/45/Mustermann_Deutscher_Personalausweis_%282010%29_Vorderseite.jpg" alt="2010年に導入されたドイツ身分証明書の見本。ICチップがオンライン本人確認（eID）に対応する" loading="lazy" />
<figcaption>2010年に導入されたドイツ身分証明書の見本。ICチップがオンライン本人確認（eID）に対応する<span class="credit">Bundesrepublik Deutschland, Bundesministerium des Innern., <a href="https://commons.wikimedia.org/wiki/File:Mustermann_Deutscher_Personalausweis_(2010)_Vorderseite.jpg">Wikimedia Commons</a>, Public domain</span></figcaption>
</figure>

## ECHR & EU

### EU電子署名指令1999/93/EC

EUは1999年12月13日に採択された指令1999/93/ECを通じて、電子署名に最初に対処した。この指令は、電子署名が電子的形式であることのみを理由として法的有効性を否定されるべきではないという原則を確立した。安全な署名作成デバイスにより作成された適格証明書に基づく「先進電子署名」の概念を導入した。しかし、加盟国間の実施が大幅に乖離し、越境相互承認の障壁を生み出した。

### eIDAS規則（Regulation (EU) No 910/2014）

電子識別・認証・信頼サービス（eIDAS）規則は、2014年7月23日に採択され、2016年7月1日から完全に適用可能となり、統一的な適用を確保するために1999年の指令を直接適用可能な規則に置き換えた。

**第25条――電子署名の法的効力：** 電子署名は、電子的形式であることのみを理由として法的効力および法的手続における証拠能力を否定されない。適格電子署名は手書き署名と同等の法的効力を有する。ある加盟国で発行された適格証明書に基づく適格電子署名は、他のすべての加盟国で適格電子署名として承認される。

**信頼サービスプロバイダー：** eIDASは適格信頼サービスプロバイダー（QTSP）の規制枠組みを確立し、QTSPは厳格な技術的・組織的要件を満たし、定期的な適合性評価を受け、各国の監督機関による監督を受けなければならない。EU信頼リストがすべての加盟国のQTSPを公開している。

**電子シール：** eIDASは法人のための電子シールを導入し、自然人の電子署名に類似するものとして、組織が文書の出所および完全性を確保することを可能にしている。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg/1280px-European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg" alt="ストラスブールの欧州議会本会議場" loading="lazy" />
<figcaption>ストラスブールの欧州議会本会議場<span class="credit">Diliff, <a href="https://commons.wikimedia.org/wiki/File:European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></span></figcaption>
</figure>

### eIDAS 2.0（Regulation (EU) 2024/1183）

2024年4月11日に採択された改正eIDAS規則は、変革的な変更を導入する。

**欧州デジタルアイデンティティウォレット（EUDIW）：** 加盟国は2026年までに要求するすべての市民および居住者に欧州デジタルアイデンティティウォレットを発行しなければならない。ウォレットは、利用者が電子識別データ、適格電子署名、および電子属性証明（卒業証書、専門資格、運転免許証など）を安全でプライバシー保護された方法で保存および提示することを可能にする。

**適格電子属性証明：** eIDAS 2.0は個人の属性を証明する新たな信頼サービスを導入し、資格、所属、およびその他の個人データの越境検証を可能にする。

**電子台帳：** 規則は適格電子台帳（分散台帳/ブロックチェーン技術）を信頼サービスとして認め、ブロックチェーンベースの記録およびスマートコントラクトに法的確実性を提供する。

### 欧州人権裁判所

欧州人権裁判所は電子署名紛争を直接審理していないが、第8条（私生活の尊重を受ける権利）に関する判例法は電子アイデンティティシステムの展開に関連する。S. and Marper v. United Kingdom (Applications Nos. 30562/04 and 30566/04, Grand Chamber Judgment of December 4, 2008)において、裁判所は先進署名システムで使用される生体データを含む個人データの保持が第8条の権利を発動させ、法的根拠、正当な目的、および比例性を要求することを確立した。

## 比較分析

### 技術中立性対規範性

各法域は技術中立性のスペクトラム上で異なる位置を占める。米国は最も技術中立的なアプローチを採用し、特定の技術を義務付けることなく電子署名を広く定義している。EUのeIDAS枠組みは半規範的であり、すべての電子署名を承認しつつ、定義された技術基準を満たす適格署名にのみ優越的な法的効力を付与する。韓国は高度に規範的なシステム（政府認定PKI独占）から2020年に技術中立的な枠組みへと移行し、劇的な哲学的転換を示した。ドイツはEUの枠組みの中で、適格電子署名に対する詳細な技術的要件を維持しつつ、より簡易な形式も承認している。

### 法的効力の階層

主要な違いは、各法域が法的効力をどのように付与するかにある。米国はE-SIGNに基づきすべての電子署名を同等に扱い、技術的洗練度に基づく法的効力の階層は存在しない。EUおよびドイツは明確な3段階の階層を確立し、適格電子署名のみが手書き署名との推定的同等性を受ける。韓国の改革されたシステムはすべての電子署名に法的効力を付与するが、当事者が契約上特定の信頼性レベルを要求することを認めている。

### 越境相互承認

EUのeIDAS枠組みは最も包括的な越境相互承認メカニズムを提供し、すべての加盟国にわたる適格電子署名の義務的相互承認を行う。米国は同等の国際的承認メカニズムを持たないが、特定の貿易相手国との二国間協定は存在する。韓国は選定された相手国との二国間相互承認協定を推進してきた。

### デジタルアイデンティティとの統合

電子署名とより広範なデジタルアイデンティティシステムの融合は、eIDAS 2.0の欧州デジタルアイデンティティウォレットを通じてEUで最も進展している。ドイツのeIDカードは国家レベルでの早期の統合を代表する。韓国の改革されたシステムはモバイルアイデンティティプラットフォームと効果的に統合している。米国は統一的な連邦デジタルアイデンティティ枠組みを持たない。

## 年表

| 年 | 法域 | 出来事 |
|------|------|--------|
| 1997 | ドイツ | 署名法（SigG）制定――EU最初期の電子署名法の一つ |
| 1998 | 米国 | Government Paperwork Elimination Act (GPEA)制定 |
| 1999 | 韓国 | 電子署名法（전자서명법）制定；政府認定PKI確立 |
| 1999 | EU | 電子署名指令1999/93/EC採択 |
| 1999 | 米国 | Uniform Electronic Transactions Act (UETA)公布 |
| 2000 | 米国 | E-SIGN Act署名成立（6月30日） |
| 2001 | ドイツ | EU指令1999/93/ECを実施するためSigGを更新 |
| 2010 | ドイツ | eID機能をドイツ身分証明書に搭載 |
| 2014 | EU | eIDAS規則（No 910/2014）採択（7月23日） |
| 2016 | EU | eIDASが完全適用可能に（7月1日） |
| 2017 | ドイツ | 信頼サービス法（VDG）がSigGに代替 |
| 2020 | 韓国 | 電子署名法の根本的改革；政府認定証明書独占廃止 |
| 2023 | 米国 | Federal ESIGN Modernization Actが政府の電子署名実務を更新 |
| 2024 | EU | eIDAS 2.0 (Regulation 2024/1183)採択（4月11日）；欧州デジタルアイデンティティウォレットを義務化 |
| 2026 | EU | 加盟国が欧州デジタルアイデンティティウォレットを発行する期限 |

## 参考文献

### 韓国
- Electronic Signature Act (전자서명법), Act No. 5792 (1999), reformed Act No. 17354 (2020). Available at: https://elaw.klri.re.kr/
- Korea Internet & Security Agency (KISA, 한국인터넷진흥원), "Electronic Signature Recognition Service Guidelines."
- "South Korea Abolishes Government-Certified Digital Certificate System," ZDNet Korea, 2020.

### 米国
- Electronic Signatures in Global and National Commerce Act (E-SIGN Act), 15 U.S.C. Sections 7001-7031. Available at: https://www.law.cornell.edu/uscode/text/15/chapter-96
- Uniform Electronic Transactions Act (UETA), Uniform Law Commission, 1999. Available at: https://www.uniformlaws.org/committees/community-home?CommunityKey=2c04b76c-2b7d-4399-977e-d5876f7abef4
- Specht v. Netscape Communications Corp., 306 F.3d 17 (2d Cir. 2002).
- 21 C.F.R. Part 11 -- Electronic Records; Electronic Signatures.

### ドイツ
- Vertrauensdienstegesetz (VDG), BGBl. 2017 I S. 2745. Available at: https://www.gesetze-im-internet.de/vdg/
- Bürgerliches Gesetzbuch (BGB), Section 126a. Available at: https://www.gesetze-im-internet.de/bgb/__126a.html
- Bundesnetzagentur, "Qualified Trust Service Providers." Available at: https://www.bundesnetzagentur.de/

### ECHR & EU
- Regulation (EU) No 910/2014 (eIDAS). Available at: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex:32014R0910
- Regulation (EU) 2024/1183 (eIDAS 2.0). Available at: https://eur-lex.europa.eu/eli/reg/2024/1183/oj
- Directive 1999/93/EC on electronic signatures. Available at: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex:31999L0093
- S. and Marper v. United Kingdom, Applications Nos. 30562/04 and 30566/04, ECtHR Grand Chamber Judgment of December 4, 2008.
