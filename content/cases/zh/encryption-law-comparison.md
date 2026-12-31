---
id: "encryption-law-comparison"
name: "加密与后门：跨司法管辖区法律分析"
date: "2026-03-11"
nationality: "比较研究"
occupation: ["技术法", "国家安全法", "隐私法"]
image: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Enigma_%28crittografia%29_-_Museo_scienza_e_tecnologia_Milano.jpg"
imageCredit: "Alessandro Nassiri, <a href=\"https://commons.wikimedia.org/wiki/File:Enigma_(crittografia)_-_Museo_scienza_e_tecnologia_Milano.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\">CC BY-SA 4.0</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Encryption"
lastUpdated: "2026-03-11"
---

## 摘要

加密与后门（암호화/백도어）——规范使用密码系统保护通信和数据的法律与政策框架，以及政府要求获得加密信息的特殊访问权——代表了技术法中安全、隐私与执法能力之间最持久的张力之一。韩国通过《云计算发展与用户保护法》（클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률）和《个人信息保护法》（PIPA，개인정보 보호법）规范加密，后者要求对敏感个人信息和个人识别号码进行加密，而国家情报院（국가정보원，NIS）通过韩国密码模块验证计划（KCMVP）监督密码标准，《通信秘密保护法》（통신비밀보호법）则建立了经法院授权合法拦截通信的框架。美国自1990年代以来经历了反复出现的"密码战争"，《执法通信协助法》（CALEA，47 U.S.C. Sections 1001-1010，1994年）要求电信运营商设计能够进行合法电子监控的系统，《全面授权令法》（28 U.S.C. Section 1651）在具有里程碑意义的Apple v. FBI争议（2016年）中被援引，涉及强制解密圣贝纳迪诺枪手的iPhone，而《EARN IT法案》（在多届国会中重新提出）威胁要取消部署端到端加密但不设扫描机制的平台的Section 230保护；第四修正案为政府访问加密数据提供了宪法约束。德国的法律框架包括《电信法》（Telekommunikationsgesetz，TKG），要求电信提供商维持合法拦截能力但不强制设置加密后门，《联邦刑事调查局法》（Bundeskriminalamtgesetz，BKAG）授权通过政府部署的监控软件进行源端电信监控（Quellen-TKÜ），以及《BSI法》将联邦信息安全局（BSI）确立为加密标准的主管机构。在欧盟层面，欧洲人权法院在Podchasov v. Russia（2024年）案中认定加密保护《公约》第8条规定的隐私权，拟议的《儿童性虐待法规》（CSAR）引发了关于对加密通信进行客户端扫描的激烈辩论，而《欧盟网络安全法》将强加密作为安全基准加以推广。

## 比较表

| 要素 | 韩国 | 美国 | 德国 | 欧洲人权法院/欧盟 |
|------|------|------|------|-------------------|
| **加密义务** | 个人数据须加密（PIPA）；KCMVP标准 | 无通用义务；行业特定（HIPAA、GLBA） | GDPR第32条（适当安全措施）；BSI标准 | GDPR第32条；NIS2指令加密要求 |
| **合法拦截义务** | 《通信秘密保护法》；须法院授权 | CALEA；要求运营商具备拦截能力 | TKG第170条；要求具备拦截能力 | 《欧盟电子证据条例》（2023/1543） |
| **后门义务** | 无明确义务 | 无义务；存在争议（CALEA、EARN IT） | 无义务；政府政策反对 | 无义务；欧洲人权法院反对普遍削弱加密 |
| **强制解密** | 刑事程序中的法院命令 | 《全面授权令法》；第五修正案限制 | StPO相关条款；源端TKÜ作为替代方案 | 各国法律不同；欧洲人权法院比例原则适用 |
| **密钥托管/分割密钥** | 不要求 | 曾提议但被否决（Clipper Chip，1993年） | 不要求 | 不要求 |
| **出口管制** | 瓦森纳安排实施 | EAR（两用物项）；瓦森纳安排 | 《欧盟两用物项条例》（2021/821）；瓦森纳安排 | 《欧盟两用物项条例》（2021/821） |
| **密码标准主管机构** | NIS（KCMVP）；KISA | NIST；NSA（机密标准） | BSI（联邦信息安全局） | ENISA（欧盟网络安全局） |

