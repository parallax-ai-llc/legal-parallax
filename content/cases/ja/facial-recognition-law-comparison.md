---
id: "facial-recognition-law-comparison"
name: "顔認識技術：法域横断的法的分析"
date: "2026-03-11"
nationality: "比較"
occupation: ["テクノロジー法", "プライバシー法", "生体認証規制"]
image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Face_Recognition_Field_Test_at_S%C3%BCdkreuz_12.jpg/1280px-Face_Recognition_Field_Test_at_S%C3%BCdkreuz_12.jpg"
imageCredit: "C.Suthorn, <a href=\"https://commons.wikimedia.org/wiki/File:Face_Recognition_Field_Test_at_S%C3%BCdkreuz_12.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Facial_recognition_system"
lastUpdated: "2026-03-11"
---

## 概要

顔認識技術（안면인식 기술）――顔の特徴に基づいて個人を識別または認証するためのデジタル画像の自動処理――は、公共の安全、プライバシー権、市民的自由の交差点に位置し、テクノロジー規制において最も争いの激しい分野のひとつとなっている。韓国は顔認識を主に個人情報保護法（개인정보 보호법、PIPA）を通じて規制しており、同法は顔認識データを収集・処理に明示的な同意を必要とする機微個人情報（민감정보）として分類している。2023年のPIPAの包括的改正は生体データの保護を強化し、個人情報保護委員会（개인정보보호위원회、PIPC）を強化された執行権限を有する統一的な監督機関として設立した。米国には包括的な連邦顔認識法が存在せず、州および地方の規制のパッチワークに依拠している。イリノイ州の生体認証情報プライバシー法（BIPA, 740 ILCS 14）が最も重要な法律であり、個人訴権を規定し、6億5,000万ドルのFacebook和解（2021年）および2億2,800万ドルのBNSF Railway評決（2023年）を含む画期的な訴訟を生み出した。サンフランシスコ、ボストン、ポートランドを含む複数の都市が政府による顔認識の使用を全面的に禁止している。ドイツはGDPR（明示的な同意または法的根拠なしに識別目的での生体データの処理を禁止する第9条）を通じて顔認識を規制し、連邦データ保護法（Bundesdatenschutzgesetz, BDSG）がこれを補完している。ハンブルクデータ保護当局による2020年のClearview AIのドイツでの活動に対する介入、およびベルリン委員による2023年のリアルタイム生体認証監視に対する執行措置が重要な先例となっている。EUレベルでは、人工知能法（Regulation (EU) 2024/1689）が2024年6月に採択され、公共空間でのリアルタイム遠隔生体認証識別を、法執行に関する狭い例外を伴う禁止されたAI行為として分類した。GDPRが基本的なデータ保護の枠組みを提供し、欧州人権裁判所は生体認証システムによる大規模監視が条約第8条に違反し得ることを認めている。

## 比較表

| 要素 | 韓国 | 米国 | ドイツ | ECHR / EU |
|------|------|------|--------|-----------|
| **主要法令** | PIPA（개인정보 보호법、2023年改正） | 連邦法なし；BIPA（イリノイ州）；州・地方の禁止 | GDPR第9条；BDSG；AI法（2024/1689） | AI法（2024/1689）；GDPR第9条；ECHR第8条 |
| **顔データの分類** | 機微個人情報（민감정보） | 生体認証識別子（州法に基づく） | 特別カテゴリーデータ（GDPR第9条） | 識別目的の生体データ（GDPR第9条） |
| **同意要件** | 収集に明示的な同意が必要 | BIPA：書面による説明付き同意；州により異なる | 明示的な同意または法的根拠（GDPR第9条(2)） | 明示的な同意または法的根拠 |
| **リアルタイム公共監視** | 特定の禁止なし；PIPA制限が適用 | 一部都市で禁止；連邦レベルの禁止なし | AI法に基づき禁止、法執行の例外あり | AI法に基づき禁止、狭い例外あり |
| **個人訴権** | 限定的；主に行政的執行 | あり（BIPA第20条） | 限定的；GDPR第79-82条に基づくデータ主体の権利 | GDPR第79条（司法救済を受ける権利）；第82条（損害賠償） |
| **法執行機関の使用** | PIPAに従う；令状要件 | 合衆国憲法修正第4条の制約；州法は異なる | GDPR＋AI法の制限；連邦警察法の制約 | AI法は重大犯罪について狭い例外を許可 |
| **最高制裁金額** | 売上高の4%または20億韓国ウォンの罰金 | BIPA：違反1件あたり1,000～5,000ドル（法定損害賠償） | GDPR：最大2,000万ユーロまたは全世界売上高の4%；AI法：最大3,500万ユーロまたは売上高の7% | AI法：最大3,500万ユーロまたは全世界売上高の7% |

