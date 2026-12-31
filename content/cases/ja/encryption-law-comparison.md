---
id: "encryption-law-comparison"
name: "暗号化とバックドア：法域横断的法的分析"
date: "2026-03-11"
nationality: "比較"
occupation: ["テクノロジー法", "国家安全保障法", "プライバシー法"]
image: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Enigma_%28crittografia%29_-_Museo_scienza_e_tecnologia_Milano.jpg"
imageCredit: "Alessandro Nassiri, <a href=\"https://commons.wikimedia.org/wiki/File:Enigma_(crittografia)_-_Museo_scienza_e_tecnologia_Milano.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Encryption"
lastUpdated: "2026-03-11"
---

## 概要

暗号化とバックドア（암호화/백도어）――通信およびデータを保護するための暗号システムの使用と、暗号化された情報への例外的アクセスに対する政府の要求を規律する法的・政策的枠組み――は、安全保障、プライバシー、および法執行能力の間におけるテクノロジー法上最も持続的な緊張関係のひとつを示している。韓国は、クラウドコンピューティング発展及び利用者保護に関する法律（클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률）および個人情報保護法（PIPA、개인정보 보호법）を通じて暗号化を規制しており、後者はセンシティブな個人情報および個人識別番号の暗号化を義務付けている。国家情報院（국가정보원、NIS）は韓国暗号モジュール検証プログラム（KCMVP）を通じて暗号標準を監督し、通信秘密保護法（통신비밀보호법）は裁判所の許可に基づく合法的な通信傍受の枠組みを確立している。米国は1990年代以来繰り返し「暗号戦争」を経験しており、1994年の通信援助法（CALEA、47 U.S.C. Sections 1001-1010）は電気通信事業者に合法的傍受能力を可能にするシステムの設計を求め、全令状法（All Writs Act、28 U.S.C. Section 1651）はSan Bernardino銃撃犯のiPhone強制復号に関する画期的なApple対FBI紛争（2016年）において援用され、EARN IT法（複数の議会で再提出）は端末間暗号化をスキャンメカニズムなしに展開するプラットフォームの第230条保護を脅かしている。合衆国憲法修正第4条は暗号化されたデータへの政府アクセスに対する憲法上の制約を提供している。ドイツの法的枠組みには、電気通信事業者に合法的傍受能力の維持を義務付けるが暗号化バックドアは義務付けない電気通信法（Telekommunikationsgesetz、TKG）、政府配備の監視ソフトウェアを通じたソース電気通信監視（Quellen-TKÜ）を許可する連邦刑事局法（Bundeskriminalamtgesetz、BKAG）、および暗号標準の権限機関として連邦情報セキュリティ庁（BSI）を設立するBSI法が含まれる。EUレベルでは、欧州人権裁判所がPodchasov v. Russia（2024年）において暗号化が第8条のプライバシー権を保護することを認定し、提案された児童性的虐待規則（CSAR）は暗号化通信のクライアントサイドスキャンをめぐり激しい議論を引き起こし、EU サイバーセキュリティ法は強力な暗号化をセキュリティの基準として促進している。

## 比較表

| 要素 | 韓国 | 米国 | ドイツ | ECHR / EU |
|------|------|------|--------|-----------|
| **暗号化の義務** | 個人データに必要（PIPA）；KCMVP標準 | 一般的義務なし；分野別（HIPAA、GLBA） | GDPR第32条（適切なセキュリティ）；BSI標準 | GDPR第32条；NIS2指令の暗号化要件 |
| **合法的傍受義務** | 通信秘密保護法；裁判所の許可 | CALEA；事業者の傍受能力が必要 | TKG第170条；傍受能力が必要 | EU電子証拠規則（2023/1543） |
| **バックドアの義務** | 明示的義務なし | 義務なし；争われている（CALEA、EARN IT） | 義務なし；政策として反対 | 義務なし；ECHRは一般的な弱体化に反対 |
| **強制復号** | 刑事手続に基づく裁判所命令 | 全令状法；修正第5条の制限 | StPOの規定；代替手段としてのソースTKÜ | 国内法により異なる；ECHRの比例性が適用 |
| **鍵預託・分割鍵** | 義務なし | 提案されたが却下（Clipper Chip、1993年） | 義務なし | 義務なし |
| **輸出規制** | ワッセナー・アレンジメントの実施 | EAR（デュアルユース）；ワッセナー・アレンジメント | EUデュアルユース規則（2021/821）；ワッセナー | EUデュアルユース規則（2021/821） |
| **暗号標準機関** | NIS（KCMVP）；KISA | NIST；NSA（機密標準） | BSI（連邦情報セキュリティ庁） | ENISA（EUサイバーセキュリティ機関） |