## 韩国

### 法律框架

韩国的加密方法在强制性数据保护加密要求与国家安全和执法合法访问条款之间取得平衡。

**《个人信息保护法》（PIPA）：** PIPA要求对传输中和静态存储的个人信息进行加密。第24-2条要求对居民登记号码（주민등록번호）进行加密，个人信息保护委员会的技术和管理保障措施指南规定了最低加密标准（静态数据为AES-128或更高；传输数据为TLS 1.2或更高）。不遵守规定将被处以行政罚款。

**韩国密码模块验证计划（KCMVP）：** 由国家情报院（NIS，국가정보원）管理，KCMVP为政府信息系统中使用的密码模块建立了验证要求。该计划类似于美国的CMVP/FIPS 140框架，要求使用韩国开发的密码算法（SEED、ARIA、LEA、HIGHT）以及国际认可的算法（AES、RSA）。

### 合法拦截

**《通信秘密保护法》（통신비밀보호법）：** 该法建立了合法拦截通信的法律框架。主要条款包括：

- **法院授权：** 对通信的实时拦截需要首尔高等法院或指定地区法院的授权，申请中须指明目标、目的、范围和期限。
- **期限限制：** 拦截授权限于2个月，在证明持续必要性后可续期2个月。
- **事后通知：** 通信拦截的目标在调查结束后通常必须被通知，但在国家安全案件中可推迟通知。
- **电信提供商义务：** 服务提供商必须配合合法拦截命令，包括提供拦截所需的技术设施。

### 加密政策立场

韩国未制定强制要求加密后门或密钥托管系统的立法。政府的政策立场倾向于在数据保护方面使用强加密，同时通过针对服务提供商的法律程序维持合法访问，必要时通过针对终端的取证能力而非削弱密码协议来实现。

## 美国

### 法律框架

美国经历了从1990年代的"密码战争"到当前围绕端到端加密的争议中最持久和最公开的加密政策辩论。

**《执法通信协助法》（CALEA，47 U.S.C. Sections 1001-1010，1994年）：** CALEA要求电信运营商设计其设备、设施和服务，以确保可以进行授权的电子监控。运营商必须能够隔离和拦截通信及呼叫识别信息。然而，CALEA明确规定（Section 1002(b)(3)），除非运营商提供了加密并拥有解密所需信息，否则运营商不承担解密加密通信的责任。

**Apple v. FBI（2016年）：** 最著名的加密争议发生在FBI根据《全面授权令法》（28 U.S.C. Section 1651）寻求法院命令，强制Apple创建可绕过圣贝纳迪诺枪手Syed Rizwan Farook的iPhone安全功能的软件时。Apple拒绝，辩称创建后门工具将危及所有iPhone用户的安全。该案在FBI通过第三方工具获得访问权后成为悬案，但潜在的法律和政策问题仍未解决。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/FBI_Headquarters_-_J._Edgar_Hoover_Building_%2853840035941%29.jpg/1280px-FBI_Headquarters_-_J._Edgar_Hoover_Building_%2853840035941%29.jpg" alt="位于华盛顿特区的FBI总部埃德加·胡佛大楼。" loading="lazy" />
<figcaption>位于华盛顿特区的FBI总部埃德加·胡佛大楼。<span class="credit">ajay_suresh, <a href="https://commons.wikimedia.org/wiki/File:FBI_Headquarters_-_J._Edgar_Hoover_Building_(53840035941).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

### 宪法框架

**第四修正案：** 第四修正案对不合理搜查和扣押的保护限制了政府访问加密数据的权力。在Riley v. California（573 U.S. 373，2014年）案中，最高法院一致裁定警察通常需要搜查令才能搜查手机的数字内容。在Carpenter v. United States（585 U.S. 296，2018年）案中，法院裁定访问历史基站位置信息构成需要搜查令的搜查。