## 韓国

### 法的枠組み

韓国の顔認識技術規制は、主に個人情報保護法（개인정보 보호법、PIPA）を通じて運用されており、同法は顔認識データを生体認証情報（생체인식정보）および機微個人情報（민감정보）のより広いカテゴリーの中に分類している。

**個人情報保護法（PIPA）：** PIPAは2011年に初めて制定され、2023年に包括的に改正された個人情報の収集、利用、処理を規律する包括的データ保護法である。第23条に基づき、識別目的で使用される生体データを含む機微個人情報は、データ主体の明示的な同意がある場合、または法律で特別に認められている場合にのみ処理できる。2023年の改正は生体認証情報の定義を強化し、個人情報保護委員会（PIPC、개인정보보호위원회）の権限を拡大した。

### PIPC顔認識ガイドライン

PIPCは公的・私的環境における顔認識技術の使用に関する分野別ガイドラインを発出した。主な要件は以下の通りである：

**目的制限：** 顔認識データは特定の開示された目的のためにのみ収集でき、追加的な同意なしに他の目的に転用することはできない。

**データ最小化：** 記載された目的に必要な最小限の顔データのみを収集できる。顔テンプレートの長期保存には別途の正当化およびセキュリティ措置が必要である。

**公共への通知：** 顔認識システムが一般に公開された空間に設置される場合、監視区域に入る個人に対し明確な通知が提供されなければならない。

### スマートシティおよび交通機関への応用

韓国は仁川国際空港の生体認証搭乗システムやソウルメトロの実験的な非接触決済システムなど、複数のパイロットプログラムで顔認識を導入している。これらの導入はPIPAの要件に基づいて運用され、定期的なPIPCの審査の対象となっている。スマートシティ法（스마트도시법）は、技術を活用した都市環境におけるデータガバナンスの補完的な枠組みを提供している。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/20150209CCTV%EC%84%A4%EC%B9%98%EC%95%88%EB%82%B484.jpg/1280px-20150209CCTV%EC%84%A4%EC%B9%98%EC%95%88%EB%82%B484.jpg" alt="韓国のCCTV設置案内板。個人情報保護法はカメラ設置時の案内表示を義務づけている" loading="lazy" />
<figcaption>韓国のCCTV設置案内板。個人情報保護法はカメラ設置時の案内表示を義務づけている<span class="credit">최광모, <a href="https://commons.wikimedia.org/wiki/File:20150209CCTV%EC%84%A4%EC%B9%98%EC%95%88%EB%82%B484.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

### 執行

2024年、PIPCは顔認識に関連する最初の主要な執行措置を発動し、適切な顧客の同意や通知なしに店内顔認識を導入した小売チェーンに12億韓国ウォンの罰金を科した。委員会は収集されたすべての顔テンプレートの削除および違反の公表を命じた。

## 米国

### 法的枠組み

米国には顔認識技術を特別に規律する包括的な連邦法が存在しない。規制は州の生体認証プライバシー法、地方自治体の禁止、憲法上の制約、および連邦機関のガイダンスの組み合わせにより行われている。

