---
id: "blockchain-law-comparison"
name: "ブロックチェーンとスマートコントラクト：法域横断法的分析"
date: "2026-03-11"
nationality: "比較"
occupation: ["テクノロジー法", "金融規制", "契約法"]
image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Physical_bitcoin_statistic_coin.JPG/1280px-Physical_bitcoin_statistic_coin.JPG"
imageCredit: "AntanaCoins, <a href=\"https://commons.wikimedia.org/wiki/File:Physical_bitcoin_statistic_coin.JPG\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/3.0\">CC BY-SA 3.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Smart_contract"
lastUpdated: "2026-03-11"
---

## 概要

ブロックチェーンとスマートコントラクト（블록체인/스마트계약）——信頼不要の不変な記録管理およびソフトウェアにエンコードされた自動実行型の契約合意を可能にする分散型台帳技術——は、金融規制、契約法、証券法、データ保護、および知的財産にわたる急速に発展する法体系を生み出してきた。韓国は、主に特定金融取引情報の報告及び利用等に関する法律（특정 금융거래정보의 보고 및 이용 등에 관한 법률、一般に特定金融取引法として知られる）を通じてブロックチェーン関連活動を規制しており、同法は2021年に仮想資産サービスプロバイダー（VASP）に金融情報分析院（FIU）への登録を要求するよう改正され、さらに仮想資産利用者保護法（가상자산 이용자 보호법、2023年制定、2024年7月施行）が、市場操作の禁止、預託要件、および情報開示義務を含む仮想資産に関する包括的な投資家保護規則を確立した。米国は、証券取引委員会（SEC）がHoweyテストに基づき多くのトークンを証券として分類し、商品先物取引委員会（CFTC）が暗号通貨デリバティブおよび一部の現物市場に管轄権を主張し、州の送金業者法が暗号通貨取引所に適用され、ワイオミング州を含む個別の州がスマートコントラクトおよび分散型自律組織（DAO）を認めるブロックチェーン固有の法律を制定するという分断された規制枠組みを適用している。画期的なSEC v. Ripple Labs (2023)判決が、デジタル資産が証券に該当するか否かを判断するための最初の主要な司法上の枠組みを提供した。ドイツは、電子証券法（Gesetz über elektronische Wertpapiere、eWpG、2021年）により分散型台帳システム上での証券発行を許容し、暗号資産移転規則（Kryptowertetransferverordnung、KryptoWTransfV）がFATFトラベルルール要件を実施し、BaFinの暗号カストディおよび取引に関するライセンス制度を通じて、ブロックチェーンに友好的な法域としての地位を確立してきた。EU層では、暗号資産市場規制（Markets in Crypto-Assets Regulation、MiCA、Regulation (EU) 2023/1114）が2024年12月30日から全面適用され、全加盟国にわたる世界初の包括的な暗号資産規制枠組みを創設し、DLTパイロットレジーム規則（Regulation (EU) 2022/858）がDLTベースの市場インフラの実験を可能にし、eIDAS 2.0規則が適格電子台帳をトラストサービスとして認めている。

## 比較表

| 要素 | 韓国 | 米国 | ドイツ | ECHR / EU |
|------|------|------|--------|-----------|
| **主要法令** | 仮想資産利用者保護法（2023年）；特定金融取引法 | Securities Act；CEA；州法；包括的連邦暗号法なし | eWpG（2021年）；KWG；MiCA | MiCA（Regulation 2023/1114）；DLTパイロットレジーム（2022/858） |
| **規制当局** | 金融委員会（FSC）；FIU | SEC；CFTC；FinCEN；州規制当局 | BaFin；Bundesbank | ESMA；EBA；各国の所管当局 |
| **VASPライセンス** | 必要（FIU登録） | 州MTL；連邦規制は分断 | BaFin暗号カストディ/取引ライセンス | MiCA認可が必要 |
| **証券分類** | FSCによる個別評価 | Howeyテスト；SEC v. Ripple枠組み | BaFin分類；MiCAカテゴリー | MiCA：ユーティリティトークン、ART、EMT、その他の暗号資産 |
| **スマートコントラクトの認知** | 一般契約法の下で認知 | ワイオミング、テネシー、アリゾナで法定認知 | 契約法の下で認知；eWpGが証券に対応 | eIDAS 2.0が電子台帳を認知 |
| **ステーブルコイン規制** | 別個の規制枠組みを計画中 | 連邦法は未制定；州法は多様 | MiCA EMT/ART要件 | MiCA第III編（ART）および第IV編（EMT） |
| **マネーロンダリング対策** | FATF準拠のトラベルルール；VASP報告 | BSA/AML；FinCEN報告；トラベルルール | KryptoWTransfV；GwG | 資金移動規制（2023/1113） |

