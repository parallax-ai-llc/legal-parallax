---
id: "digital-evidence-law-comparison"
name: "数字证据：跨司法管辖区法律分析"
date: "2026-03-11"
nationality: "比较法"
occupation: ["刑事诉讼", "数字取证", "隐私法"]
image: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Google_Nexus_S_smartphone.jpg"
imageCredit: "Beth Kanter, <a href=\"https://commons.wikimedia.org/wiki/File:Google_Nexus_S_smartphone.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by/2.0\">CC BY 2.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Digital_evidence"
lastUpdated: "2026-03-11"
---

## 概述

数字证据——在法律程序中具有证明价值的电子存储信息（ESI），涵盖来自计算机、智能手机、云存储、社交媒体平台、物联网设备和数字通信网络的数据——已成为现代刑事诉讼中最重要的证据类别，在普遍数字监控时代引发了关于认证、保全、证据保管链、跨境访问以及隐私和基本权利保护等方面的新挑战。韩国通过2016年《刑事诉讼法》（형사소송법）修正案全面规范了数字证据，特别是修订后的第313条确立了电子记录的可采性要求，第106条第3款确立了数字搜索的最小侵害原则（최소침해의 원칙），并辅以大法院2011Do10508号判决（2013年），该判决确立了严格的数字证据认证和完整性要求——该判决影响深远，在韩国法学界被普遍称为"数字证据里程碑判决"（디지털 증거 판결）。美国通过第四修正案对不合理搜查和扣押的保护来规范数字证据，适用于数字技术的里程碑式最高法院判决包括Riley v. California, 573 U.S. 373 (2014)（逮捕附带搜查手机需要搜查令）和Carpenter v. United States, 585 U.S. 296 (2018)（获取基站位置信息需要搜查令），以及Stored Communications Act (18 U.S.C. Sections 2701-2712)、2018年CLOUD Act（允许跨境访问美国提供商持有的数据）和Federal Rules of Evidence第901(b)(9)条及第902(13)-(14)条关于认证的规定。德国通过Strafprozessordnung (StPO)规范数字证据，包括第94-98条（扣押）、第100a条（电信监控）、第100b条（在线搜索——由2017年改革引入）和第110条第3款（审查扣押的数据载体），联邦宪法法院关于信息技术系统机密性和完整性权利的里程碑判决（BVerfGE 120, 274 (2008)）确立了一项深刻限制国家访问数字证据的新基本权利。欧洲框架包括Budapest Convention on Cybercrime (2001)、EU Directive 2014/41/EU（欧洲调查令）、拟议中的欧盟电子证据条例（协商中），以及欧洲人权法院根据第8条在数字隐私方面不断发展的判例法，特别是Bărbulescu v. Romania (2017)和Big Brother Watch v. United Kingdom (2021)等案件。

## 比较表

| 要素 | 韩国 | 美国 | 德国 | ECHR / 欧盟 |
|------|------|------|------|-------------|
| **主要法律依据** | 《刑事诉讼法》第106、313条（2016年修正） | 第四修正案；SCA (18 U.S.C. Sections 2701-2712)；CLOUD Act | StPO第94-100b、110(3)条；BVerfGE 120, 274 | Budapest Convention；EIO指令；ECHR第8条 |
| **手机搜查令** | 是，必须取得 | 是（Riley v. California, 2014） | 是，依StPO需取得 | 依ECHR第8条需取得 |
| **云数据搜查令** | 是，需法院命令 | 内容需搜查令（SCA）；跨境适用CLOUD Act | 是，依StPO第100a/100b条需法院命令 | 欧盟境内跨境适用EIO |
| **认证标准** | 完整性验证+哈希值比对（2013年判决） | FRE第901(b)(9)条；经认证记录的自我认证 | 自由心证（freie Beweiswürdigung） | 各国标准；Budapest Convention第14条 |
| **最小侵害原则** | 是，《刑事诉讼法》第106条第3款——搜索限于相关数据 | 特定性要求（第四修正案）；判例法发展中 | 是，比例原则；要求定向搜索 | ECHR第8条下的比例原则 |
| **跨境访问** | MLAT条约；韩美CLOUD Act协议（2022年） | CLOUD Act (2018)；MLATs | Budapest Convention；拟议中的欧盟电子证据条例 | EIO Directive 2014/41/EU；Budapest Convention议定书 |
| **加密/强制解密** | 无强制解密一般法律 | 巡回法院意见分歧；第五修正案相关问题 | 无强制解密；不自证己罪原则 | 未具体规定；ECHR第6条相关 |
| **批量数据留存** | 《电信事业法》（3个月至1年） | 无一般留存要求（Carpenter后受审查） | 被宣布违宪（BVerfG 2010）；欧盟改革后有限留存 | CJEU：一般留存违反欧盟法律（Tele2 Sverige） |