**イリノイ州生体認証情報プライバシー法（BIPA, 740 ILCS 14, 2008年）：** BIPAは米国で最も重要な生体認証プライバシー法である。同法は民間事業者に対し、生体認証識別子（顔の形状スキャンを含む）を収集する前に書面による説明付き同意を取得すること、公開されている保存・破棄方針を策定すること、および生体データの販売やそれによる利益を控えることを求めている。重要なことに、BIPAは個人訴権（第20条）を規定しており、過失による違反には1件あたり1,000ドル、故意または無謀な違反には1件あたり5,000ドルの法定損害賠償を認めている。

**BIPAの画期的な訴訟：**

| 事件 | 年 | 結果 |
|------|------|------|
| Rosenbach v. Six Flags Entertainment | 2019年（イリノイ州最高裁） | BIPA請求に実害は不要；違反そのもので十分 |
| In re Facebook Biometric Information Privacy Litigation | 2021年 | 顔認識タグ機能に関する6億5,000万ドルの集団訴訟和解 |
| Rogers v. BNSF Railway Co. | 2023年 | 同意なき指紋スキャンに対する2億2,800万ドルの陪審評決 |
| Cothron v. White Castle System | 2023年（イリノイ州最高裁） | 個々のスキャンがそれぞれ別個の違反を構成し、潜在的損害賠償額を大幅に増加 |

**その他の州法：** テキサス州（Tex. Bus. & Com. Code Section 503.001）およびワシントン州（RCW 19.375）は生体認証プライバシー法を有するが、個人訴権を欠いている。コロラド州、バージニア州、コネチカット州、およびその他の包括的プライバシー法を有する州は、生体データをその適用範囲に含めている。カリフォルニア州のCCPA/CPRAは生体認証情報を機微個人情報として分類している。

### 自治体および州レベルの禁止

複数の法域が顔認識の全面的な禁止またはモラトリアムを制定している：

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/San_Francisco_City_Hall%2C_nighttime%2C_September_2016.jpg/1280px-San_Francisco_City_Hall%2C_nighttime%2C_September_2016.jpg" alt="サンフランシスコ市庁舎。同市は2019年、行政機関による顔認識の利用を禁じた米国最初期の都市の一つとなった" loading="lazy" />
<figcaption>サンフランシスコ市庁舎。同市は2019年、行政機関による顔認識の利用を禁じた米国最初期の都市の一つとなった<span class="credit">Dllu, <a href="https://commons.wikimedia.org/wiki/File:San_Francisco_City_Hall,_nighttime,_September_2016.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

- **サンフランシスコ**（2019年）：政府による顔認識の使用を禁止した最初の主要都市（秘密監視禁止条例）。
- **ボストン**（2020年）：市政府による顔認識の使用を禁止。
- **オレゴン州ポートランド**（2020年）：公共施設における政府および民間セクターの両方による使用を禁止。
- **ワシントン州キング郡**（2021年）：議会の承認なしの郡政府による使用を禁止。
- **マサチューセッツ州**（2021年）：限定的な連邦法執行目的を除き、政府による使用の全州モラトリアム。

### 連邦レベルの動向

包括的な連邦法はまだ制定されていないが、顔認識・生体認証技術モラトリアム法（複数の議会で再提出）およびアメリカデータプライバシー保護法（ADPPA）を含む複数の法案が提出されている。FTCは欺瞞的な生体認証行為に対して第5条の権限を行使し、2023年にRite Aidに対して顔認識監視の使用停止を命じた。同システムは女性および有色人種に対して不釣り合いに誤検出を生じさせていた。

## ドイツ

### 法的枠組み

ドイツの顔認識技術規制は、EUのデータ保護およびAIガバナンスの枠組みの中で運用されており、重要な国内執行経験を有している。

**GDPR第9条：** 自然人を一意に識別する目的での生体データの処理は、GDPR第9条(1)に基づき禁止されており、明示的な同意、EUまたは加盟国法に基づく実質的な公共の利益、およびその他の特定の根拠を含む第9条(2)に列挙された例外に従う。ドイツはGDPRの開放条項（第9条(4)）を連邦データ保護法（Bundesdatenschutzgesetz, BDSG）の規定を通じて行使し、生体データの処理に追加的な条件を課している。