## 韓国

### 法的枠組み

韓国は2017年のICO（新規コイン発行）のほぼ全面禁止から、アジアで最も発展した仮想資産規制枠組みの一つへと進化してきた。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Upbit_Entrence.jpg/1280px-Upbit_Entrence.jpg" alt="ソウルの暗号資産取引所アップビットの入口" loading="lazy" />
<figcaption>韓国最大の暗号資産取引所アップビットの入口。取引所は特定金融取引情報法に基づく届出と2024年の仮想資産利用者保護法の遵守が求められる。<span class="credit">Altostratus, <a href="https://commons.wikimedia.org/wiki/File:Upbit_Entrence.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

**仮想資産利用者保護法（가상자산 이용자 보호법）：** 2023年7月に国会で制定され2024年7月19日に施行された同法は、仮想資産取引に対する包括的な投資家保護を確立している：

- **市場操作の禁止：** 同法は仮想資産の市場操作、インサイダー取引、および価格操作を含む不公正な取引慣行を禁止しており、証券法上の禁止を鏡映している。利得が50億ウォンを超える場合、違反者は無期懲役を含む刑事罰に直面する。
- **預託要件：** 仮想資産サービスプロバイダーは顧客資産を自己資産から分離し、顧客預金の少なくとも80パーセントをコールドストレージで維持し、潜在的損失を補填するための保険またはリザーブを維持しなければならない。
- **情報開示義務：** VASPは取引量、上場/上場廃止基準、およびセキュリティインシデント報告を含む重要情報を利用者に開示しなければならない。
- **金融委員会（FSC）の権限：** FSC（금융위원회）が規制上の監督権限を行使し、市場違反の調査、制裁の賦課、および法執行機関との連携を行う。

**特定金融取引法（특정금융거래정보법）：** 2021年にFATF勧告15を取り入れるよう改正され、韓国で営業するすべてのVASPに対し、韓国金融情報分析院（KoFIU）への登録、AML/CFT手続きの実施、および100万ウォンを超える送金に関するトラベルルールの遵守を要求している。

### ICO禁止とその進化

韓国の金融委員会は2017年9月にICOの全面禁止を発出し、資金調達目的のあらゆる形態のトークン発行を禁止した。この禁止は正式には解除されていないが、規制環境は規制条件下でのセキュリティトークンオファリング（STO）の許容へと移行しており、FSCは2023年2月にSTOガイドラインを発表し、韓国取引所（KRX）を通じたトークン化証券のパイロットプログラムが2024年に開始された。

### 韓国法におけるスマートコントラクト

韓国法にはスマートコントラクトに特化した立法はないが、民法（민법）の一般的な契約法原則に基づきスマートコントラクトを認知している。韓国の裁判所は標準的な申込みと承諾の分析を適用し、当事者がスマートコントラクトの条件に拘束されることに合意した場合、コードの実行を契約上の義務の履行として扱っている。

## 米国

### 法的枠組み

米国のブロックチェーンおよび暗号資産に対する規制アプローチは、複数の機関の管轄権の重複と包括的枠組みの創設に向けた継続的な立法努力に特徴づけられている。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/U.S._Securities_and_Exchange_Commission_headquarters.JPG/1280px-U.S._Securities_and_Exchange_Commission_headquarters.JPG" alt="米国証券取引委員会（SEC）本部" loading="lazy" />
<figcaption>ワシントンの証券取引委員会（SEC）本部。SECはHowey基準により多くのトークンを証券とみなしており、SEC v. Ripple Labsがその代表例である。<span class="credit">AgnosticPreachersKid, <a href="https://commons.wikimedia.org/wiki/File:U.S._Securities_and_Exchange_Commission_headquarters.JPG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></span></figcaption>
</figure>

**SECの管轄権 — 証券分類：** SECはHoweyテスト（SEC v. W.J. Howey Co., 328 U.S. 293, 1946）を適用して、デジタル資産が「投資契約」（したがって証券）に該当するか否かを判断する。同テストは、他者の努力から主として生じる利益の期待を伴う共同事業への金銭の投資が存在するか否かを問うものである。

