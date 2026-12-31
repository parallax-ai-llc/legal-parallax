---
id: "biometric-data-law-comparison"
name: "生物识别数据监管：跨司法管辖区法律分析"
date: "2026-03-11"
nationality: "比较法"
occupation: ["科技法", "隐私法", "数据保护"]
image: "https://upload.wikimedia.org/wikipedia/commons/6/67/Fingerprint_scanner_identification.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original"
imageCredit: "Rachmaninoff, <a href=\"https://commons.wikimedia.org/wiki/File:Fingerprint_scanner_identification.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/3.0\">CC BY-SA 3.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Biometrics"
lastUpdated: "2026-03-11"
---

## 概述

生物识别数据监管（생체정보 규제）——规制指纹、面部几何特征、虹膜图案、声纹、步态模式和DNA等唯一识别性生物和行为特征的采集、处理、存储和使用的法律框架——随着生物识别系统在商业、政府和消费者应用中的普及，已成为科技法的关键领域。韩国通过《个人信息保护法》（개인정보 보호법，PIPA）对生物识别数据进行监管，该法将生物识别信息（생체인식정보）归类为第23条规定的需要明示同意的敏感个人信息（민감정보），并由《信用信息法》（신용정보법）规制金融服务中的生物识别使用，以及个人信息保护委员会（PIPC，개인정보보호위원회）的行业专项指南加以补充；2023年PIPA修正案引入了增强的生物识别数据保护措施，包括更严格的目的限制、数据最小化要求和强制性安全措施。美国通过各州法律的拼凑体系处理生物识别数据问题，其中伊利诺伊州的Biometric Information Privacy Act (BIPA, 740 ILCS 14, 2008)因其私人诉权和按次违规赔偿而成为全球最具影响力的法规，自2015年以来已产生超过50亿美元的和解和判决金额；德克萨斯州、华盛顿州以及越来越多制定综合隐私法的州也对生物识别数据进行监管，但尚无联邦综合性生物识别隐私法。德国适用GDPR对作为特殊类别个人数据的生物识别数据的严格保护（第9条），并由《联邦数据保护法》（Bundesdatenschutzgesetz, BDSG）和行业专项法规加以补充，德国数据保护机构已对生物识别数据处理者采取重大执法行动，包括针对Clearview AI和工作场所生物识别监控系统。在欧盟层面，GDPR第9条提供了在缺乏明示同意或法律授权的情况下禁止处理用于识别的生物识别数据的基本禁令，AI Act (Regulation (EU) 2024/1689)对生物识别系统施加额外限制，欧洲人权法院已在S. and Marper v. United Kingdom (2008)和Gaughran v. United Kingdom (2020)等案件中确认生物识别数据的采集和保留涉及第8条的保护。

## 比较表

| 要素 | 韩国 | 美国 | 德国 | ECHR / 欧盟 |
|------|------|------|------|-------------|
| **主要法规** | PIPA第23条（2023年修订）；《信用信息法》 | BIPA（伊利诺伊州）；各州隐私法；无联邦法律 | GDPR第9条；BDSG；AI Act | GDPR第9条；AI Act (2024/1689)；ECHR第8条 |
| **定义范围** | 生物识别信息（생체인식정보） | BIPA：视网膜/虹膜扫描、指纹、声纹、面部/手部几何特征 | 用于唯一识别的生物识别数据（GDPR第4条第(14)款） | GDPR第4条第(14)款：身体、生理、行为特征 |
| **同意标准** | 明示同意（명시적 동의） | BIPA：采集前的书面知情同意 | 明示同意（GDPR第9条第(2)款第(a)项） | 明示同意或法律依据 |
| **私人诉权** | 有限；以行政执法为主 | BIPA：有（每次违规1,000-5,000美元） | GDPR第82条（赔偿请求）；私人执法有限 | GDPR第79条（司法救济）；第82条（赔偿） |
| **保留期限** | 以目的为限；目的实现后销毁 | BIPA：3年或目的完成，以先到者为准 | 目的限制；存储最小化 | GDPR第5条第(1)款第(e)项存储限制 |
| **执法豁免** | 适用PIPA；需要令状 | 第四修正案；各州豁免不一 | GDPR第10条；Law Enforcement Directive 2016/680 | LED 2016/680；AI Act执法例外 |
| **最高处罚** | 收入的4%或20亿韩元 | BIPA：每次违规1,000-5,000美元（无法定上限） | GDPR：最高2000万欧元或4%营业额 | GDPR：最高2000万欧元或4%营业额 |