**第五修正案：** 第五修正案的反自证其罪特权为强制解密设定了不确定的限制。法院在是否强制嫌疑人提供密码或生物识别解锁构成受第五修正案保护的"证词"问题上存在分歧。在In re Grand Jury Subpoena Duces Tecum（670 F.3d 1335，11th Cir. 2012）案中，法院裁定强制解密可构成受第五修正案保护的证词性通信。

### EARN IT法案

《消除对交互式技术的滥用和猖獗忽视法案》（EARN IT法案）在多届国会中被提出，将平台的Section 230豁免权与遵守由委员会制定的最佳实践挂钩，这些实践可能包括与端到端加密不兼容的内容扫描要求。批评者认为该法案将实际上强制要求加密后门；支持者认为它针对的是平台未能检测儿童性虐待材料的问题。截至2026年，该法案尚未通过。

### 出口管制

《出口管理条例》（EAR，15 C.F.R. Parts 730-774）规范加密技术的出口。在1990年代末"密码战争"自由化之后，大多数商业加密软件有资格根据许可例外ENC进行出口。工业和安全局（BIS）管理这些管制，执行两用技术出口管制的瓦森纳安排。

## 德国

### 法律框架

德国采取了原则上支持强加密同时发展替代合法访问机制的立场。

**联邦政府加密政策：** 德国的数字议程和网络安全战略文件一贯肯定强加密对公民、企业和政府的重要性。联邦内政部曾表示德国应成为"世界领先的加密基地"（Verschlüsselungsstandort Nr. 1）。这一政策立场反对强制后门，同时支持通过其他方式进行合法访问。

**《电信法》（Telekommunikationsgesetz，TKG）：** TKG第170条要求电信服务提供商维持合法拦截电信（Telekommunikationsüberwachung，TKÜ）的技术能力。然而，这一义务适用于提供商自身的网络，不要求提供商破解或削弱用户或第三方应用程序部署的端到端加密。

### 源端电信监控（Quellen-TKÜ）

**《联邦刑事调查局法》（Bundeskriminalamtgesetz，BKAG）和《刑事诉讼法》（Strafprozessordnung，StPO）：** 德国法律授权进行源端电信监控（Quellen-Telekommunikationsüberwachung，Quellen-TKÜ）——在目标设备上部署政府监控软件（通常称为"Staatstrojaner"或国家木马）以在加密前或解密后拦截通信。这种方法在承认端到端加密强度的同时访问终端信息。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Bundesverfassungsgericht_Karlsruhe.jpg/1280px-Bundesverfassungsgericht_Karlsruhe.jpg" alt="位于卡尔斯鲁厄的德国联邦宪法法院。" loading="lazy" />
<figcaption>位于卡尔斯鲁厄的德国联邦宪法法院。<span class="credit">Asmodea Oaktree, <a href="https://commons.wikimedia.org/wiki/File:Bundesverfassungsgericht_Karlsruhe.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

**StPO第100a(1)(3)条：** 当具体事实确立了对法定列举的特别严重刑事犯罪的嫌疑，且对该犯罪的侦查在其他情况下将明显更加困难或无效时，授权进行Quellen-TKÜ。

**联邦宪法法院关于在线搜查的判决：** 联邦宪法法院（Bundesverfassungsgericht）在两项具有里程碑意义的判决中涉及国家黑客行为：
- **计算机基本权（BVerfGE 120, 274，2008年2月27日）：** 法院从《基本法》第2(1)条和第1(1)条中推导出一项新的基本权利——信息技术系统的保密性和完整性基本权（Grundrecht auf Gewährleistung der Vertraulichkeit und Integrität informationstechnischer Systeme），为国家访问计算机系统建立了严格的比例原则要求。
- **联邦宪法法院2021年7月20日判决（联邦警察法）：** 法院以不成比例为由撤销了《联邦警察法》中授权Quellen-TKÜ和在线搜查的条款，要求更具体的威胁阈值和更强的司法监督。

### BSI与加密标准

联邦信息安全局（Bundesamt für Sicherheit in der Informationstechnik，BSI）制定加密的技术指南和建议。BSI TR-02102规定了政府和关键基础设施使用的推荐密码算法和密钥长度。BSI一贯推荐不设后门的强加密作为基本的网络安全措施。

## 欧洲人权法院与欧盟