## 韓国

### 法的枠組み

韓国の暗号化に対するアプローチは、義務的なデータ保護のための暗号化要件と、国家安全保障および法執行のための合法的アクセス規定を均衡させている。

**個人情報保護法（PIPA）：** PIPAは転送中および保存中の個人情報の暗号化を義務付けている。第24条の2は住民登録番号（주민등록번호）の暗号化を要求し、PIPCの技術的・管理的安全措置ガイドラインは最低暗号化標準（保存データにはAES-128以上、転送中データにはTLS 1.2以上）を定めている。非準拠には行政罰金が課される。

**韓国暗号モジュール検証プログラム（KCMVP）：** 国家情報院（NIS、국가정보원）が管理するKCMVPは、政府情報システムで使用される暗号モジュールの検証要件を確立している。同プログラムは米国のCMVP/FIPS 140の枠組みに類似しており、国際的に認知されたアルゴリズム（AES、RSA）と並んで韓国開発の暗号アルゴリズム（SEED、ARIA、LEA、HIGHT）の使用を要求している。

### 合法的傍受

**通信秘密保護法（통신비밀보호법）：** この法律は通信の合法的傍受の法的枠組みを確立している。主要規定は以下のとおりである：

- **裁判所の許可：** 通信のリアルタイム傍受には、ソウル高等裁判所または指定された地方裁判所の許可が必要であり、申請には対象、目的、範囲、および期間を明記しなければならない。
- **期間制限：** 傍受許可は2か月間に限定され、継続的な必要性の疎明により追加の2か月期間の更新が可能である。
- **事後通知：** 通信傍受の対象者には、捜査終了後に一般的に通知しなければならないが、国家安全保障案件においては通知が延期されることがある。
- **電気通信事業者の義務：** サービス提供者は、傍受のための技術的設備の提供を含め、合法的な傍受命令に協力しなければならない。

### 暗号化政策の立場

韓国は暗号化のバックドアまたは鍵預託システムを義務付ける法律を制定していない。政府の政策的立場は、データ保護のための強力な暗号化を支持しつつ、サービス提供者への法的手続を通じた合法的アクセスを維持し、必要な場合には暗号プロトコルの弱体化ではなくエンドポイントを対象としたフォレンジック能力を通じて対応することを支持している。

## 米国

### 法的枠組み

米国は、1990年代の「暗号戦争」から端末間暗号化をめぐる現在の紛争に至るまで、暗号化政策に関して最も長期にわたり公開された議論を経験してきた。

**通信援助法（CALEA、47 U.S.C. Sections 1001-1010、1994年）：** CALEAは電気通信事業者に対し、許可された電子的監視が実施可能となるよう、その設備、施設、およびサービスを設計することを要求している。事業者は通信および発信者識別情報を分離・傍受する能力を備えなければならない。ただし、CALEAは明示的に（第1002条(b)(3)）、事業者が暗号化を提供し、かつ復号に必要な情報を保有している場合を除き、暗号化された通信の復号については事業者は責任を負わないと定めている。

