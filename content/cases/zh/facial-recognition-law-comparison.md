---
id: "facial-recognition-law-comparison"
name: "人脸识别技术：跨司法管辖区法律分析"
date: "2026-03-11"
nationality: "比较法"
occupation: ["科技法", "隐私法", "生物识别监管"]
image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Face_Recognition_Field_Test_at_S%C3%BCdkreuz_12.jpg/1280px-Face_Recognition_Field_Test_at_S%C3%BCdkreuz_12.jpg"
imageCredit: "C.Suthorn, <a href=\"https://commons.wikimedia.org/wiki/File:Face_Recognition_Field_Test_at_S%C3%BCdkreuz_12.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Facial_recognition_system"
lastUpdated: "2026-03-11"
---

## 概述

人脸识别技术（안면인식 기술）——通过自动处理数字图像以基于面部特征识别或验证个人身份——已成为技术监管中最具争议的领域之一，处于公共安全、隐私权和公民自由的交汇点。韩国主要通过《个人信息保护法》（개인정보 보호법, PIPA）监管人脸识别，该法将人脸识别数据归类为需要明确同意方可收集和处理的敏感个人信息（민감정보）；2023年PIPA的全面修订加强了对生物识别数据的保护，并将个人信息保护委员会（개인정보보호위원회, PIPC）确立为拥有强化执法权力的统一监管机构。美国缺乏全面的联邦人脸识别法律，而是依赖各州和地方法规的拼凑——伊利诺伊州的Biometric Information Privacy Act (BIPA, 740 ILCS 14)仍然是最具影响力的法律，提供私人诉权，催生了具有里程碑意义的诉讼，包括6.5亿美元的Facebook和解案（2021年）和2.28亿美元的BNSF Railway陪审团裁决（2023年）——同时包括旧金山、波士顿和波特兰在内的多个城市已颁布了对政府使用人脸识别的全面禁令。德国通过GDPR（第9条禁止未经明确同意或法律依据而为识别目的处理生物识别数据）进行监管，辅以《联邦数据保护法》（Bundesdatenschutzgesetz, BDSG），汉堡数据保护机构2020年对Clearview AI在德国运营的干预以及柏林专员2023年对实时生物识别监控的执法行动确立了重要先例。在欧盟层面，《人工智能法》（Regulation (EU) 2024/1689）于2024年6月通过，将在公共可访问空间中的实时远程生物识别列为禁止的人工智能实践，仅有狭窄的执法例外，同时GDPR提供了基础数据保护框架，欧洲人权法院已承认通过生物识别系统进行的大规模监控可能违反公约第8条。

## 比较表

| 要素 | 韩国 | 美国 | 德国 | ECHR / 欧盟 |
|------|------|------|------|-------------|
| **主要法律** | PIPA（개인정보 보호법，2023年修订） | 无联邦法律；BIPA（伊利诺伊州）；各州/地方禁令 | GDPR第9条；BDSG；AI Act (2024/1689) | AI Act (2024/1689)；GDPR第9条；ECHR第8条 |
| **面部数据分类** | 敏感个人信息（민감정보） | 生物识别标识符（依据州法律） | 特殊类别数据（GDPR第9条） | 用于识别的生物识别数据（GDPR第9条） |
| **同意要求** | 须明确同意方可收集 | BIPA：书面知情同意；各州不同 | 明确同意或法律依据（GDPR第9条第2款） | 明确同意或法律依据 |
| **实时公共监控** | 无专门禁令；受PIPA限制 | 部分城市禁止；无联邦禁令 | AI Act禁止，但有执法例外 | AI Act禁止，但有狭窄例外 |
| **私人诉权** | 有限；以行政执法为主 | 有（BIPA第20条） | 有限；GDPR第79-82条规定的数据主体权利 | GDPR第79条（司法救济权）；第82条（赔偿） |
| **执法部门使用** | 受PIPA约束；需要搜查令 | 第四修正案约束；各州法律不同 | GDPR + AI Act限制；联邦警察法约束 | AI Act允许针对严重犯罪的狭窄例外 |
| **最高罚款** | 营收的4%或20亿韩元 | BIPA：每次违规1,000-5,000美元（法定赔偿） | GDPR：最高2000万欧元或全球营收的4%；AI Act：最高3500万欧元或营收的7% | AI Act：最高3500万欧元或全球营收的7% |