## 韩国

### 法律框架

韩国已发展出亚洲最为详尽的数字证据框架之一，这得益于韩国社会高度的数字技术普及率以及一系列处理认证、完整性和可采性问题的大法院判决。

### 刑事诉讼法规定

**第106条第3款——最小侵害原则（최소침해의 원칙）：** 该条款由2011年修正案引入并于2016年扩展，要求在搜查和扣押电子信息存储介质时，调查人员必须仅搜查和扣押与案件相关的信息，而非扣押整个设备。如果在现场无法将扣押限于相关数据，调查人员可以扣押整个存储介质，但必须在复制相关数据后及时归还。

**第313条——电子记录：** 2016年修正案确立了电子记录的具体可采性要求，要求控方通过哈希值验证、证据保管链文件和关于提取过程的证言等技术手段证明数据的真实性和完整性。

### 大法院2011Do10508号判决（2013年）——数字证据里程碑

这一里程碑判决确立了韩国刑事诉讼中数字证据的基础原则：

**完整性要求（무결성）：** 控方必须证明数字证据从扣押到法庭出示期间未被篡改或修改。原始数据与鉴定副本之间的哈希值比对（通常为SHA-256）是标准方法。

**真实性要求（진정성）：** 控方必须证明数字证据准确地反映了原始数据，且确系由被归属的人员或系统创建或存储。

**证据保管链（연계보관성）：** 控方必须记录从初次扣押、通过鉴定分析到法庭出示的完整证据保管链，包括每一位经手证据的人员身份及所采取的具体操作。

**关联性与比例原则：** 搜查必须限于与调查相关的数据，与最小侵害原则保持一致。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Supreme_Court_of_Korea_%282020%29.jpg/1280px-Supreme_Court_of_Korea_%282020%29.jpg" alt="位于首尔瑞草区的韩国大法院" loading="lazy" />
<figcaption>位于首尔瑞草区的韩国大法院<span class="credit">Seoul Institute, <a href="https://commons.wikimedia.org/wiki/File:Supreme_Court_of_Korea_(2020).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

### 数字取证标准

大检察厅（대검찰청）下设国家数字取证中心（국가디지털포렌식센터），于2008年成立，提供标准化的鉴定检查服务，并制定了《数字取证指南》（디지털 포렌식 가이드라인），确立证据收集、保全和分析的程序。

### 数据留存

《电信事业法》（전기통신사업법）要求电信运营商在规定期限内留存通信数据：用户信息留存12个月，登录记录留存12个月，互联网访问记录留存3个月。宪法法院在2012HeonMa191号判决（2018年）中维持了这些留存要求，但要求对留存数据的访问须经司法授权。

## 美国

### 法律框架

美国主要通过第四修正案的宪法解释发展数字证据法律，辅以联邦法律和证据规则。

### 第四修正案与数字技术

**Riley v. California, 573 U.S. 373 (2014)：** 最高法院一致裁定，逮捕附带搜查的例外不适用于手机搜查。首席大法官Roberts写道，手机包含"生活的隐私"，搜查手机"就像在嫌疑人口袋里找到一把钥匙，然后主张这把钥匙允许执法人员打开并搜查房屋"。

**Carpenter v. United States, 585 U.S. 296 (2018)：** 法院以5比4裁定，获取历史基站位置信息（CSLI）构成需要搜查令的第四修正案搜查。该判决具有开创性意义，将第四修正案保护扩展至第三方持有的数字记录，限制了Smith v. Maryland (1979)确立的第三方原则。