**SEC v. Ripple Labs（S.D.N.Y.、2023年）：** トーレス判事の判決は、XRPの機関投資家向け販売（Howeyテストに基づき証券の募集に該当）と二次取引所でのプログラマティック販売（証券に該当しない）を区別した。この二分的分析はデジタル資産分類に関する最も影響力のある司法上の枠組みとなったが、上訴が係属中であったため、その先例としての価値は議論の余地がある。

**CFTCの管轄権：** CFTCはビットコインおよびイーサリアムをコモディティとして分類し、暗号通貨デリバティブ市場に管轄権を主張しており、CFTC再授権法の議論に続いて一部の現物暗号市場にも管轄権を主張する可能性がある。

### 州レベルのイノベーション

複数の州がブロックチェーン固有の法律を制定してきた：

| 州 | 法律 | 主要規定 |
|----|------|----------|
| ワイオミング | SF 125（2019年）；DAO LLC法（2021年） | スマートコントラクトが法的に執行可能；DAOがLLCとして認知 |
| テネシー | Blockchain Technology Act（2018年） | スマートコントラクトが認知；ブロックチェーン上の電子署名が有効 |
| アリゾナ | HB 2417（2017年） | スマートコントラクトが電子取引法の下で有効と認知 |
| バーモント | Blockchain Enabling Act（2018年） | ブロックチェーン記録が証拠として許容 |
| デラウェア | DGCLへのブロックチェーン改正（2017年） | 企業がブロックチェーン上で記録を維持可能 |

### ステーブルコインおよび未制定の法律

連邦ステーブルコイン法が優先課題となっており、Clarity for Payment Stablecoins Act（決済ステーブルコイン明確化法）およびその競合提案が議会を通過しつつある。これらの提案は、ステーブルコイン発行者の連邦ライセンス制度、リザーブ要件、および償還権を確立するものである。包括的なFIT21法（Financial Innovation and Technology for the 21st Century Act、21世紀金融イノベーション・テクノロジー法）が2024年に下院を通過し、暗号資産の規制権限をSEC（証券）とCFTC（デジタルコモディティ）に分割することを提案している。

## ドイツ

### 法的枠組み

ドイツはEU枠組みの中で積極的なブロックチェーン友好的規制アプローチを採用してきた。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Bafin_Frankfurt.jpg/1280px-Bafin_Frankfurt.jpg" alt="フランクフルトの連邦金融監督庁（BaFin）" loading="lazy" />
<figcaption>フランクフルトの連邦金融監督庁（BaFin）。銀行法に基づき暗号資産カストディ業を認可し、MiCAにおけるドイツの所管当局である。<span class="credit">Asdrubal, <a href="https://commons.wikimedia.org/wiki/File:Bafin_Frankfurt.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

**電子証券法（Gesetz über elektronische Wertpapiere、eWpG、2021年）：** 2021年6月10日に制定されたeWpGは、無記名債券およびファンド持分を分散型台帳上で維持される暗号証券登録簿（Kryptowertpapierregister）に登録される電子証券（elektronische Wertpapiere）として発行することを許容している。これにより物理的な有価証券証書（Wertpapierurkunde）の要件が不要となり、完全にデジタルな証券発行が可能になった。eWpGはDLTベースの証券発行を許容した最初の主要な欧州立法であった。

**BaFin暗号ライセンス：** ドイツは暗号関連活動に関する専用のライセンス制度を確立した最初のEU法域の一つである。信用制度法（Kreditwesengesetz、KWG）が2020年に改正され、暗号カストディ（Kryptoverwahrgeschäft）がBaFinの認可を要する規制された金融サービスとして組み入れられた。2025年までにBaFinは30件以上の暗号関連ライセンスを付与している。

**暗号資産移転規則（Kryptowertetransferverordnung、KryptoWTransfV）：** FATFトラベルルールを実施する同規則は、義務対象事業者に対し、金額に関わらず暗号資産移転について送金人および受取人の情報を収集・送信することを要求している。ドイツの実施は世界的に最も厳格な部類に入り、最低限度額の免除はない。

### ドイツ法におけるスマートコントラクト

ドイツの契約法（BGB）は、申込み、承諾、および意思表示（Willenserklärung）の一般原則をスマートコントラクトに適用している。自動化された契約実行の法的有効性はBGB第116条以下に基づき認知されており、スマートコントラクトのコードが当事者の合意した条件を構成する。学術的な議論および萌芽的な判例法は、錯誤による取消し（Anfechtung、BGB第119条）、給付不能（BGB第275条）、およびスマートコントラクト取引への消費者保護規則の適用を含む課題に取り組んでいる。