## 韩国

### 法律框架

韩国的生物识别数据监管将综合性数据保护立法与行业专项规则相结合，反映了该国在银行、交通和门禁控制领域广泛部署生物识别系统的现实。

**《个人信息保护法》（PIPA，개인정보 보호법）：** 第23条将生物识别信息（생체인식정보）归类为敏感个人信息（민감정보），适用更高的处理要求。生物识别数据的采集和处理须获得数据主体的明示同意（명시적 동의），并清楚告知拟采集的具体生物识别数据、采集目的和保留期限。

### 2023年PIPA修正案

2023年PIPA综合修正案引入了多项专门加强生物识别数据保护的规定：

**增强的定义：** 修正案明确生物识别数据不仅包括原始生物识别样本（指纹、面部图像），还包括用于识别或认证的生物识别模板和衍生数据。

**目的限制：** 为某一目的采集的生物识别数据未经额外的明示同意不得挪作他用。为银行认证目的采集指纹的金融机构不得将同一数据用于营销分析。

**强制性安全措施：** 处理生物识别数据的数据控制者必须对存储的生物识别模板实施加密、将生物识别数据访问权限限于授权人员的访问控制措施以及定期安全审计。PIPC已发布详细的技术指南，规定了生物识别数据的最低加密标准。

**数据泄露通知：** 涉及生物识别数据的数据泄露须在72小时内强制通知PIPC和受影响个人，并考虑到生物识别标识符的不可逆性而适用增强的报告要求。

### 金融领域应用

《信用信息法》（신용정보법）规制金融服务中的生物识别认证。韩国银行广泛部署指纹和面部识别用于移动银行认证，2024年约85%的移动银行交易使用生物识别验证。金融委员会（금융위원회）发布指南，要求金融机构将生物识别数据与其他客户记录分开保存，并提供非生物识别认证替代方案。

### 执法

2024年，PIPC开展了首次专门针对生物识别数据合规的执法检查，检查了45家部署面部识别和指纹系统的组织。委员会向12家实体发出整改命令，包括未经充分同意使用面部识别的零售商和未经适当告知采集指纹数据的健身中心。

## 美国

### 法律框架

美国依赖州级生物识别隐私法，缺乏联邦综合性法规，造成各司法管辖区之间义务的显著差异。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Illinois_State_Capitol_dome.jpg/1280px-Illinois_State_Capitol_dome.jpg" alt="斯普林菲尔德的伊利诺伊州议会大厦穹顶" loading="lazy" />
<figcaption>伊利诺伊州议会大厦，美国唯一赋予私人诉权的生物识别法律——2008年《生物识别信息隐私法》（BIPA）在此制定。<span class="credit">Daniel Schwen, <a href="https://commons.wikimedia.org/wiki/File:Illinois_State_Capitol_dome.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

**伊利诺伊州Biometric Information Privacy Act (BIPA, 740 ILCS 14, 2008)：** BIPA仍然是全球最具影响力的生物识别隐私法规。2008年在Pay By Touch（一家基于指纹的支付公司）破产后颁布，BIPA旨在防止生物识别数据进入不受监管的市场。主要规定：

- **书面知情同意（第15(b)条）：** 私人实体必须书面告知个人生物识别数据采集的具体目的和持续时间，并在采集前获得书面同意。
- **保留和销毁（第15(a)条）：** 实体必须建立公开可用的保留计划和销毁政策，在初始目的实现或个人最后一次互动起3年内（以先到者为准）销毁生物识别数据。
- **禁止出售或牟利（第15(c)条）：** 生物识别标识符不得被出售、出租、交易或以其他方式牟利。
- **私人诉权（第20条）：** 受损害者可就每次过失违规获得1,000美元赔偿，每次故意或重大过失违规获得5,000美元赔偿，外加合理律师费。