**United States v. Jones, 565 U.S. 400 (2012)：** 法院裁定，在车辆上安装GPS追踪设备构成第四修正案下的"搜查"。Sotomayor大法官的协同意见预示着数字时代第四修正案理论的更广泛重新审视。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Exterior_of_Supreme_Court_Building_20240601.jpg/1280px-Exterior_of_Supreme_Court_Building_20240601.jpg" alt="在Riley诉加利福尼亚州案（2014年）中裁定搜查手机需要搜查令的美国联邦最高法院" loading="lazy" />
<figcaption>在Riley诉加利福尼亚州案（2014年）中裁定搜查手机需要搜查令的美国联邦最高法院<span class="credit">颐园居, <a href="https://commons.wikimedia.org/wiki/File:Exterior_of_Supreme_Court_Building_20240601.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

### Stored Communications Act (SCA)——18 U.S.C. Sections 2701-2712

SCA作为1986年Electronic Communications Privacy Act的第二编，规范政府对存储电子通信的访问：

| 数据类型 | 法律标准 |
|----------|----------|
| 存储通信内容（180天以上） | 搜查令或附通知的传票（有争议） |
| 存储通信内容（180天以内） | 需要搜查令 |
| 非内容记录（用户信息） | 传票或法院命令 |
| 交易记录 | 法院命令（第2703(d)条） |

### CLOUD Act (2018)

Clarifying Lawful Overseas Use of Data (CLOUD) Act (Pub. L. 115-141, Title V)解决了电子数据的跨境访问问题：
- 授权美国执法部门要求美国供应商提供数据，无论数据存储在何处
- 建立行政协议框架，允许外国政府直接向美国供应商请求数据
- 美国已与英国（2019年）和澳大利亚（2021年）签署CLOUD Act协议，与韩国等国的协议正在谈判中

### 联邦证据规则

**第901(b)(9)条：** 允许通过描述流程或系统并表明其产生准确结果的证据来认证电子证据。

**第902(13)-(14)条：** 于2017年制定，这些规则允许通过合格人员的证书对电子存储信息进行自我认证，证明数据系使用可靠流程从原始来源复制。

## 德国

### 法律框架

德国对数字证据的处理方式反映了联邦宪法法院隐私判例法的强大影响，该法院已确立了世界上最具保护性的数字权利标准之一。

### BVerfGE 120, 274 (2008)——信息技术系统机密性权利

在这一里程碑判决中，联邦宪法法院确认了一项新的基本权利：信息技术系统机密性和完整性保障权（Grundrecht auf Gewährleistung der Vertraulichkeit und Integrität informationstechnischer Systeme）。该权利源自《基本法》第2条第1款与第1条第1款之结合，保护个人免受：
- 对信息技术系统的秘密渗透（木马软件）
- 对数字活动的全面监控
- 对个人全部数字生活的访问

该权利仅可在存在对特别重要法律利益（生命、自由或国家基础）的具体危险的事实迹象时加以限制，且访问必须经法官授权。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Karlsruhe_-_Bundesverfassungsgericht%2C_Dienstsitz_Schlossbezirk_-_20200909090945.jpg/1280px-Karlsruhe_-_Bundesverfassungsgericht%2C_Dienstsitz_Schlossbezirk_-_20200909090945.jpg" alt="2008年确认信息技术系统机密性与完整性基本权利的德国联邦宪法法院" loading="lazy" />
<figcaption>2008年确认信息技术系统机密性与完整性基本权利的德国联邦宪法法院<span class="credit">DrHackbert, <a href="https://commons.wikimedia.org/wiki/File:Karlsruhe_-_Bundesverfassungsgericht,_Dienstsitz_Schlossbezirk_-_20200909090945.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

### StPO规定

**第94-98条——证据扣押：** 一般扣押条款适用于物理数据载体（计算机、手机、硬盘）。除紧急情况外，扣押须经司法授权。