### MiCAへの移行

2024年12月30日のMiCAの全面適用に伴い、ドイツは国内暗号規制枠組みをEUの調和されたシステムに移行した。BaFinがMiCA実施の国内所管当局としての役割を果たし、既存のドイツでライセンスを取得した暗号企業にはMiCA認可を取得するための経過措置が認められた。

## ECHR・EU

### 暗号資産市場規制（MiCA、Regulation (EU) 2023/1114）

2023年6月9日に採択され2024年12月30日から全面適用されたMiCAは、暗号資産に関する世界初の包括的規制枠組みを創設している：

**適用範囲：** MiCAは、金融商品として既に規制されていない暗号資産を対象とし、ユーティリティトークン、資産参照トークン（ART）、および電子マネートークン（EMT）を含む。NFT（暗号資産の定義を満たさない限り）、DeFiプロトコル（将来の規制で対処予定）、またはMiFID IIの金融商品に該当する暗号資産は対象外である。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Hemicycle_of_the_European_Parliament%2C_Strasbourg_2023_002.jpg/1280px-Hemicycle_of_the_European_Parliament%2C_Strasbourg_2023_002.jpg" alt="ストラスブールの欧州議会本会議場" loading="lazy" />
<figcaption>ストラスブールの欧州議会。2023年4月に暗号資産市場規則（MiCA）を採択した。<span class="credit">Sebastian Wallroth, <a href="https://commons.wikimedia.org/wiki/File:Hemicycle_of_the_European_Parliament,_Strasbourg_2023_002.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

**暗号資産サービスプロバイダー（CASP）認可：** CASPは本国加盟国の所管当局から認可を取得しなければならない。認可要件には、ガバナンス体制、プルーデンシャル保護措置、カストディ義務、苦情処理手続き、および利益相反管理が含まれる。

**ステーブルコイン規制（第III編および第IV編）：** ARTは十分なリザーブ、償還権、および情報開示要件を維持しなければならない。重要なARTはEBAが監督する強化された要件に服する。EMTは認可された信用機関または電子マネー機関が発行し、参照通貨建ての資金により1対1で裏付けられなければならない。

**市場濫用（第VI編）：** MiCAは暗号資産に関するインサイダー取引、市場操作、および内部情報の違法開示を禁止しており、従来の証券に関する市場濫用規制（MAR）の枠組みを鏡映している。

### DLTパイロットレジーム（Regulation (EU) 2022/858）

2023年3月23日から施行されたDLTパイロットレジームは、市場参加者が限定された期間にわたり緩和された規制要件の下でDLTベースの市場インフラ（多角的取引施設および証券決済システム）を運営することを可能にしている。同レジームは投資家保護を維持しつつトークン化証券の実験を許容している。

### eIDAS 2.0と電子台帳

Regulation (EU) 2024/1183（eIDAS 2.0）は、適格電子台帳を新たなトラストサービスのカテゴリーとして導入し、適格トラストサービスの要件を満たす分散型台帳システム上で維持される記録に法的認知および国境を越えた有効性を付与している。

### 資金移動規制（Regulation (EU) 2023/1113）

改正資金移動規制は、FATFトラベルルールを暗号資産移転に拡張し、CASPに対しすべての暗号資産移転について最低限度額の免除なしに送金人および受取人の情報を収集・送信することを要求しており、MiCAと並行して2024年12月30日から施行されている。

### 欧州人権裁判所

ECHRの財産権に関する判例法（第1議定書第1条）は暗号資産規制に関連している。暗号資産に特化したECHR判決はまだ下されていないが、Beyeler v. Italy（申請番号 33202/96、大法廷判決、2000年1月5日）などの事件における「財産」（契約上の請求権および正当な期待を含む）に関する裁判所の広い解釈は、暗号資産が条約上の財産として保護され、規制上の没収や不均衡な干渉が制約される可能性を示唆している。

## 比較分析

### 規制の包括性

MiCAは27加盟国にわたる統一的な規則を確立する最も包括的な規制枠組みを代表している。韓国の仮想資産利用者保護法は焦点を絞った投資家保護を提供している。米国の分断されたアプローチは規制上の不確実性を生み出しており、複数の機関の管轄権の競合と継続的な立法努力が見られる。ドイツは国内のイノベーション（eWpG）とEUの調和（MiCA）を橋渡ししてきた。

### 証券分類

