---
id: "ai-liability-law-comparison"
name: "AI責任：法域横断的法的分析"
date: "2026-03-11"
nationality: "比較"
occupation: ["テクノロジー法", "不法行為法", "製品安全法"]
image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/BalticServers_data_center.jpg/1280px-BalticServers_data_center.jpg"
imageCredit: "BalticServers.com, <a href=\"https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/3.0\">CC BY-SA 3.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Artificial_intelligence"
lastUpdated: "2026-03-11"
---

## 概要

AI責任――自律的または半自律的AIが人を傷つけ、財産を損壊し、権利を侵害し、または欠陥のある出力を生成する決定を下した場合の責任を規律する法的枠組み――は、学習し適応し、その創造者にとっても完全に予測可能でも説明可能でもない方法で意思決定を行うシステムに対応するために、人間の行為者と伝統的な製品のために設計された既存の責任制度が苦慮する中で、現代法の最も急速に進化し法理論的に挑戦的な分野のひとつを代表している。韓国は2025年1月16日に人工知能基本法（인공지능 기본법）に署名し（2026年1月施行）、信頼性、透明性、非差別を含むAI開発・利用の原則を確立した。AI関連の責任は現在、製造物責任法（제조물 책임법）および民法（민법）第750条の一般的不法行為規定を通じて運用されており、自律走行自動車法（자율주행자동차의 상용화 촉진 및 지원에 관한 법률）が自律走行車事故に関する特定の責任規定を定めている。米国には包括的な連邦AI責任法がなく、責任は過失、厳格製造物責任、経済的損失法理を含む既存の不法行為法枠組みにより決定される。EUのAI責任枠組みはEU AI法（Regulation (EU) 2024/1689）、提案AI責任指令（COM(2022) 496）、および改正製造物責任指令（Directive (EU) 2024/2853）を含むEU規制体系の中で運用されている。

## 比較表

| 要素 | 韓国 | 米国 | ドイツ | ECHR / EU |
|------|------|------|--------|-----------|
| **AI固有の責任法** | AI基本法（2025年）；固有の責任なし | 連邦法なし | 提案AI責任指令（EU） | AI責任指令（提案）；改正PLD |
| **製造物責任** | 製造物責任法（제조물 책임법） | 不法行為法リステイトメント（第三版）；州法 | ProdHaftG；改正EU PLD 2024/2853 | PLD 2024/2853はソフトウェア/AIを対象 |
| **AI規制枠組み** | AI基本法（2025年） | 大統領令14110；NIST AI RMF | EU AI法（Regulation 2024/1689） | EU AI法 |
| **自律走行車責任** | 自律走行自動車法 | 州法（異なる）；NHTSAガイドライン | StVG第1a条 | UNECE規則 |
| **立証責任** | 原告が負担；限定的転換 | 原告が負担 | 提案AI責任指令で転換 | AI責任指令：因果関係の推定 |
| **透明性/説明可能性要件** | 基本法の原則 | NIST AI RMF（任意） | EU AI法第13条（高リスクAI） | EU AI法で高リスクに義務的 |
| **生成AI責任** | 特に対処されていない | 活発な訴訟（著作権、名誉毀損） | EU AI法：GPAIモデル義務 | EU AI法タイトルVIII-A（GPAI） |

## 韓国

### 法的枠組み

韓国はAIガバナンス枠組みの確立に動いているが、AI関連の損害については主に既存の責任メカニズムに依存している。

**人工知能基本法（인공지능 기본법）：** 2025年1月16日に尹錫悦大統領により署名され、2026年1月から全面施行される。この法律はAI固有の責任制度を創設せずにAIガバナンスの基本原則を確立している。主要規定：

- **第3条：** AI、AIシステム、高影響AIシステムを定義。
- **第10条：** 人間の尊厳の保護、透明性、公正性、安全性、説明責任を含む原則を確立。
- **第27条：** 高影響AIシステム（고위험 인공지능）の運営者は展開前に影響評価を実施しなければならない。
- **第30条：** リスク評価とインシデント調査のためのAI安全研究所（인공지능안전연구소）を設立。