### 里程碑式BIPA诉讼

| 案件 | 年份 | 结果 | 意义 |
|------|------|------|------|
| Rosenbach v. Six Flags | 2019 | 伊利诺伊州最高法院：无需实际损害 | 降低了原告资格门槛；开启了诉讼闸门 |
| In re Facebook BIPA Litigation | 2021 | 6.5亿美元和解 | 最大的生物识别隐私和解案；面部识别标签 |
| Rogers v. BNSF Railway | 2023 | 2.28亿美元陪审团裁决 | 未经同意的工作场所指纹扫描 |
| Cothron v. White Castle | 2023 | 伊利诺伊州最高法院：每次扫描构成单独违规 | 指数级增加了潜在赔偿金额 |
| Tims v. Black Horse Carriers | 2023 | 伊利诺伊州最高法院：5年诉讼时效 | 解决了时效期间的不确定性 |

### 其他州法律

**德克萨斯州Capture or Use of Biometric Identifier Act (CUBI, 2009)：** 要求知情同意并禁止出售生物识别数据，但不提供私人诉权。由德克萨斯州总检察长执法，每次违规最高处罚25,000美元。2024年，德克萨斯州总检察长对Meta提起14亿美元的面部识别违规诉讼。

**华盛顿州Biometric Privacy Law (RCW 19.375, 2017)：** 禁止未经同意将生物识别标识符登记入用于商业目的的数据库。无私人诉权；由总检察长执法。

**综合隐私法：** 加利福尼亚州（CCPA/CPRA）、弗吉尼亚州（VCDPA）、科罗拉多州（CPA）、康涅狄格州（CTDPA）及其他州在其敏感个人信息定义中纳入了生物识别数据，同意和处理要求各有不同。

## 德国

### 法律框架

德国适用欧盟的综合性生物识别数据保护框架，并辅以国内实施和重大执法行动。

**GDPR第9条的适用：** 根据第9条第(1)款，为唯一识别自然人目的而处理生物识别数据原则上被禁止，除非适用第9条第(2)款的例外情形。生物识别数据处理的主要合法依据是明示同意（第9条第(2)款第(a)项）和以欧盟或成员国法律为基础的重大公共利益（第9条第(2)款第(g)项）。

**BDSG第22条：** BDSG补充了GDPR第9条，规定为重大公共利益目的处理包括生物识别数据在内的特殊类别数据，须采取适当和具体的措施保护数据主体利益。这些措施包括技术和组织安全措施、指定数据保护官以及处理活动的记录。

### 工作场所生物识别监控

德国劳动法对工作场所生物识别数据采集施加重大限制。BDSG第26条（员工数据保护）允许仅在雇佣关系所必需的范围内处理员工个人数据。企业委员会（Betriebsräte）根据《企业组织法》（Betriebsverfassungsgesetz）第87条第(1)款第6项对引入生物识别监控系统享有共同决定权。联邦劳动法院（Bundesarbeitsgericht, BAG）已判定基于指纹的考勤系统需经企业委员会同意且必须合乎比例原则。

### 数据保护机构执法

德国各州数据保护机构已采取重大执法行动：

**Clearview AI：** 包括汉堡和巴登-符腾堡在内的多个德国数据保护机构命令Clearview AI删除德国居民的生物识别档案，认定该公司抓取公开照片并建立面部识别数据库的行为违反了GDPR第6条和第9条。

**H&M工作场所监控（2020）：** 汉堡数据保护机构对H&M处以3530万欧元罚款，原因是其纽伦堡服务中心对员工进行大规模监控，包括涉及生物识别的监控行为。虽然该案并非纯粹的生物识别案件，但为工作场所监控的界限确立了重要先例。

### 金融服务中的生物识别认证

德国联邦金融监管局（BaFin）就金融领域的生物识别认证发布了指南，实施欧盟的Payment Services Directive (PSD2)强客户认证要求。德国银行在这些指南下越来越多地部署指纹和面部识别用于移动银行。