**Apple対FBI事件（2016年）：** 最も著名な暗号化紛争は、FBIが全令状法（28 U.S.C. Section 1651）に基づき、San Bernardino銃撃犯Syed Rizwan FarookのiPhoneのセキュリティ機能を回避するソフトウェアの作成をApple社に命じる裁判所命令を求めたときに生じた。Apple社は、バックドアツールの作成はすべてのiPhoneユーザーのセキュリティを損なうと主張して抵抗した。FBIが第三者のツールを通じてアクセスを取得したため事件は訴えの利益を失ったが、根本的な法的・政策的問題は未解決のままである。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/FBI_Headquarters_-_J._Edgar_Hoover_Building_%2853840035941%29.jpg/1280px-FBI_Headquarters_-_J._Edgar_Hoover_Building_%2853840035941%29.jpg" alt="ワシントンD.C.のFBI本部、J・エドガー・フーヴァー・ビル。" loading="lazy" />
<figcaption>ワシントンD.C.のFBI本部、J・エドガー・フーヴァー・ビル。<span class="credit">ajay_suresh, <a href="https://commons.wikimedia.org/wiki/File:FBI_Headquarters_-_J._Edgar_Hoover_Building_(53840035941).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

### 憲法上の枠組み

**合衆国憲法修正第4条：** 修正第4条の不合理な捜索・押収に対する保護は、暗号化されたデータへの政府アクセスを制約する。Riley v. California (573 U.S. 373, 2014)において、最高裁判所は全員一致で、警察が携帯電話のデジタルコンテンツを捜索するには一般的に令状が必要であると判示した。Carpenter v. United States (585 U.S. 296, 2018)において、裁判所は、過去の携帯基地局位置情報へのアクセスが令状を要する捜索に該当すると判示した。

**合衆国憲法修正第5条：** 修正第5条の自己負罪拒否特権は、強制復号に対して不確定な制限を設けている。被疑者にパスワードまたは生体認証によるロック解除の提供を強制することが修正第5条により保護される「証言」に該当するかどうかについて、裁判所の見解は分かれている。In re Grand Jury Subpoena Duces Tecum (670 F.3d 1335, 11th Cir. 2012)において、裁判所は強制復号が修正第5条により保護される証言的伝達に該当しうると判示した。

### EARN IT法

「双方向技術の濫用的かつ蔓延する怠慢の排除に関する法律」（EARN IT法）は、複数の議会に提出されており、委員会が策定するベストプラクティスへの準拠を条件としてプラットフォームの第230条免責を付与するものであり、端末間暗号化と相容れないコンテンツスキャン要件を含む可能性がある。批判者は同法が事実上暗号化バックドアを義務付けるものであると主張し、支持者はプラットフォームによる児童性的虐待素材の検出の失敗を対象としていると主張する。同法案は2026年時点で成立していない。

### 輸出規制

輸出管理規則（EAR、15 C.F.R. Parts 730-774）は暗号化技術の輸出を規制している。1990年代後半の「暗号戦争」後の自由化を受けて、ほとんどの商用暗号化ソフトウェアはライセンス例外ENCに基づく輸出の対象となっている。産業安全保障局（BIS）がこれらの規制を管理し、デュアルユース技術の輸出規制に関するワッセナー・アレンジメントを実施している。

## ドイツ

### 法的枠組み

ドイツは、強力な暗号化を支持しつつ代替的な合法的アクセスメカニズムを開発するという原則的な立場を採用している。

**連邦政府の暗号化政策：** ドイツのデジタル・アジェンダおよびサイバーセキュリティ戦略文書は、市民、企業、および政府にとっての強力な暗号化の重要性を一貫して確認している。連邦内務省は、ドイツが「世界有数の暗号化拠点」（Verschlüsselungsstandort Nr. 1）となるべきであると表明している。この政策的立場は義務的バックドアに反対しつつ、他の手段を通じた合法的アクセスを支持している。

**電気通信法（Telekommunikationsgesetz、TKG）：** TKG第170条は電気通信サービス提供者に対し、電気通信の合法的傍受（Telekommunikationsüberwachung、TKÜ）のための技術的能力を維持することを要求している。ただし、この義務は提供者自身のネットワークに適用されるものであり、利用者または第三者のアプリケーションが展開する端末間暗号化を破壊または弱体化することを提供者に要求するものではない。