**製造物責任法（제조물 책임법）：** 2000年に制定され2017年に改正されたこの法律は、欠陥製品に対して製造者に厳格責任を課している。第3条は設計、製造、または指示/警告の欠陥に対する責任を確立している。2017年の改正は特定の製品欠陥の主張について立証責任を転換し、消費者が欠陥の存在を証明するのではなく製造者が欠陥の不存在を証明することを義務付けた。製品に組み込まれたAIソフトウェアは同法の範囲に含まれ得るが、独立したソフトウェアやAIサービスへの適用は議論されている。

**民法（민법）第750条――一般不法行為責任：**「故意又は過失により他人に損害を加えた者は、その損害を賠償する責任を負う。」第750条に基づくAI責任は被告の過失（故意または過失）の立証を要するが、開発者が意図も合理的に予見もしなかった自律的AI意思決定から損害が生じた場合に課題を呈する。

**自律走行自動車法（자율주행자동차의 상용화 촉진 및 지원에 관한 법률）：** 2020年制定、2024年改正。第18条は責任配分に対処し、自律走行中の事故について車両運行者が一次的責任を負い、事故が自律走行システムの欠陥に起因する場合は製造者が責任を負うと規定している。

### AI産業とガバナンス

韓国の主要AI開発者にはSamsung（Samsung AI Center）、Naver（HyperCLOVA）、Kakao（KoGPT）が含まれ、すべて基本法の規定に服する。韓国インターネット振興院（KISA）と韓国情報化振興院（NIA）がAI安全評価の技術的支援を提供する。AI倫理委員会（인공지능 윤리위원회）は基本法に基づき設立され、AI開発・利用の倫理指針を策定する。

## 米国

### 法的枠組み

米国は包括的な連邦AI責任法がなく、AI責任を既存の不法行為法枠組みに依存している。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Tesla_Autopilot_cameras.jpg/1280px-Tesla_Autopilot_cameras.jpg" alt="テスラ車のオートパイロット用カメラ。運転支援システムが関わる事故は米国で初期のAI責任訴訟を生んだ。" loading="lazy" />
<figcaption>テスラ車のオートパイロット用カメラ。運転支援システムが関わる事故は米国で初期のAI責任訴訟を生んだ。<span class="credit">Votpuske, <a href="https://commons.wikimedia.org/wiki/File:Tesla_Autopilot_cameras.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

**製造物責任：** AIシステムは不法行為法リステイトメント（第三版）：製造物責任（1998年）に基づく厳格製造物責任の対象となり得る。第2条は製造欠陥、設計欠陥、および不十分な指示または警告の3つのカテゴリーの製品欠陥を確立している。

**過失：** AI開発者および展開者は、AIシステムの設計、訓練、テスト、展開、監視において合理的注意義務を負う。この義務の違反が予見可能な損害をもたらした場合、過失責任が発生する。

**通信品位法第230条（47 U.S.C. Section 230）：** 第230条は第三者が作成したコンテンツについてインタラクティブ・コンピュータ・サービス提供者に免責を提供する。第230条免責がAI生成コンテンツに及ぶかどうかは活発に訴訟されている。

### 主要訴訟

**Doe v. GitHub, Inc.（N.D. Cal., Case No. 4:22-cv-06823）：** GitHub Copilot（OpenAI Codexによる）が訓練データに使用された著作権保護されたオープンソースコードに実質的に類似するコードを生成することで著作権を侵害するとするクラスアクション。

**Anderson v. Stability AI Ltd.（N.D. Cal., Case No. 3:23-cv-00201）：** Stable Diffusionの画像生成が著作権保護された訓練データ画像の要素を再現することで著作権侵害を構成するとするアーティストによるクラスアクション。

**Mata v. Avianca, Inc.（S.D.N.Y. 2023）：** 弁護士がChatGPTにより生成された架空の判例引用を含む準備書面を提出したことで制裁を受けた事件。専門家責任とAI支援法務の問題を提起した。

**大統領令14110（2023年10月30日）：** バイデン大統領のAI安全に関する大統領令は、最も強力なモデルのAI開発者に安全テスト結果を政府と共有することを義務付け、NISTを通じたAI安全・セキュリティ基準を確立し、機関にAI関連の公民権および消費者保護の懸念に対処するよう指示した。