**第100a条——电信监控：** 在具体事实证实存在所列严重犯罪嫌疑的情况下，允许根据司法命令拦截正在进行的电信通信。2017年改革将第100a条扩展至即时通讯应用和VoIP通信。

**第100b条——在线搜索（Quellen-TKÜ和Online-Durchsuchung）：** 该条款由2017年改革引入，授权秘密渗透信息技术系统以在通信源头拦截通信（Quellen-TKÜ）或搜索设备上存储的数据（Online-Durchsuchung）。授权需要司法命令、对第100b条第2款所列特别严重犯罪的嫌疑，以及调查在其他情况下将会受到重大阻碍或不可能进行的认定。

**第110条第3款——数据载体审查：** 授权审查扣押的数据载体并检视其中存储的数据，受比例原则和最小干预要求的约束。

### 数据留存

联邦宪法法院在BVerfGE 125, 260 (2010)中宣布德国的数据留存法违宪，认定对电信数据六个月的全面留存违反了《基本法》第2条第1款下的信息自决权。此后实施修改版留存方案的尝试受到CJEU在Digital Rights Ireland (2014)和Tele2 Sverige (2016)裁决的限制。

### 自由心证（Freie Beweiswürdigung）

与美国和韩国不同，德国没有规定数字证据具体认证标准的正式证据规则。根据自由心证原则（StPO第261条），法院基于自身的确信，参考专家证言和鉴定分析，评估数字证据的可靠性和证明价值。

## ECHR与欧盟

### Budapest Convention on Cybercrime (2001)

欧洲委员会网络犯罪公约（Budapest Convention）于2001年11月23日开放签署，为刑事诉讼中的数字证据提供了主要的国际框架：

**第14条——程序性条款的范围：** 确立缔约国必须采取立法措施，以便为刑事犯罪的调查收集电子证据。

**第16条——快速保全：** 要求各国使主管当局能够命令快速保全特定的计算机数据。

**第18条——出示令：** 授权发出命令，要求持有或控制特定计算机数据的人提交该数据。

**第二附加议定书（2022年）：** 于2022年5月12日通过，该议定书为跨境访问电子证据提供了增强的工具，包括与其他缔约方的服务提供商直接合作、加快披露用户信息以及联合调查。

### 欧盟框架

**European Investigation Order (EIO) Directive 2014/41/EU：** 建立了欧盟境内跨境证据收集的相互承认框架，包括数字证据。EIO使一个成员国的司法机关能够请求另一个成员国执行调查措施。

**拟议中的电子证据条例：** 欧洲委员会于2018年4月提出了关于刑事事项电子证据的欧洲出示令和保全令的条例。该条例将使司法机关能够直接命令其他成员国的服务提供商出示或保全电子证据，绕过司法协助程序。

### 欧洲人权法院判例法

**Bărbulescu v. Romania [GC], Application No. 61496/08, Judgment of September 5, 2017：** 大审判庭认定，雇主对员工电子通信的监控涉及第8条。尽管涉及的是雇佣关系，但该判决确立了关于电子通信隐私保护范围的重要原则。

**Big Brother Watch and Others v. United Kingdom [GC], Applications Nos. 58170/13, 62322/14, 24960/15, Judgment of May 25, 2021：** 大审判庭根据第8条评估了英国的大规模监控制度，认定该制度在保障措施方面存在不足，但接受大规模拦截本身并不与公约不相容。该判决确立了大规模拦截制度所需保障措施的详细框架。

**Centrum för Rättvisa v. Sweden [GC], Application No. 35252/08, Judgment of May 25, 2021：** Big Brother Watch案的伴随案件，认定瑞典的信号情报制度在监督和保障措施方面存在不足。

## 比较分析

### 搜查令要求

四个司法管辖区均要求对数字通信内容的访问须经司法授权，但范围和严格程度有所不同。美国通过Riley和Carpenter提供了最广泛的搜查令保护。德国的BVerfGE 120, 274通过信息技术系统机密性权利提供了概念上最为发达的保护。韩国的最小侵害原则侧重于搜查范围的比例性。

### 认证标准