### ソース電気通信監視（Quellen-TKÜ）

**連邦刑事局法（BKAG）および刑事訴訟法（StPO）：** ドイツ法はソース電気通信監視（Quellen-Telekommunikationsüberwachung、Quellen-TKÜ）――対象者のデバイスに政府の監視ソフトウェア（一般に「Staatstrojaner」またはステートトロイの木馬と呼ばれる）を展開し、暗号化前または復号後に通信を傍受すること――を許可している。このアプローチは端末間暗号化の強度を認めつつ、エンドポイントにおいて情報にアクセスするものである。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Bundesverfassungsgericht_Karlsruhe.jpg/1280px-Bundesverfassungsgericht_Karlsruhe.jpg" alt="カールスルーエのドイツ連邦憲法裁判所。" loading="lazy" />
<figcaption>カールスルーエのドイツ連邦憲法裁判所。<span class="credit">Asmodea Oaktree, <a href="https://commons.wikimedia.org/wiki/File:Bundesverfassungsgericht_Karlsruhe.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

**StPO第100a条第1項第3号：** 法定された特に重大な犯罪の嫌疑を裏付ける具体的事実が存在し、犯罪の捜査が他の方法では著しく困難または無益となる場合に、Quellen-TKÜを許可する。

**BVerfGのオンライン捜索に関する判決：** 連邦憲法裁判所（Bundesverfassungsgericht）は二つの画期的な判決において国家によるハッキングに取り組んでいる：
- **コンピュータ基本権（BVerfGE 120, 274、2008年2月27日）：** 裁判所は基本法第2条第1項および第1条第1項から、情報技術システムの機密性および完全性に関する新たな基本権（Grundrecht auf Gewährleistung der Vertraulichkeit und Integrität informationstechnischer Systeme）を導出し、コンピュータシステムへの国家のアクセスに対する厳格な比例性要件を確立した。
- **BVerfG、2021年7月20日判決（Bundespolizeigesetz）：** 裁判所はQuellen-TKÜおよびオンライン捜索を許可する連邦警察法の規定を不均衡として無効とし、より具体的な脅威の閾値および強化された司法的監視を要求した。

### BSIと暗号標準

連邦情報セキュリティ庁（Bundesamt für Sicherheit in der Informationstechnik、BSI）は暗号化に関する技術ガイドラインおよび推奨事項を策定している。BSI TR-02102は、政府および重要インフラでの使用のために推奨される暗号アルゴリズムおよび鍵長を定めている。BSIはバックドアのない強力な暗号化を基本的なサイバーセキュリティ対策として一貫して推奨している。

## ECHR & EU

### 欧州人権裁判所

**Podchasov v. Russia（申立番号 33696/19、2024年2月13日判決）：** 画期的な判決において、裁判所はメッセージングサービスに情報機関のためのメッセージ復号を義務付けるロシアの法律が条約第8条に違反すると認定した。裁判所は、特定の対象の監視を可能にするためにすべてのユーザーの暗号化を弱体化させることを要求することは「民主的社会において必要」ではないと判示した。主要な認定事項は以下のとおりである：

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg/1280px-Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg" alt="欧州人権裁判所が置かれるストラスブールの人権宮。" loading="lazy" />
<figcaption>欧州人権裁判所が置かれるストラスブールの人権宮。<span class="credit">Gzen92, <a href="https://commons.wikimedia.org/wiki/File:Cour_europ%C3%A9enne_des_droits_de_l%27homme_(Strasbourg)_(2).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

- 暗号化は通信のプライバシーを保護し、延いては表現の自由を含む他の条約上の権利を保護する。
- 復号能力の要求はすべてのユーザーの暗号化の弱体化に等しく、これは不均衡である。
- より侵害性の低い代替手段（対象を絞った監視措置）が存在し、これを優先しなければならない。
- ロシアのシステムにおける適切な保障措置の欠如が違反を増幅させた。