## ECHR与欧盟

### GDPR生物识别数据框架

**第4条第(14)款——定义：** "生物识别数据"是指通过对自然人的身体、生理或行为特征进行特定技术处理而产生的、允许或确认该自然人唯一识别的个人数据，如面部图像或指纹数据。

**第9条——特殊类别：** 除符合法定例外情形外，禁止处理用于识别的生物识别数据。CJEU在Case C-205/21 (Minister van Financiën, 2023)中明确，该禁令特指"以唯一识别"自然人为目的处理生物识别数据的情形，而非所有理论上可用于识别的数据处理。

### AI Act与生物识别系统

AI Act (Regulation (EU) 2024/1689)引入了额外限制：

**禁止行为（第5条）：** 在公共可进入空间中为执法目的进行的实时远程生物识别被禁止，仅有需要司法授权的狭窄例外。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Live_Facial_Recognition_van.jpg/1280px-Live_Facial_Recognition_van.jpg" alt="装有实时人脸识别摄像头的警车" loading="lazy" />
<figcaption>装有实时人脸识别摄像头的警车。欧盟《人工智能法》原则上禁止执法机关在公共场所进行实时远程生物识别。<span class="credit">Secretlondon, <a href="https://commons.wikimedia.org/wiki/File:Live_Facial_Recognition_van.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

**高风险分类：** 不在禁止范围内的生物识别系统被归类为高风险（附件III，第1类），须接受合规评估、风险管理、透明度和准确性要求。

### 执法指令 (2016/680)

Directive 2016/680规制主管机关为执法目的处理包括生物识别数据在内的个人数据。该指令要求生物识别数据的处理须有明确的法律依据、严格必要，并适用适当的保障措施。

### 欧洲人权法院

**S. and Marper v. United Kingdom (Applications Nos. 30562/04 and 30566/04, Grand Chamber Judgment of December 4, 2008)：** 关于生物识别数据保留的开创性ECHR判决。大审判庭一致认定，英国保留被逮捕但未被定罪者的指纹、细胞样本和DNA档案构成违反第8条。法院判定，无差别地、全面保留未定罪者的生物识别数据不符合比例原则，无论犯罪预防的合法目的如何。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/European_Court_of_Human_Rights%2C_courtroom%2C_2014_%28cropped%29.JPG/1280px-European_Court_of_Human_Rights%2C_courtroom%2C_2014_%28cropped%29.JPG" alt="欧洲人权法院审判庭" loading="lazy" />
<figcaption>斯特拉斯堡欧洲人权法院的主审判庭，本文引用的公约判例即在此作出。<span class="credit">Adrian Grycuk, <a href="https://commons.wikimedia.org/wiki/File:European_Court_of_Human_Rights,_courtroom,_2014_(cropped).JPG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en">CC BY-SA 3.0 pl</a></span></figcaption>
</figure>

**Gaughran v. United Kingdom (Application No. 45245/15, Judgment of February 13, 2020)：** 法院认定，警方无限期保留所有已定罪者的生物识别数据（照片、指纹、DNA）且无任何审查机制构成违反第8条。法院强调，即使已定罪者也保留对其生物识别数据的隐私权，保留必须合乎比例原则并定期接受审查。

**Breyer v. Germany (Application No. 50001/12, Judgment of January 30, 2020)：** 法院在安全调查背景下审查了生物识别和个人数据的保留问题，认定德国的法定框架提供了充分保障，但强调了有效独立监督的必要性。

## 比较分析

### 定义范围

各司法管辖区对生物识别数据的定义不同。BIPA使用狭窄的列举清单（视网膜/虹膜扫描、指纹、声纹、面部/手部几何特征）。GDPR采用功能性定义，基于技术处理是否允许唯一识别。PIPA的定义广泛涵盖生物识别信息。这些定义差异给跨国组织的合规带来了复杂性。

### 同意模式