### 欧洲人权法院

**Podchasov v. Russia（申请号33696/19，2024年2月13日判决）：** 在这一具有里程碑意义的判决中，法院认定俄罗斯要求消息服务为情报机构解密消息的立法违反了《公约》第8条。法院裁定，为了对特定目标进行监控而要求削弱所有用户的加密在"民主社会中不是必要的"。主要裁定：

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg/1280px-Cour_europ%C3%A9enne_des_droits_de_l%27homme_%28Strasbourg%29_%282%29.jpg" alt="欧洲人权法院所在地——斯特拉斯堡人权大楼。" loading="lazy" />
<figcaption>欧洲人权法院所在地——斯特拉斯堡人权大楼。<span class="credit">Gzen92, <a href="https://commons.wikimedia.org/wiki/File:Cour_europ%C3%A9enne_des_droits_de_l%27homme_(Strasbourg)_(2).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

- 加密保护通信隐私，并延伸保护包括言论自由在内的其他公约权利。
- 要求解密能力等同于削弱所有用户的加密，这不成比例。
- 存在侵入性更小的替代措施（有针对性的监控措施），必须优先采用。
- 俄罗斯体系缺乏充分保障措施加剧了违规行为。

**Telegram相关案件：** 俄罗斯政府在Telegram公司拒绝提供解密密钥后试图封锁Telegram通信应用（2018-2020年），引发了大量与欧洲人权法院相关的诉讼。虽然封锁最终在Telegram未提供密钥的情况下被解除，但该事件说明了执行解密义务的实际和法律困难。

### 欧盟政策立场

欧盟在加密问题上的立场在安全机构和隐私倡导者之间的张力中演变：

**理事会关于加密的决议（2020年12月）：** 欧盟理事会通过了一项题为"通过加密实现安全和尽管加密仍要实现安全"的决议，承认强加密的重要性，同时呼吁"合法访问"解决方案。该决议虽未强制要求后门，但表达了推动实现访问的技术解决方案的政治压力。

**NIS2指令（Directive (EU) 2022/2555）：** 《网络和信息安全指令》要求关键部门的实体实施适当的安全措施，其中加密被确定为关键保护措施。该指令推动而非削弱加密。

### 拟议的《儿童性虐待法规》（CSAR）

欧盟委员会2022年的CSAR提案将要求消息服务提供商检测和报告儿童性虐待材料，可能通过在加密前对加密消息进行客户端扫描来实现。该提案遭到以下方面的反对：

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Berlaymont_building_2015.jpg/1280px-Berlaymont_building_2015.jpg" alt="位于布鲁塞尔的欧盟委员会总部贝尔莱蒙大厦。" loading="lazy" />
<figcaption>位于布鲁塞尔的欧盟委员会总部贝尔莱蒙大厦。<span class="credit">Andersen Pecorone, <a href="https://commons.wikimedia.org/wiki/File:Berlaymont_building_2015.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

- **欧洲数据保护监督员：** 批评该提案与基本权利不兼容。
- **欧洲议会：** 大幅修改了该提案，反对对加密通信进行普遍扫描。
- **技术界：** 超过300名学者签署公开信，认为客户端扫描从根本上破坏了端到端加密。

截至2026年，谈判仍在继续，欧洲议会倡导不需要削弱加密的有针对性替代方案。

### 《欧盟网络安全法》（Regulation (EU) 2019/881）

《网络安全法》将ENISA（欧盟网络安全局）确立为永久性欧盟网络安全机构，并创建了欧洲网络安全认证框架。该法将强加密作为基本安全措施加以推广，与GDPR第32条要求适当技术和组织安全措施的规定一致。

## 比较分析

### 后门义务

所审查的任何司法管辖区均未制定明确的加密后门义务。美国通过CALEA的拦截能力要求和Apple v. FBI争议最为接近。德国已明确反对将后门作为政策。欧洲人权法院在Podchasov案中的裁决为欧洲委员会46个成员国的后门义务设立了重大法律障碍。韩国通过推动数据保护强加密的立场隐含地拒绝了后门。

### 替代访问策略