**Telegram関連訴訟：** ロシア政府がTelegramメッセンジャーに対し復号鍵の提供を拒否した後にブロックを試みた事案（2018年～2020年）は、ECHRに関連する重要な訴訟を引き起こした。ブロックは最終的にTelegramが鍵を提供することなく解除されたが、この事案は復号命令の執行における実務的・法的困難を例証した。

### EU政策の立場

暗号化に関するEUの立場は、安全保障機関とプライバシー擁護者の間の緊張を通じて展開してきた：

**暗号化に関する理事会決議（2020年12月）：** EU理事会は「暗号化を通じた安全保障および暗号化にもかかわらずの安全保障」を求める決議を採択し、強力な暗号化の重要性を認めつつ「合法的アクセス」の解決策を求めた。同決議はバックドアの義務化には至らなかったが、アクセスを可能にする技術的解決策に対する政治的圧力を示唆した。

**NIS2指令（Directive (EU) 2022/2555）：** ネットワークおよび情報セキュリティ指令は、重要セクターの事業体に適切なセキュリティ対策の実施を要求し、暗号化を主要な保護措置として位置付けている。同指令は暗号化を弱体化させるのではなく促進するものである。

### 児童性的虐待規則案（CSAR）

欧州委員会の2022年CSAR提案は、メッセージングサービスの提供者にCSAMの検出・報告を義務付けるものであり、暗号化されたメッセージの暗号化前のクライアントサイドスキャンを通じて行われる可能性がある。この提案は以下から反対に直面している：

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Berlaymont_building_2015.jpg/1280px-Berlaymont_building_2015.jpg" alt="ブリュッセルの欧州委員会本部ベルレモン・ビル。" loading="lazy" />
<figcaption>ブリュッセルの欧州委員会本部ベルレモン・ビル。<span class="credit">Andersen Pecorone, <a href="https://commons.wikimedia.org/wiki/File:Berlaymont_building_2015.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

- **欧州データ保護監督官：** 提案が基本的権利と相容れないと批判した。
- **欧州議会：** 提案を大幅に修正し、暗号化通信の一般的スキャンに反対した。
- **技術コミュニティ：** 300人以上の学者がクライアントサイドスキャンが端末間暗号化を根本的に損なうと主張する公開書簡に署名した。

2026年時点で、暗号化の弱体化を必要としない対象を絞った代替手段を欧州議会が推進しつつ、交渉が続いている。

### EUサイバーセキュリティ法（Regulation (EU) 2019/881）

サイバーセキュリティ法はENISA（EUサイバーセキュリティ機関）を恒久的なEUサイバーセキュリティ機関として設立し、欧州サイバーセキュリティ認証枠組みを創設する。同法は、GDPR第32条の適切な技術的・組織的セキュリティ措置の要件と整合する形で、強力な暗号化を基本的なセキュリティ対策として促進している。

## 比較分析

### バックドアの義務

検討したいずれの法域も、明示的な暗号化バックドアの義務を制定していない。米国はCALEAの傍受能力要件およびApple対FBI紛争を通じて最も近づいた。ドイツは政策としてバックドアに明示的に反対している。ECHRのPodchasov判決は、欧州評議会の46の加盟国にわたるバックドア義務に対する重要な法的障壁を設けている。韓国の立場はデータ保護のための強力な暗号化の推進を通じて暗黙にバックドアを拒否している。

### 代替的アクセス戦略

各法域は暗号化を破壊することなく暗号化された情報にアクセスするための異なる戦略を展開している：
- **ドイツ：** エンドポイントを対象としたソース電気通信監視（Quellen-TKÜ）。
- **米国：** 第三者のフォレンジックツール、合法的ハッキング、法的手続を通じた強制開示。
- **韓国：** プロバイダー協力義務、フォレンジック技術。
- **EU：** クライアントサイドスキャンの提案（争われている）、電子証拠規則。