所有司法管辖区均要求生物识别数据采集获得同意，但形式和时间有所不同。BIPA要求事先的书面知情同意——这是最严格的形式。GDPR和PIPA要求明示同意但并未特别要求书面形式。实际差异显著：BIPA的书面同意要求已成为许多执法行动的基础，这些行动针对的是通过自动化系统采集生物识别数据而未获得书面肯定性授权的组织。

### 执法和救济

BIPA的私人诉权创造了独特强有力的执法激励，产生了大规模集体诉讼。欧盟主要依赖数据保护机构的监管执法，私人索赔虽然可行但较少被提起。韩国依赖PIPC行政执法。BIPA超过50亿美元的和解和判决金额超过了所有欧洲数据保护机构生物识别相关执法金额的总和。

### 不可逆性问题

所有司法管辖区均承认生物识别数据的特殊敏感性——与密码或信用卡号不同，生物识别标识符一旦泄露便无法更改。这种不可逆性推动了所有框架下更严格保护标准的确立，并已在立法说明（BIPA第5(c)条）和司法推理（S. and Marper案，第84段）中被明确援引。

## 时间线

| 年份 | 司法管辖区 | 事件 |
|------|-----------|------|
| 2008 | 美国 | 伊利诺伊州颁布BIPA |
| 2008 | ECHR | S. and Marper v. UK：全面保留生物识别数据违反第8条 |
| 2009 | 美国 | 德克萨斯州CUBI颁布 |
| 2011 | 韩国 | PIPA颁布；生物识别数据被归类为敏感信息 |
| 2016 | 欧盟 | GDPR通过（2018年生效）；第9条生物识别数据保护 |
| 2016 | 欧盟 | Law Enforcement Directive 2016/680通过 |
| 2017 | 美国 | 华盛顿州生物识别隐私法颁布 |
| 2019 | 美国 | Rosenbach v. Six Flags：BIPA索赔无需实际损害 |
| 2020 | 德国 | 汉堡数据保护机构：对H&M工作场所监控处以3530万欧元罚款 |
| 2020 | ECHR | Gaughran v. UK：无限期保留已定罪者生物识别数据违反第8条 |
| 2021 | 美国 | Facebook BIPA案6.5亿美元和解 |
| 2023 | 韩国 | PIPA综合修订；增强生物识别数据保护 |
| 2023 | 美国 | Cothron v. White Castle：每次生物识别扫描构成单独的BIPA违规 |
| 2023 | 欧盟 | CJEU Case C-205/21：明确生物识别数据处理禁令的范围 |
| 2024 | 欧盟 | AI Act通过；生物识别系统被分类和限制 |
| 2024 | 美国 | 德克萨斯州总检察长对Meta提起14亿美元生物识别违规诉讼 |

## 参考文献

### 韩国
- 《个人信息保护法》（개인정보 보호법），第23条。网址：https://elaw.klri.re.kr/
- 《信用信息法》（신용정보법）。网址：https://elaw.klri.re.kr/
- PIPC，"生物识别数据处理指南"，2023年。

### 美国
- Biometric Information Privacy Act (BIPA), 740 ILCS 14. 网址：https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004
- Rosenbach v. Six Flags Entertainment Corp., 2019 IL 123186 (Ill. 2019).
- Cothron v. White Castle System, Inc., 2023 IL 128004 (Ill. 2023).
- Rogers v. BNSF Railway Co., No. 19-cv-3083 (N.D. Ill. 2023).

### 德国
- BDSG第22条。网址：https://www.gesetze-im-internet.de/bdsg_2018/__22.html
- 汉堡数据保护机构，"H&M罚款决定"，2020年10月。
- Betriebsverfassungsgesetz第87条第(1)款第6项。网址：https://www.gesetze-im-internet.de/betrvg/

### ECHR与欧盟
- GDPR第4条第(14)款和第9条。网址：https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Regulation (EU) 2024/1689 (AI Act). 网址：https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- S. and Marper v. United Kingdom, Applications Nos. 30562/04 and 30566/04, ECtHR Grand Chamber Judgment of December 4, 2008.
- Gaughran v. United Kingdom, Application No. 45245/15, ECtHR Judgment of February 13, 2020.