## 韩国

### 法律框架

韩国对人脸识别技术的监管主要通过《个人信息保护法》（개인정보 보호법, PIPA）进行，该法将人脸识别数据归入生物识别信息（생체인식정보）和敏感个人信息（민감정보）的更广泛类别。

**《个人信息保护法》（PIPA）：** PIPA于2011年首次颁布并于2023年进行了全面修订，是规制个人信息收集、使用和处理的总体数据保护立法。根据第23条，敏感个人信息——包括用于识别的生物识别数据——仅在数据主体明确同意或法律特别授权的情况下方可处理。2023年修订加强了生物识别信息的定义，并扩大了个人信息保护委员会（PIPC, 개인정보보호위원회）的权力。

### PIPC人脸识别指南

PIPC发布了关于在公共和私人环境中使用人脸识别技术的行业指南。主要要求包括：

**目的限制：** 人脸识别数据仅可为特定的、已披露的目的收集，未经额外同意不得转用。

**数据最小化：** 仅可收集实现既定目的所需的最少面部数据。长期保留面部模板需要单独的正当理由和安全措施。

**公开通知：** 在公共可访问空间部署人脸识别系统时，须向进入监控区域的个人提供明确通知。

### 智慧城市和交通应用

韩国在多个试点项目中部署了人脸识别，包括仁川国际机场的生物识别登机系统和首尔地铁的试验性非接触支付系统。这些部署在PIPA要求下运营，并接受PIPC的定期审查。《智慧城市法》（스마트도시법）为技术赋能城市环境中的数据治理提供了补充框架。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/20150209CCTV%EC%84%A4%EC%B9%98%EC%95%88%EB%82%B484.jpg/1280px-20150209CCTV%EC%84%A4%EC%B9%98%EC%95%88%EB%82%B484.jpg" alt="韩国的CCTV安装告示牌；《个人信息保护法》要求安装摄像设备时设置告示" loading="lazy" />
<figcaption>韩国的CCTV安装告示牌；《个人信息保护法》要求安装摄像设备时设置告示<span class="credit">최광모, <a href="https://commons.wikimedia.org/wiki/File:20150209CCTV%EC%84%A4%EC%B9%98%EC%95%88%EB%82%B484.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

### 执法

2024年，PIPC发布了其首项与人脸识别相关的重大执法行动，对一家在未获得充分客户同意或通知的情况下在店内部署人脸识别的零售连锁企业处以12亿韩元罚款。委员会命令删除所有收集的面部模板并公布违规事项。

## 美国

### 法律框架

美国缺乏一部专门规制人脸识别技术的全面联邦法律。监管通过州生物识别隐私法律、地方政府禁令、宪法约束和联邦机构指南的组合进行。

**伊利诺伊州Biometric Information Privacy Act (BIPA, 740 ILCS 14, 2008)：** BIPA仍然是美国最具影响力的生物识别隐私法律。它要求私营实体在收集生物识别标识符（包括面部几何扫描）前获得书面知情同意，建立公开的保留和销毁政策，并不得出售生物识别数据或从中获利。关键的是，BIPA提供私人诉权（第20条），法定赔偿为每次过失违规1,000美元和每次故意或鲁莽违规5,000美元。

**里程碑式BIPA诉讼：**

| 案件 | 年份 | 结果 |
|------|------|------|
| Rosenbach v. Six Flags Entertainment | 2019（伊利诺伊州最高法院） | 提起BIPA诉讼无需实际损害；仅违规即可 |
| In re Facebook Biometric Information Privacy Litigation | 2021 | 因人脸识别标签功能达成6.5亿美元集体诉讼和解 |
| Rogers v. BNSF Railway Co. | 2023 | 因未经同意进行指纹扫描获2.28亿美元陪审团裁决 |
| Cothron v. White Castle System | 2023（伊利诺伊州最高法院） | 每次单独扫描构成独立违规，大幅增加潜在赔偿额 |

**其他州法律：** 得克萨斯州（Tex. Bus. & Com. Code Section 503.001）和华盛顿州（RCW 19.375）有生物识别隐私法律但缺乏私人诉权。科罗拉多州、弗吉尼亚州、康涅狄格州及其他拥有综合隐私法的州将生物识别数据纳入其适用范围。加利福尼亚州的CCPA/CPRA将生物识别信息归类为敏感个人信息。