### 州レベルのAI法

コロラド州のSB 24-205（2024年）は、高リスクAIシステムの展開者に影響評価の実施、消費者への通知、合理的保護措置の実施を義務付ける最初の包括的州AI規制を制定した。

## ドイツ

### 法的枠組み

ドイツのAI責任枠組みは包括的なEU規制体系の中で運用されつつ、国内の責任規定を維持している。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Karlsruhe-Bundesgerichtshof-06-2018-gje.jpg/1280px-Karlsruhe-Bundesgerichtshof-06-2018-gje.jpg" alt="カールスルーエにあるドイツの民事・刑事の最上級裁判所、連邦通常裁判所（BGH）。" loading="lazy" />
<figcaption>カールスルーエにあるドイツの民事・刑事の最上級裁判所、連邦通常裁判所（BGH）。<span class="credit">Gerd Eichmann, <a href="https://commons.wikimedia.org/wiki/File:Karlsruhe-Bundesgerichtshof-06-2018-gje.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

**EU AI法（Regulation (EU) 2024/1689）：** 2024年8月1日に発効し2027年8月まで段階的に適用される。直接的に責任制度を創設するものではないが、義務違反が責任請求を裏付け得る義務を確立している。

**提案AI責任指令（COM(2022) 496）：** 2つの重要なメカニズムを創設する：
- **因果関係の推定（第4条）：** 請求者が被告の過失を立証し、過失がAIシステムの出力に影響を与えた可能性が合理的にあることを証明した場合、因果関係の反証可能な推定が確立される。
- **開示権（第3条）：** 裁判所は責任請求の立証に関連する高リスクAIシステムに関する証拠の開示を命じ得る。

**改正製造物責任指令（Directive (EU) 2024/2853）：** AIシステムを含むソフトウェアを「製品」の定義に明示的に含めている（第4条第1項）。

**製造物責任法（Produkthaftungsgesetz, ProdHaftG）：** 改正指令を反映して更新される予定。

**道路交通法第1a条（StVG Section 1a）：** 2021年自律走行法により追加され、SAEレベル4で運行する自律走行車の責任を確立している。

## ECHR & EU

### EU AI法――執行と責任への影響

AI法は主に規制的であり責任法ではないが、その義務は民事責任に重要な影響を創出する：

**注意義務基準としてのコンプライアンス：** AI提供者のAI法義務（リスク管理、データガバナンス、透明性、人的監督）の遵守または不遵守は不法行為責任の判断に影響し得る。義務的要件の不遵守は過失の証拠として扱われる可能性が高い。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg/1280px-European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg" alt="ストラスブールの欧州議会本会議場。" loading="lazy" />
<figcaption>ストラスブールの欧州議会本会議場。<span class="credit">Diliff, <a href="https://commons.wikimedia.org/wiki/File:European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></span></figcaption>
</figure>

### ECHRの積極的義務

ECHRはAI責任を直接扱っていないが、第2条（生命権）、第3条（非人道的取扱いの禁止）、第8条（私生活）に基づく積極的義務の法理は、国がAI関連のリスクに対する十分な規制的・責任的枠組みを確保することを要求し得る：

**Öneryıldız v. Turkey（申立番号48939/99、大法廷、2004年11月30日）：** 裁判所は第2条が危険活動に対する規制的・責任的メカニズムを含む生命権への脅威を抑止する法的枠組みを確立し執行する積極的義務を国に課すと判示した。類推により、国は生命を危険にさらし得るAIシステム（医療AI、自律走行車）が十分な責任枠組みに服することを確保する義務を負い得る。

### AI責任ギャップ分析

欧州委員会のAI責任指令提案の影響評価はいくつかの責任ギャップを特定した：

- **不透明性ギャップ：** AIの意思決定プロセスは請求者が特定の因果関係を証明するには複雑すぎる場合があり、既存の責任枠組みでは十分に対処し得ない証拠上の障壁を生じさせる。
- **自律性ギャップ：** AIシステムがより自律的になるにつれ、人間の過失とAIによる損害との関連が弱まり、過失ベースの責任モデルに挑戦する。
- **多当事者ギャップ：** AIサプライチェーンは複数の行為者（データ提供者、モデル開発者、展開者、運営者）を含み、責任者の特定を困難にする。
- **適応ギャップ：** 展開後に学習し進化するAIシステムは、最初の市場投入時には存在しなかった欠陥を発展させ得る。