各司法管辖区制定了不同的策略来访问加密信息而不破解加密：
- **德国：** 针对终端的源端电信监控（Quellen-TKÜ）。
- **美国：** 第三方取证工具；合法黑客攻击；通过法律程序强制披露。
- **韩国：** 提供商合作义务；取证技术。
- **欧盟：** 拟议的客户端扫描（存在争议）；电子证据条例。

### 宪法/人权约束

德国的计算机基本权（IT系统完整性基本权）和欧洲人权法院在Podchasov案中的裁决为政府访问加密系统提供了最强的宪法/人权约束。美国第四和第五修正案提供了重要但不那么绝对的保护。韩国的《通信秘密保护法》框架通过司法授权要求提供程序保护。

### 出口管制

所有四个司法管辖区均参与加密出口管制的瓦森纳安排框架，但实施方式各异。美国拥有最广泛的出口管制体制（EAR）。《欧盟两用物项条例》（2021/821）统一了成员国之间的管制。韩国通过其《战略贸易法》实施瓦森纳安排。

## 时间线

| 年份 | 司法管辖区 | 事件 |
|------|-----------|------|
| 1993 | 美国 | 宣布Clipper Chip密钥托管提案；最终被放弃 |
| 1994 | 美国 | CALEA通过；要求电信拦截能力 |
| 1999 | 美国 | "密码战争"后加密出口管制放宽 |
| 2008 | 德国 | 联邦宪法法院：确立IT系统完整性基本权 |
| 2014 | 美国 | Riley v. California：搜查手机需要搜查令 |
| 2016 | 美国 | Apple v. FBI围绕圣贝纳迪诺iPhone的争议；因第三方访问成为悬案 |
| 2018 | 美国 | Carpenter v. United States：获取基站位置信息需要搜查令 |
| 2018 | 俄罗斯 | Telegram因拒绝提供解密密钥而被封锁 |
| 2020 | 欧盟 | 理事会关于加密的决议："通过加密和尽管加密实现安全" |
| 2021 | 德国 | 联邦宪法法院撤销《联邦警察法》Quellen-TKÜ条款 |
| 2022 | 欧盟 | NIS2指令通过；将加密作为安全措施加以推广 |
| 2022 | 欧盟 | CSAR提案；客户端扫描辩论开始 |
| 2024 | 欧洲人权法院 | Podchasov v. Russia：强制解密违反第8条 |
| 2024 | 韩国 | 个人信息保护委员会加强个人数据加密要求 |

## 参考文献

### 韩国
- 《通信秘密保护法》（통신비밀보호법）。来源：https://elaw.klri.re.kr/
- 《个人信息保护法》（개인정보 보호법）。来源：https://elaw.klri.re.kr/
- 国家情报院，韩国密码模块验证计划（KCMVP）。来源：https://www.nis.go.kr/

### 美国
- 《执法通信协助法》（CALEA），47 U.S.C. Sections 1001-1010。来源：https://www.law.cornell.edu/uscode/text/47/chapter-9/subchapter-I
- Riley v. California, 573 U.S. 373 (2014).
- Carpenter v. United States, 585 U.S. 296 (2018).
- In re Search of Apple iPhone, No. ED 15-0451M (C.D. Cal. 2016) (Apple v. FBI).

### 德国
- BVerfG, BVerfGE 120, 274 (Computer Grundrecht), February 27, 2008.
- Telekommunikationsgesetz (TKG), Section 170。来源：https://www.gesetze-im-internet.de/tkg_2021/
- Strafprozessordnung (StPO), Section 100a。来源：https://www.gesetze-im-internet.de/stpo/
- BSI TR-02102, "Cryptographic Mechanisms"。来源：https://www.bsi.bund.de/

### 欧洲人权法院与欧盟
- Podchasov v. Russia, Application No. 33696/19, ECtHR Judgment of February 13, 2024.
- 欧盟理事会，"关于加密的决议"，2020年12月14日。
- Directive (EU) 2022/2555 (NIS2)。来源：https://eur-lex.europa.eu/eli/dir/2022/2555/oj
- Regulation (EU) 2019/881 (Cybersecurity Act)。来源：https://eur-lex.europa.eu/eli/reg/2019/881/oj