### 市级和州级禁令

多个管辖区已颁布了人脸识别的全面禁令或暂停令：

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/San_Francisco_City_Hall%2C_nighttime%2C_September_2016.jpg/1280px-San_Francisco_City_Hall%2C_nighttime%2C_September_2016.jpg" alt="旧金山市政厅；2019年旧金山成为美国最早禁止政府使用人脸识别的城市之一" loading="lazy" />
<figcaption>旧金山市政厅；2019年旧金山成为美国最早禁止政府使用人脸识别的城市之一<span class="credit">Dllu, <a href="https://commons.wikimedia.org/wiki/File:San_Francisco_City_Hall,_nighttime,_September_2016.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

- **旧金山**（2019年）：首个禁止政府使用人脸识别的主要城市（《停止秘密监控条例》）。
- **波士顿**（2020年）：禁止市政府使用人脸识别。
- **波特兰，俄勒冈州**（2020年）：禁止政府和私营部门在公共场所使用。
- **金县，华盛顿州**（2021年）：未经县议会批准禁止县政府使用。
- **马萨诸塞州**（2021年）：对政府使用实施全州暂停令，仅限联邦执法部门使用除外。

### 联邦层面的发展

虽然尚未颁布全面的联邦立法，但已提出多项议案，包括《人脸识别和生物识别技术暂停令法案》（在多届国会中重新提出）和《美国数据隐私和保护法案》（ADPPA）。联邦贸易委员会（FTC）已利用其第5条权力打击欺骗性生物识别做法，于2023年命令Rite Aid停止使用人脸识别监控，原因是该系统对女性和有色人种产生了不成比例的误判匹配。

## 德国

### 法律框架

德国对人脸识别技术的监管在欧盟数据保护和人工智能治理框架内运作，并拥有重要的国内执法经验。

**GDPR第9条：** GDPR第9条第1款禁止为唯一识别自然人之目的处理生物识别数据，但第9条第2款列举的例外情况除外，包括明确同意、基于欧盟或成员国法律的重大公共利益以及其他特定理由。德国通过《联邦数据保护法》（BDSG）的规定行使GDPR的开放条款（第9条第4款），对生物识别数据处理施加了额外条件。

**《联邦数据保护法》（BDSG）：** BDSG第22条补充了GDPR第9条，规定为重大公共利益目的处理特殊类别数据（包括生物识别数据）须采取适当且具体的措施来保障数据主体的利益。

### Clearview AI执法

汉堡数据保护和信息自由专员（Hamburgische Beauftragte für Datenschutz und Informationsfreiheit）于2020年对Clearview AI发出了欧洲首批执法行动之一，命令该公司从其数据库中删除汉堡居民的生物识别档案。专员认定Clearview AI抓取公开照片并创建人脸识别档案违反了GDPR第6条和第9条，因为不存在合法的处理依据且未获得有效同意。

### 实时监控争议

2017-2018年德国联邦警察（Bundespolizei）在柏林南十字车站进行的人脸识别试点项目引起了重大公众关注和法律争论。该试点对志愿者进行实时识别比对数据库，报告检测率约为80%，但公民自由组织认为误报率高到不可接受。柏林数据保护专员（Berliner Beauftragte für Datenschutz und Informationsfreiheit）对该试点的法律依据及其潜在扩展提出了质疑。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Ueberwachungskamera.G01.Bahnhof.Berlin.Suedkreuz.jpg/1280px-Ueberwachungskamera.G01.Bahnhof.Berlin.Suedkreuz.jpg" alt="联邦警察人脸识别试点(2017—2018年)所在的柏林南十字车站监控摄像头" loading="lazy" />
<figcaption>联邦警察人脸识别试点(2017—2018年)所在的柏林南十字车站监控摄像头<span class="credit">Membeth, <a href="https://commons.wikimedia.org/wiki/File:Ueberwachungskamera.G01.Bahnhof.Berlin.Suedkreuz.jpg">Wikimedia Commons</a>, <a href="http://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></span></figcaption>
</figure>

### AI Act实施

2024年欧盟AI Act通过后，德国正在实施该法规中关于禁止在公共可访问空间中进行实时远程生物识别的规定，其中狭窄的执法例外要求就特定列明的犯罪事先获得司法授权。