### 憲法上・人権上の制約

ドイツのコンピュータ基本権（ITシステムの完全性に関する基本権）およびECHRのPodchasov判決は、暗号化されたシステムへの政府アクセスに対して最も強力な憲法上・人権上の制約を提供している。米国の修正第4条および修正第5条は重要ではあるが、より絶対的ではない保護を提供する。韓国の通信秘密保護法の枠組みは、司法的許可要件を通じて手続的保護を提供している。

### 輸出規制

4つの法域すべてが暗号化輸出規制のためのワッセナー・アレンジメントの枠組みに参加しているが、実施は様々である。米国が最も広範な輸出規制体制（EAR）を有している。EUデュアルユース規則（2021/821）は加盟国間で規制を調和させている。韓国は戦略物資貿易法を通じてワッセナーを実施している。

## 年表

| 年 | 法域 | 出来事 |
|----|------|--------|
| 1993 | 米国 | Clipper Chip鍵預託提案が発表される；最終的に断念 |
| 1994 | 米国 | CALEA制定；電気通信傍受能力が必要に |
| 1999 | 米国 | 「暗号戦争」後に暗号化輸出規制が自由化 |
| 2008 | ドイツ | BVerfG：ITシステムの完全性に関する基本権を確立 |
| 2014 | 米国 | Riley v. California：携帯電話の捜索に令状が必要 |
| 2016 | 米国 | San BernardinoのiPhoneをめぐるApple対FBI紛争；第三者のアクセスにより終結 |
| 2018 | 米国 | Carpenter v. United States：CSLIに令状が必要 |
| 2018 | ロシア | Telegramが復号鍵の提供を拒否した後にブロック |
| 2020 | EU | 暗号化に関する理事会決議：「暗号化を通じた、また暗号化にもかかわらずの安全保障」 |
| 2021 | ドイツ | BVerfGが連邦警察法のQuellen-TKÜ規定を無効に |
| 2022 | EU | NIS2指令採択；セキュリティ措置として暗号化を促進 |
| 2022 | EU | CSAR提案；クライアントサイドスキャンの議論開始 |
| 2024 | ECHR | Podchasov v. Russia：義務的復号は第8条に違反 |
| 2024 | 韓国 | PIPCが個人データの暗号化要件を強化 |

## 参考文献

### 韓国
- Communications Security Act（通信秘密保護法、통신비밀보호법）。参照先：https://elaw.klri.re.kr/
- Personal Information Protection Act（개인정보 보호법）。参照先：https://elaw.klri.re.kr/
- NIS, Korea Cryptographic Module Validation Program (KCMVP). 参照先：https://www.nis.go.kr/

### 米国
- Communications Assistance for Law Enforcement Act (CALEA), 47 U.S.C. Sections 1001-1010. 参照先：https://www.law.cornell.edu/uscode/text/47/chapter-9/subchapter-I
- Riley v. California, 573 U.S. 373 (2014).
- Carpenter v. United States, 585 U.S. 296 (2018).
- In re Search of Apple iPhone, No. ED 15-0451M (C.D. Cal. 2016) (Apple v. FBI).

### ドイツ
- BVerfG, BVerfGE 120, 274 (Computer Grundrecht), February 27, 2008.
- Telekommunikationsgesetz (TKG), Section 170. 参照先：https://www.gesetze-im-internet.de/tkg_2021/
- Strafprozessordnung (StPO), Section 100a. 参照先：https://www.gesetze-im-internet.de/stpo/
- BSI TR-02102, "Cryptographic Mechanisms." 参照先：https://www.bsi.bund.de/

### ECHR & EU
- Podchasov v. Russia, Application No. 33696/19, ECtHR Judgment of February 13, 2024.
- Council of the EU, "Resolution on Encryption," December 14, 2020.
- Directive (EU) 2022/2555 (NIS2). 参照先：https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Regulation (EU) 2019/881 (Cybersecurity Act). 参照先：https://eur-lex.europa.eu/eli/reg/2019/881/oj