**連邦データ保護法（BDSG）：** BDSG第22条はGDPR第9条を補完し、生体データを含む特別カテゴリーデータの実質的な公共の利益のための処理には、データ主体の利益を保護するための適切かつ具体的な措置を必要とすることを規定している。

### Clearview AIに対する執行

ハンブルクデータ保護・情報自由委員（Hamburgische Beauftragte für Datenschutz und Informationsfreiheit）は2020年にClearview AIに対する欧州で最初の執行措置のひとつを発動し、同社にハンブルク住民の生体プロファイルをデータベースから削除するよう命じた。委員は、Clearview AIによる公開されている写真のスクレイピングおよび顔認識プロファイルの作成が、処理の適法な根拠がなく有効な同意も得られていないため、GDPR第6条および第9条に違反していると判断した。

### リアルタイム監視に関する論争

2017年から2018年にかけてドイツ連邦警察（Bundespolizei）がベルリン南十字駅（Berlin Südkreuz）で実施した顔認識のパイロットプロジェクトは、大きな社会的関心と法的議論を呼んだ。このパイロットはボランティアのデータベースに対するリアルタイム識別をテストし、検出率約80パーセントを報告したが、市民的自由団体は誤検出率を容認できないほど高いと評価した。ベルリンデータ保護委員（Berliner Beauftragte für Datenschutz und Informationsfreiheit）は、パイロットの法的根拠およびその拡大の可能性について懸念を表明した。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Ueberwachungskamera.G01.Bahnhof.Berlin.Suedkreuz.jpg/1280px-Ueberwachungskamera.G01.Bahnhof.Berlin.Suedkreuz.jpg" alt="連邦警察の顔認識試験(2017〜2018年)が行われたベルリン南十字駅の監視カメラ" loading="lazy" />
<figcaption>連邦警察の顔認識試験(2017〜2018年)が行われたベルリン南十字駅の監視カメラ<span class="credit">Membeth, <a href="https://commons.wikimedia.org/wiki/File:Ueberwachungskamera.G01.Bahnhof.Berlin.Suedkreuz.jpg">Wikimedia Commons</a>, <a href="http://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></span></figcaption>
</figure>

### AI法の実施

2024年のEU AI法の採択を受け、ドイツは公共空間でのリアルタイム遠隔生体認証識別の禁止を実施しており、狭い法執行上の例外には、規定された犯罪に対する事前の司法的認可が必要とされている。

## ECHR・EU

### EU人工知能法（Regulation (EU) 2024/1689）

AI法は2024年6月13日に採択され、顔認識技術に関する世界で最も包括的な法的枠組みを確立した：

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg/1280px-European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg" alt="ストラスブールの欧州議会本会議場" loading="lazy" />
<figcaption>ストラスブールの欧州議会本会議場<span class="credit">Diliff, <a href="https://commons.wikimedia.org/wiki/File:European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></span></figcaption>
</figure>

**禁止される行為（第5条）：** AI法は、法執行目的での公共空間におけるリアルタイム遠隔生体認証識別システムを禁止しており、3つの狭い例外に従う。すなわち、誘拐、人身売買、または性的搾取の特定の被害者の捜索、特定の、実質的かつ差し迫った生命への脅威または合理的に予見可能なテロ攻撃の防止、および規定された重大犯罪の嫌疑者の識別である。各例外には事前の司法的認可（緊急の場合は24時間以内の認可）が必要である。

**高リスク分類（第6条、附属書III）：** 禁止の対象とならない生体認証識別システムは高リスクAIシステムとして分類され、リスク管理システム、データガバナンス、技術文書、透明性、人間による監視、および正確性と堅牢性の基準を含む義務的要件の対象となる。

**制裁金：** 禁止される行為の規定への違反には、最大3,500万ユーロまたは全世界年間売上高の7%のいずれか高い方の制裁金が科される。これはAI法で最も厳しい制裁区分である。