## ECHR与欧盟

### 欧盟人工智能法（Regulation (EU) 2024/1689）

AI Act于2024年6月13日通过，建立了全球最全面的人脸识别技术法律框架：

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg/1280px-European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg" alt="斯特拉斯堡欧洲议会全体会议厅" loading="lazy" />
<figcaption>斯特拉斯堡欧洲议会全体会议厅<span class="credit">Diliff, <a href="https://commons.wikimedia.org/wiki/File:European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></span></figcaption>
</figure>

**禁止行为（第5条）：** AI Act禁止在公共可访问空间中为执法目的使用实时远程生物识别系统，但有三项狭窄例外：针对绑架、贩运或性剥削特定被害人的定向搜索；预防对生命的具体、重大且即将发生的威胁或可合理预见的恐怖袭击；以及识别涉嫌实施法规中列明的特定严重刑事犯罪的人员。每项例外均需事先获得司法授权（紧急情况下须在24小时内获得授权）。

**高风险分类（第6条，附件III）：** 未被禁止条款涵盖的生物识别系统被归类为高风险人工智能系统，须符合强制性要求，包括风险管理系统、数据治理、技术文档、透明度、人工监督以及准确性和稳健性标准。

**处罚：** 违反禁止行为条款的，最高可处3500万欧元或全球年营收7%的罚款（以较高者为准）——这是AI Act中最严厉的处罚等级。

### GDPR框架

GDPR第9条提供了在缺乏有效法律依据情况下禁止为识别目的处理生物识别数据的基础性规定。欧洲数据保护委员会（EDPB）发布了《关于在执法领域使用人脸识别技术的05/2022号指南》，确立了：

- 人脸识别构成GDPR第9条下的生物识别数据处理。
- 在公共可访问空间中的实时人脸识别对基本权利构成特别严重的风险。
- 必须严格适用必要性和比例性原则。

### 欧洲人权法院

**Gaughran v. United Kingdom (Application No. 45245/15, Judgment of February 13, 2020)：** 法院认定，警方无限期保留因任何可记录犯罪（无论严重程度）被定罪者的照片、指纹和DNA档案违反了第8条。法院强调生物识别数据的保留必须符合比例性原则，并须有包括审查和删除可能性在内的有意义的保障措施。

**Glukhin v. Russia (Application No. 11519/20, Judgment of July 4, 2023)：** 在一起涉及人脸识别监控的重要案件中，法院认定俄罗斯使用人脸识别技术识别并随后逮捕政治抗议者违反了公约第8条和第10条。法院裁定，人脸识别技术使用缺乏充分的法律保障，加之对表达自由的寒蝉效应，使该监控行为不符合比例性要求。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg/1280px-Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg" alt="位于斯特拉斯堡的欧洲人权法院大楼" loading="lazy" />
<figcaption>位于斯特拉斯堡的欧洲人权法院大楼<span class="credit">Gzen92, <a href="https://commons.wikimedia.org/wiki/File:Cour_europ%C3%A9enne_des_droits_de_l%27homme_(Strasbourg)_(2).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

### 欧洲委员会倡议

欧洲委员会于2021年1月通过了《人脸识别指南》，这是首项专门针对人脸识别治理的国际文件。该指南呼吁严格的必要性和比例性要求、对造成大规模监控风险的人脸识别用途实施暂停令，以及加强在执法和国家安全领域使用的保障措施。

## 比较分析

### 监管模式

四个管辖区采用了截然不同的监管模式。韩国将人脸识别纳入其一般数据保护框架（PIPA），视之为敏感个人信息的一个子类别。美国将监管碎片化为州生物识别隐私法律、地方禁令和宪法原则，缺乏联邦法律框架。德国适用欧盟的分层方法——GDPR数据保护义务辅以AI Act的特定使用禁令。欧盟框架代表了最全面的方法，结合了数据保护（GDPR）、人工智能治理（AI Act）和人权（ECHR）三个维度。

### 执法部门使用

各管辖区对执法部门使用人脸识别的许可程度差异巨大。欧盟AI Act建立了需要司法授权的狭窄例外的一般禁令。美国多个城市已颁布对政府使用的全面禁令。韩国允许执法部门在PIPA要求和搜查令程序下使用。ECHR在Glukhin案中的判决表明，无论国内法律依据如何，对抗议者的人脸识别监控可能违反公约权利。