## 比較分析

### 責任パラダイム

4つの法域はAI責任に対する異なるアプローチを代表する。韓国と米国は主に既存の不法行為および製造物責任の枠組みを適用し、AIへの適用に不確実性を生じさせている。EUはAI責任指令案と改正PLDを通じてAI固有の責任規則を策定している。

### 立証責任

最も重要な実際的差異は立証責任に関するものである。提案EU AI責任指令の因果関係の推定は、「ブラックボックス」問題に対処し、請求者の証拠上の負担を大幅に軽減する。韓国の2017年製造物責任法改正は製品欠陥について部分的に立証責任を転換する。米国の不法行為法は伝統的な原告の立証責任を維持するが、res ipsa loquiturが一部のAI文脈で適用され得る。

### 規制と責任の相互作用

EUの包括的規制（AI法）と特化した責任規則（AI責任指令、改正PLD）を組み合わせるアプローチは最も統合された枠組みを創出する。米国のアプローチは規制（任意基準、行政ガイダンス）と責任（既存の不法行為法）を分離し、潜在的ギャップを生じさせる。

### 自律走行車責任

4つの法域すべてが自律走行車責任に対処しており、AI固有の責任法の最も発展した分野を代表する。ドイツのStVG第1a条、韓国の自律走行自動車法、および米国の各州法はすべて、事故の原因と関与する自律性のレベルに基づき運営者と製造者の間で責任を配分している。

## 年表

| 年 | 法域 | 出来事 |
|------|------|--------|
| 2017 | 韓国 | 製造物責任法改正（立証責任の転換） |
| 2020 | 韓国 | 自律走行自動車法制定 |
| 2020 | 米国 | 国家AI推進法制定 |
| 2021 | ドイツ | 自律走行法（StVG第1a条）制定 |
| 2022 | 米国 | AI権利章典の青写真公表 |
| 2022 | EU | 提案AI責任指令（COM(2022) 496）公表 |
| 2023 | 米国 | AI安全に関する大統領令14110（10月30日） |
| 2023 | 米国 | Mata v. Avianca：AI生成偽引用で弁護士制裁 |
| 2024 | EU | AI法発効（8月1日） |
| 2024 | EU | 改正製造物責任指令採択（10月10日） |
| 2024 | 米国 | コロラド州SB 24-205：最初の包括的州AI規制 |
| 2025 | 韓国 | AI基本法署名（1月16日；2026年1月施行） |

## 参考文献

### 韓国
- 人工知能基本法（인공지능 기본법）、2025年。
- 製造物責任法（제조물 책임법）、2017年改正。参照：https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=46893&type=part&key=9
- 民法（민법）第750条。
- 自律走行自動車法（자율주행자동차법）、2020年。

### 米国
- Executive Order 14110 on AI Safety, October 30, 2023. 参照：https://www.whitehouse.gov/briefing-room/presidential-actions/2023/10/30/executive-order-on-the-safe-secure-and-trustworthy-development-and-use-of-artificial-intelligence/
- Restatement (Third) of Torts: Products Liability (1998).
- 47 U.S.C. Section 230 (CDA Section 230).
- Doe v. GitHub, Case No. 4:22-cv-06823 (N.D. Cal.).
- Colorado SB 24-205 (2024).

### ドイツ
- 製造物責任法（Produkthaftungsgesetz, ProdHaftG）。参照：https://www.gesetze-im-internet.de/prodhaftg/
- StVG第1a条（自律走行）。参照：https://www.gesetze-im-internet.de/stvg/__1a.html
- 自律走行法（Gesetz zum autonomen Fahren）、2021年。

### ECHR & EU
- EU AI法、Regulation (EU) 2024/1689。参照：https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- 提案AI責任指令、COM(2022) 496。参照：https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52022PC0496
- 改正製造物責任指令 (EU) 2024/2853。参照：https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024L2853
- Öneryıldız v. Turkey, Application No. 48939/99, ECtHR Grand Chamber Judgment of November 30, 2004.