最も論争的な規制上の問題は、デジタル資産がいつ証券に該当するかである。SEC v. Rippleで解釈された米国のHoweyテストは、事実集約的な個別分析を生み出している。MiCAはMiFID IIの金融商品とは異なる独自の暗号資産カテゴリーを創設することで、この問題を大幅に回避している。韓国およびドイツはそれぞれの証券法枠組みに沿った個別評価アプローチを適用している。

### スマートコントラクトの法的地位

ワイオミング州がスマートコントラクトの最も先進的な明示的法定認知を代表している。ドイツおよび韓国は専用の立法なしに一般的な契約法原則の下でスマートコントラクトを認知している。EUのeIDAS 2.0電子台帳トラストサービスが間接的な認知を提供している。すべての法域に共通する根本的な課題は、不変のコード実行と、錯誤の是正、事情変更、および消費者保護という法的概念を調和させることである。

### ステーブルコイン規制

MiCAのART/EMT枠組みが最も発展したステーブルコイン規制制度である。米国は複数の提案にもかかわらず包括的な連邦ステーブルコイン法を欠いている。韓国はステーブルコインに特化した規則を策定中である。2022年5月のTerraUSD/Lunaの崩壊（韓国の個人投資家に特に壊滅的な打撃を与えた）がすべての法域にわたって規制の緊急性を高めた。

## 年表

| 年 | 法域 | 出来事 |
|----|------|--------|
| 2017 | 韓国 | FSCがすべてのICOを禁止（9月） |
| 2017 | 米国 | SEC DAOレポートがトークン証券分類の枠組みを確立 |
| 2019 | 米国 | ワイオミング州がスマートコントラクト認知およびDAO法を制定 |
| 2020 | ドイツ | KWG改正；暗号カストディが規制された金融サービスに |
| 2021 | ドイツ | eWpG制定；DLTベースの証券発行を許容 |
| 2021 | 韓国 | 特定金融取引法改正；VASP登録を義務化 |
| 2022 | EU | DLTパイロットレジーム規則採択（2023年3月施行） |
| 2022 | 韓国 | TerraUSD/Lunaの崩壊が韓国投資家に壊滅的打撃（5月） |
| 2023 | EU | MiCA規則採択（6月9日） |
| 2023 | 米国 | SEC v. Ripple：裁判所が機関投資家向けとプログラマティックなトークン販売を区別 |
| 2023 | 韓国 | 仮想資産利用者保護法制定（7月） |
| 2024 | EU | eIDAS 2.0が電子台帳をトラストサービスとして認知 |
| 2024 | 韓国 | 仮想資産利用者保護法施行（7月19日） |
| 2024 | EU | MiCA全面適用（12月30日） |
| 2024 | 米国 | FIT21法が下院を通過 |

## 参考文献

### 韓国
- 仮想資産利用者保護法（가상자산 이용자 보호법）、法律第19560号（2023年）　参照：https://elaw.klri.re.kr/
- 特定金融取引法（특정금융거래정보법）　参照：https://elaw.klri.re.kr/
- 金融委員会（금융위원회）「セキュリティトークンオファリングガイドライン」2023年2月

### 米国
- SEC v. W.J. Howey Co., 328 U.S. 293 (1946)
- SEC v. Ripple Labs Inc., No. 20 Civ. 10832 (S.D.N.Y. 2023)
- Wyoming SF 125 (2019); Wyoming DAO LLC Act (2021)　参照：https://wyoleg.gov/
- Financial Innovation and Technology for the 21st Century Act (FIT21), H.R. 4763

### ドイツ
- Gesetz über elektronische Wertpapiere (eWpG), BGBl. 2021 I S. 1423　参照：https://www.gesetze-im-internet.de/ewpg/
- Kreditwesengesetz (KWG), Section 1(1a)(2)(6)　参照：https://www.gesetze-im-internet.de/kwg_1998/
- BaFin「Crypto Custody Business」　参照：https://www.bafin.de/

### ECHR・EU
- Regulation (EU) 2023/1114 (MiCA)　参照：https://eur-lex.europa.eu/eli/reg/2023/1114/oj
- Regulation (EU) 2022/858 (DLT Pilot Regime)　参照：https://eur-lex.europa.eu/eli/reg/2022/858/oj
- Regulation (EU) 2024/1183 (eIDAS 2.0)　参照：https://eur-lex.europa.eu/eli/reg/2024/1183/oj
- Regulation (EU) 2023/1113 (Transfer of Funds)　参照：https://eur-lex.europa.eu/eli/reg/2023/1113/oj