### 私营部门问责

伊利诺伊州的BIPA因提供具有按次违规法定赔偿的私人诉权而在全球独树一帜，为合规创造了强有力的经济激励。欧盟主要依赖数据保护机构的监管执法和AI Act的行政处罚。韩国主要依赖PIPC的行政执法，尽管PIPA下理论上可提起私人损害赔偿诉讼。

### 趋同趋势

尽管起点不同，各管辖区正朝着对实时公共人脸识别实施更严格监管的方向趋同。欧盟的全面禁令、美国市级禁令、韩国日益收紧的监管态度以及ECHR不断扩展的积极义务判例法都指向一个全球共识——在公共空间不受限制地部署人脸识别与基本权利不相容。

## 时间线

| 年份 | 管辖区 | 事件 |
|------|--------|------|
| 2008 | 美国 | 伊利诺伊州颁布Biometric Information Privacy Act (BIPA) |
| 2011 | 韩国 | PIPA颁布，将生物识别数据归类为敏感信息 |
| 2016 | 欧盟 | GDPR通过（2018年适用）；第9条限制生物识别数据处理 |
| 2017 | 德国 | 柏林南十字车站人脸识别试点项目启动 |
| 2019 | 美国 | 旧金山禁止政府使用人脸识别 |
| 2019 | 美国 | Rosenbach v. Six Flags：伊利诺伊州最高法院裁定BIPA诉讼无需实际损害 |
| 2020 | 德国 | 汉堡数据保护机构命令Clearview AI删除生物识别档案 |
| 2020 | ECHR | Gaughran v. UK：无限期生物识别数据保留违反第8条 |
| 2020 | 美国 | 波士顿和波特兰颁布人脸识别禁令 |
| 2021 | 美国 | 6.5亿美元Facebook BIPA和解获批 |
| 2021 | 欧洲委员会 | 通过《人脸识别指南》 |
| 2022 | 欧盟 | EDPB发布关于执法领域人脸识别的05/2022号指南 |
| 2023 | 韩国 | PIPA全面修订；加强生物识别数据保护 |
| 2023 | ECHR | Glukhin v. Russia：对抗议者的人脸识别监控违反第8条和第10条 |
| 2023 | 美国 | 2.28亿美元BNSF Railway BIPA陪审团裁决；Cothron v. White Castle扩展按次扫描责任 |
| 2024 | 欧盟 | AI Act通过；禁止实时公共生物识别，但有狭窄例外 |

## 参考文献

### 韩国
- 《个人信息保护法》（개인정보 보호법），法律第19234号（2023年修订）。参见：https://elaw.klri.re.kr/
- 个人信息保护委员会（PIPC, 개인정보보호위원회），《人脸识别技术指南》。
- "South Korea's Data Protection Reforms," Asia Privacy Bridge Forum, 2023.

### 美国
- Biometric Information Privacy Act (BIPA), 740 ILCS 14. 参见：https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004
- Rosenbach v. Six Flags Entertainment Corp., 2019 IL 123186 (Ill. 2019).
- In re Facebook Biometric Information Privacy Litigation, No. 3:15-cv-03747 (N.D. Cal.).
- Cothron v. White Castle System, Inc., 2023 IL 128004 (Ill. 2023).
- FTC, "Rite Aid Banned from Using AI Facial Recognition," December 19, 2023.

### 德国
- Bundesdatenschutzgesetz (BDSG)，第22条。参见：https://www.gesetze-im-internet.de/bdsg_2018/__22.html
- 汉堡数据保护专员，"Clearview AI Ordered to Delete Data," 2020.
- "Berlin Südkreuz Facial Recognition Pilot Report," Bundespolizei, 2018.

### ECHR与欧盟
- Regulation (EU) 2024/1689 (AI Act). 参见：https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- GDPR，第9条。参见：https://eur-lex.europa.eu/eli/reg/2016/679/oj
- EDPB Guidelines 05/2022关于在执法领域使用人脸识别技术。
- Gaughran v. United Kingdom, Application No. 45245/15, ECtHR Judgment of February 13, 2020.
- Glukhin v. Russia, Application No. 11519/20, ECtHR Judgment of July 4, 2023.
- 欧洲委员会，"Guidelines on Facial Recognition," January 2021.