### GDPRの枠組み

GDPR第9条は、有効な法的根拠なしに識別目的で生体データを処理することの基本的禁止を規定している。欧州データ保護会議（EDPB）はガイドライン05/2022を発出し、法執行分野における顔認識技術の使用について以下のことを確立した：

- 顔認識は第9条に基づく生体データの処理に該当する。
- 公共空間でのリアルタイム顔認識は、基本的権利に対する特に重大なリスクを生じさせる。
- 必要性および比例性の原則が厳格に適用されなければならない。

### 欧州人権裁判所

**Gaughran v. United Kingdom (Application No. 45245/15, Judgment of February 13, 2020)：** 裁判所は、記録可能な犯罪について有罪判決を受けた者の写真、指紋、DNAプロファイルをその重大性にかかわらず無期限に保存した事案で、第8条の違反を認定した。裁判所は、生体データの保存は比例的でなければならず、審査および削除の可能性を含む実効的な保障措置に服さなければならないことを強調した。

**Glukhin v. Russia (Application No. 11519/20, Judgment of July 4, 2023)：** 顔認識監視に関する重要な事件において、裁判所はロシアが顔認識技術を使用して政治的抗議者を識別しその後逮捕した事案が条約第8条および第10条に違反すると認定した。裁判所は、顔認識技術の使用を規律する適切な法的保障措置の欠如が、表現の自由に対する萎縮効果と相まって、監視を不均衡なものとしたと判示した。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg/1280px-Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg" alt="ストラスブールの欧州人権裁判所(人権宮)" loading="lazy" />
<figcaption>ストラスブールの欧州人権裁判所(人権宮)<span class="credit">Gzen92, <a href="https://commons.wikimedia.org/wiki/File:Cour_europ%C3%A9enne_des_droits_de_l%27homme_(Strasbourg)_(2).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

### 欧州評議会のイニシアティブ

欧州評議会は2021年1月に顔認識に関するガイドラインを採択した。これは顔認識ガバナンスを特別に取り扱った最初の国際文書である。ガイドラインは、厳格な必要性および比例性の要件、大規模監視のリスクを生じさせる顔認識の使用に対するモラトリアム、ならびに法執行および国家安全保障の文脈での使用に対する強化された保障措置を求めている。

## 比較分析

### 規制モデル

4つの法域は明らかに異なる規制モデルを採用している。韓国は顔認識を一般的なデータ保護の枠組み（PIPA）に統合し、機微個人情報のサブカテゴリーとして扱っている。米国は規制を州の生体認証プライバシー法、地方の禁止、および憲法原則に分散させており、連邦レベルの法的枠組みが存在しない。ドイツはEUの重層的アプローチを適用しており、GDPRのデータ保護義務がAI法の使用特定的な禁止により補完されている。EU枠組みは最も包括的なアプローチを示しており、データ保護（GDPR）、AIガバナンス（AI法）、および人権（ECHR）の次元を結合している。

### 法執行機関の使用

顔認識の法執行目的での使用の許容性は劇的に異なっている。EU AI法は司法的認可を必要とする狭い例外を伴う一般的な禁止を創設している。米国の複数の都市が政府による使用の全面的な禁止を制定している。韓国はPIPAの要件および令状手続きに従う法執行機関の使用を許可している。ECHRのGlukhin判決は、国内法上の権限にかかわらず、抗議者に対する顔認識監視が条約上の権利を侵害し得ることを示唆している。

### 民間セクターの責任

イリノイ州のBIPAは、違反ごとの法定損害賠償を伴う個人訴権を規定する点で、世界的に際立っており、コンプライアンスに対する強力な経済的インセンティブを創出している。EUは主にデータ保護当局を通じた規制的執行およびAI法の行政的制裁金に依拠している。韓国は主にPIPCの行政的執行に依存しているが、PIPAに基づく損害賠償の私的請求も理論上は可能である。

### 新興する収斂