韩国施加了最为详尽的认证要求，包括强制性的哈希值验证和全面的证据保管链记录。美国提供了正式的证据规则但赋予初审法院相当大的裁量权。德国适用自由心证原则，没有正式的认证规则但对专家分析有较高期望。

### 跨境访问

CLOUD Act代表了跨境数字证据访问最重要的发展，实现了跨境直接向供应商发出命令。欧盟拟议的电子证据条例将创建一个类似的欧洲框架。传统的MLAT程序仍是这些框架之外跨境请求的主要机制。

### 隐私保护

德国通过宪法层面的信息技术系统权利提供了最强的隐私保护，其次是ECHR的第8条框架。美国通过Riley和Carpenter显著扩展了数字隐私保护，但在某些情况下仍适用第三方原则。韩国通过最小侵害原则提供了强有力的法定保护，但缺乏类似的宪法层面数字隐私权。

## 时间线

| 年份 | 司法管辖区 | 事件 |
|------|-----------|------|
| 1986 | 美国 | Electronic Communications Privacy Act / Stored Communications Act颁布 |
| 2001 | 欧洲委员会 | Budapest Convention on Cybercrime开放签署 |
| 2008 | 德国 | BVerfGE 120, 274：确立信息技术系统机密性权利 |
| 2008 | 韩国 | 国家数字取证中心成立 |
| 2010 | 德国 | BVerfGE 125, 260：全面数据留存被宣布违宪 |
| 2012 | 美国 | United States v. Jones：GPS追踪构成第四修正案搜查 |
| 2013 | 韩国 | 大法院2011Do10508号判决确立数字证据标准 |
| 2014 | 美国 | Riley v. California：手机搜查需要搜查令 |
| 2014 | 欧盟 | EIO Directive 2014/41/EU通过；CJEU废除数据留存指令 |
| 2016 | 韩国 | 《刑事诉讼法》数字证据修正案（第106、313条） |
| 2016 | CJEU | Tele2 Sverige：一般数据留存违反欧盟法律 |
| 2017 | 德国 | StPO改革：第100b条在线搜索获得授权 |
| 2017 | ECHR | Bărbulescu v. Romania：第8条下的电子通信隐私 |
| 2018 | 美国 | Carpenter v. United States：基站位置信息需要搜查令 |
| 2018 | 美国 | CLOUD Act颁布，用于跨境数据访问 |
| 2021 | ECHR | Big Brother Watch v. UK：评估大规模监控框架 |
| 2022 | 欧洲委员会 | Budapest Convention第二附加议定书通过 |

## 参考文献

### 韩国
- Criminal Procedure Act (형사소송법), Articles 106, 313, as amended 2016. Available at: https://elaw.klri.re.kr
- Supreme Court Decision 2011Do10508 (2013).
- Supreme Prosecutors' Office, Digital Forensic Guidelines (디지털 포렌식 가이드라인).
- Constitutional Court Decision 2012HeonMa191 (2018).

### 美国
- Riley v. California, 573 U.S. 373 (2014). Available at: https://supreme.justia.com/cases/federal/us/573/373/
- Carpenter v. United States, 585 U.S. 296 (2018). Available at: https://supreme.justia.com/cases/federal/us/585/296/
- Stored Communications Act, 18 U.S.C. Sections 2701-2712. Available at: https://www.law.cornell.edu/uscode/text/18/part-I/chapter-121
- CLOUD Act, Pub. L. 115-141, Title V (2018).

### 德国
- BVerfGE 120, 274 (2008) (Online Searches Case).
- BVerfGE 125, 260 (2010) (Data Retention Case).
- StPO, Sections 94-100b, 110(3). Available at: https://www.gesetze-im-internet.de/stpo/

### ECHR与欧盟
- Budapest Convention on Cybercrime, ETS No. 185 (2001). Available at: https://rm.coe.int
- Big Brother Watch v. United Kingdom [GC], Applications Nos. 58170/13 et al., ECtHR Judgment of May 25, 2021.
- Directive 2014/41/EU (European Investigation Order). Available at: https://eur-lex.europa.eu
- Tele2 Sverige, CJEU Joined Cases C-203/15 and C-698/15 (2016).