異なる出発点にもかかわらず、すべての法域においてリアルタイムの公共顔認識に対するより厳格な規制への収斂が明らかである。EUの全面的な禁止、米国の自治体による禁止、韓国の規制強化の姿勢、およびECHRの拡大する積極的義務の判例法はすべて、公共空間における顔認識の無制限な展開は基本的権利と両立しないという世界的なコンセンサスに向かっている。

## 年表

| 年 | 法域 | 出来事 |
|------|------|--------|
| 2008年 | 米国 | イリノイ州が生体認証情報プライバシー法（BIPA）を制定 |
| 2011年 | 韓国 | PIPA制定、生体データを機微情報として分類 |
| 2016年 | EU | GDPR採択（2018年適用開始）；第9条が生体データの処理を制限 |
| 2017年 | ドイツ | ベルリン南十字駅顔認識パイロット開始 |
| 2019年 | 米国 | サンフランシスコが政府による顔認識の使用を禁止 |
| 2019年 | 米国 | Rosenbach v. Six Flags：イリノイ州最高裁がBIPA請求に実害不要と判示 |
| 2020年 | ドイツ | ハンブルクDPAがClearview AIに生体プロファイルの削除を命令 |
| 2020年 | ECHR | Gaughran v. UK：無期限の生体データ保存は第8条に違反 |
| 2020年 | 米国 | ボストンおよびポートランドが顔認識禁止を制定 |
| 2021年 | 米国 | 6億5,000万ドルのFacebook BIPA和解が承認 |
| 2021年 | 欧州評議会 | 顔認識に関するガイドラインを採択 |
| 2022年 | EU | EDPBが法執行における顔認識に関するガイドライン05/2022を発出 |
| 2023年 | 韓国 | PIPA包括改正；生体データ保護を強化 |
| 2023年 | ECHR | Glukhin v. Russia：抗議者に対する顔認識監視は第8条および第10条に違反 |
| 2023年 | 米国 | 2億2,800万ドルのBNSF Railway BIPA評決；Cothron v. White Castleがスキャンごとの責任を拡大 |
| 2024年 | EU | AI法採択；リアルタイム公共生体認証識別を狭い例外付きで禁止 |

## 参考文献

### 韓国
- Personal Information Protection Act（개인정보 보호법）, Act No. 19234（2023年改正）。入手先：https://elaw.klri.re.kr/
- Personal Information Protection Commission（PIPC、개인정보보호위원회）、顔認識技術に関するガイドライン。
- 「South Korea's Data Protection Reforms」、Asia Privacy Bridge Forum、2023年。

### 米国
- Biometric Information Privacy Act (BIPA), 740 ILCS 14。入手先：https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004
- Rosenbach v. Six Flags Entertainment Corp., 2019 IL 123186 (Ill. 2019)。
- In re Facebook Biometric Information Privacy Litigation, No. 3:15-cv-03747 (N.D. Cal.)。
- Cothron v. White Castle System, Inc., 2023 IL 128004 (Ill. 2023)。
- FTC、「Rite Aid Banned from Using AI Facial Recognition」、2023年12月19日。

### ドイツ
- Bundesdatenschutzgesetz (BDSG)、第22条。入手先：https://www.gesetze-im-internet.de/bdsg_2018/__22.html
- Hamburg Commissioner for Data Protection、「Clearview AI Ordered to Delete Data」、2020年。
- 「Berlin Südkreuz Facial Recognition Pilot Report」、Bundespolizei、2018年。

### ECHR・EU
- Regulation (EU) 2024/1689（AI法）。入手先：https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- GDPR、第9条。入手先：https://eur-lex.europa.eu/eli/reg/2016/679/oj
- EDPB Guidelines 05/2022 on the use of facial recognition technology in law enforcement。
- Gaughran v. United Kingdom, Application No. 45245/15, ECtHR Judgment of February 13, 2020。
- Glukhin v. Russia, Application No. 11519/20, ECtHR Judgment of July 4, 2023。
- Council of Europe、「Guidelines on Facial Recognition」、2021年1月。
