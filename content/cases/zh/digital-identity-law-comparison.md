---
id: "digital-identity-law-comparison"
name: "数字身份监管：跨司法管辖区比较"
date: "2026-03-16"
nationality: "全球"
occupation: ["法律分析", "比较法", "隐私与身份"]
image: "https://upload.wikimedia.org/wikipedia/commons/8/83/Neuer_deutscher_Personalausweis_ab_1._November_2010%2C_Vorderseite_%28Muster%29.jpg"
imageCredit: "Bundesministerium des Innern (Berlin), <a href=\"https://commons.wikimedia.org/wiki/File:Neuer_deutscher_Personalausweis_ab_1._November_2010,_Vorderseite_(Muster).jpg\">Wikimedia Commons</a>, Public domain"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Digital_identity"
lastUpdated: "2026-03-16"
---

## 概述

数字身份监管涵盖管理国家数字身份识别系统、电子身份验证、生物特征认证、自主身份（SSI）模式以及数字身份基础设施隐私影响的法律框架。随着政府和私营部门日益要求数字身份证明以获取服务，各司法管辖区采取了不同的方式，反映了其在国家与个人关系、隐私规范和技术基础设施概念上的根本差异。欧盟通过eIDAS Regulation (Regulation (EU) No 910/2014)及其后续的eIDAS 2.0 (Regulation (EU) 2024/1183)建立了最全面的超国家框架，要求所有欧盟成员国在2026年前向其公民提供欧洲数字身份钱包。韩国运营着世界上最先进的国家数字身份系统之一，将居民登记号码（주민등록번호）基础设施与通过移动驾照和DID（去中心化标识符）试点项目的移动身份验证相结合。美国缺乏联邦数字身份法律，依赖于各州签发的驾照、社会安全号码以及NIST SP 800-63等自愿性数字认证框架的碎片化格局。德国在其国家框架内实施eIDAS，已部署了电子身份证（带eID功能的Personalausweis），并正在开发其国家欧洲数字身份钱包实施方案。

## 比较表

| 方面 | 韩国 | 美国 | 德国 | 欧盟 |
|------|------|------|------|------|
| **主要立法** | 《居民登记法》（주민등록법）；《电子政务法》；《数字身份法》（2025年拟议） | 无联邦数字身份法；REAL ID Act (2005)；各州法律 | eIDAS（欧盟）；Personalausweisgesetz (PAuswG)；Online Access Act (OZG) | eIDAS 2.0 (Regulation (EU) 2024/1183) |
| **国家身份系统** | 居民登记号码（RRN，주민등록번호）；全体公民强制登记 | 无国家身份证；SSN非身份证件设计；各州驾照 | Personalausweis（16岁起强制持有）；eID功能 | 欧洲数字身份钱包（2026年前强制提供） |
| **生物特征组成** | 指纹（十指）；面部照片 | 因州而异；REAL ID要求面部图像 | 指纹（2枚）；面部照片；eID芯片 | 国民身份证中的生物特征数据（Regulation (EU) 2019/1157） |
| **数字认证** | 移动身份（통신사 인증）；基于证书（공인인증서继承者）；DID试点 | NIST SP 800-63（自愿性）；Login.gov（联邦）；各州特定 | eID（在线身份识别）；BundID门户 | eIDAS保证级别：低、实质性、高；EUDI钱包 |
| **隐私框架** | PIPA；RRN使用限制（2014年修正案） | 无联邦隐私法；各州法律（CCPA等）；Privacy Act 1974 | GDPR；BDSG；宪法信息自决权 | GDPR；eIDAS 2.0数据最小化要求 |
| **自主身份** | DID/VC试点项目（2023-2025） | 有限；DHS/SVIP试点；无联邦框架 | IDunion SSI试点；eIDAS 2.0钱包架构 | EUDI钱包融入SSI原则；EBSI基础设施 |
| **监管机构** | 行政安全部；个人信息保护委员会 | 无单一机构；NIST；DHS；各州车管局 | 联邦内政部（BMI）；BSI；BfDI | 欧洲委员会；欧盟网络安全局（ENISA） |

## 韩国

### 法律框架

韩国拥有世界上最发达的数字身份生态系统之一，建立在全面的国家身份识别基础设施之上：

- **《居民登记法》（주민등록법，1962年制定，经修正）：** 建立了居民登记号码（RRN，주민등록번호）制度，为每位韩国公民和登记外国居民分配唯一的13位识别号码。RRN编码了出生日期、性别和登记辖区，在政府服务、金融系统和电信领域充当基础标识符。
  - **第7条——登记和签发：** 要求所有公民在出生后14天内登记，所有外国居民在确立居住地后90天内登记。
  - **第7-4条——居民登记卡：** 规定签发包含RRN、照片和（自2012年起）基于指纹的生物特征芯片的实体身份证。
  - **第24-2条——RRN使用限制（2014年修正）：** 在2011-2014年大规模个人数据泄露事件（影响超过1亿条记录）之后，第24-2条禁止私人实体收集RRN，除非法律明确授权、宪法法院裁决或不存在合理的替代身份验证方式。
- **《个人信息保护法》（PIPA，개인정보보호법）：** 提供适用于数字身份数据的全面数据保护规则：
  - **第24条——唯一标识符限制：** 禁止处理唯一标识符（包括RRN），除非法律明确允许。数据控制者必须在可行时使用替代身份识别方式。
  - **第24-2条——RRN处理限制：** 强化了2014年宪法要求限制RRN收集的规定，要求数据控制者提供替代身份验证手段。
  - **第23条——敏感信息：** 将用于身份识别的生物特征数据（指纹、虹膜扫描、面部识别数据）归类为敏感信息，需要明确的单独同意。
- **《电子政务法》（전자정부법）：** 建立了数字政府服务的法律框架，包括访问政府门户网站的电子认证、数字文件签发和跨机构数据共享。
- **《电子签名法》（전자서명법，2020年修正）：** 此前强制要求使用政府授权的数字证书（공인인증서）进行电子交易，形成了垄断性的认证体系。2020年修正案废除了"授权"证书垄断，允许私人电子签名和包括生物特征、移动和区块链验证在内的多样化认证方式。

### 主要原则

韩国的数字身份发展经历了几个阶段：

1. **基于证书的时代（1999-2020年）：** 政府强制的公钥基础设施（PKI）系统要求公民使用由指定认证机构签发的"授权电子证书"（공인인증서）进行网上银行、税务申报和电子政务服务。虽然提供了高安全保证，但该系统因用户体验差（需要ActiveX插件）以及对移动和跨平台认证造成障碍而受到批评。

2. **移动身份时代（2020年至今）：** 在2020年《电子签名法》修正后，基于移动运营商的身份验证（통신사 본인확인）和私营部门认证方式激增。三大运营商（SK电讯、KT、LG U+）运营的身份验证服务被超过95%的韩国成年人使用，利用基于SIM卡的认证结合知识型验证。

3. **去中心化身份时代（2023年至今）：** 政府通过"政府24"（정부24）平台启动了DID（去中心化标识符）试点项目，使公民能够在移动钱包中存储可验证凭证。科学技术信息通信部的"数字身份2.0"倡议支持开发与W3C DID和可验证凭证标准兼容的自主身份基础设施。

### 重要案例

- **宪法法院RRN判决（2015年，2011헌마731）：** 宪法法院裁定，政府未能为RRN系统建立充分保障措施，侵犯了信息自决权（정보자기결정권）这一宪法权利，命令国会制定限制私人实体收集RRN的立法。这一里程碑判决导致了2014年PIPA修正案，并从根本上重塑了韩国的数字身份政策。
- **韩国国家警察厅面部识别调查（2024年）：** 个人信息保护委员会调查了韩国国家警察厅在公共活动中部署面部识别身份系统的行为，认定该系统处理生物特征数据缺乏PIPA第23条下的充分法律依据，命令暂停用于人群监控的实时面部识别。
- **移动运营商身份验证数据泄露（2023年）：** 个人信息保护委员会对LG U+处以68亿韩元（约510万美元）罚款，原因是数据泄露暴露了1800万用户的身份验证记录，包括姓名、RRN和电话号码，这是当时韩国历史上最大的数据保护罚款。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Court_building_of_Constitutional_Court_of_Korea.jpg/1280px-Court_building_of_Constitutional_Court_of_Korea.jpg" alt="在2015年关于居民登记号码制度的裁定中援引个人信息自决权的韩国宪法法院" loading="lazy" />
<figcaption>在2015年关于居民登记号码制度的裁定中援引个人信息自决权的韩国宪法法院<span class="credit">Pauloleong2002, <a href="https://commons.wikimedia.org/wiki/File:Court_building_of_Constitutional_Court_of_Korea.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

## 美国

### 联邦框架

美国在发达国家中因缺乏国家数字身份系统而独树一帜，反映了根深蒂固的文化和政治上对集中化身份识别的抵制：

- **REAL ID Act of 2005 (Pub. L. 109-13, Division B)：** 为回应9/11委员会关于改进身份证件标准的建议而制定，REAL ID Act为联邦用途（登机国内航班、进入联邦设施）所接受的州签发驾照和身份证确立了最低标准。主要条款：
  - **第202条——最低标准：** 要求各州通过文件（出生证明、护照、SSN验证）验证申请人身份，进行合法身份验证，并在REAL ID合规卡上包含机器可读技术（条码和RFID芯片）。
  - **执行截止日期：** 最初为2008年5月，多次延期。全面执行于2025年5月7日开始，届时不合规身份证将不被联邦用途接受。
- **社会安全号码（SSN）：** 虽然并非设计为国家标识符，但SSN（根据1935年Social Security Act授权，42 U.S.C. § 405(c)(2)）已成为美国事实上的通用标识符，用于税务管理、信用报告、就业验证和金融账户开设。其作为标识符的使用因安全漏洞（SSN并非设计为保密信息）和身份盗窃风险而受到批评。
- **Privacy Act of 1974 (5 U.S.C. § 552a)：** 限制联邦机构对记录系统中维护的个人信息（包括身份验证数据）的收集、使用和披露。第7条限制机构要求披露SSN，除非有法律授权。
- **NIST Special Publication 800-63——数字身份指南（2024年第4版）：** 数字认证的主要联邦框架，为身份验证、认证和联邦化建立三个保证级别（IAL、AAL、FAL）。SP 800-63-4代表了一次重大修订：
  - **身份保证级别（IAL）：** IAL1（自我声明）、IAL2（远程或当面验证并附证据核实）、IAL3（当面验证并附实体和生物特征核实）。
  - **认证器保证级别（AAL）：** AAL1（单因素）、AAL2（多因素）、AAL3（基于硬件的多因素，具备验证者冒充抵抗力）。
  - **公平性与可及性：** SP 800-63-4引入了身份公平性的重要条款，解决边缘化群体在身份验证过程中面临的障碍，包括缺乏传统身份文件的个人。
- **Login.gov：** 总务管理局（GSA）运营Login.gov作为联邦政府的共享身份验证平台，为联邦机构在线服务的访问提供符合IAL2标准的身份验证。截至2025年，Login.gov为50多个联邦机构的超过1亿用户账户提供服务。

### 各州差异

- **移动驾照（mDL）采用：** 多个州已实施符合ISO 18013-5标准的移动驾照：路易斯安那州（LA Wallet，2018年）、亚利桑那州、科罗拉多州、佐治亚州、马里兰州等。美国机动车管理协会（AAMVA）已发布mDL实施指南。
- **California Consumer Privacy Act (CCPA, Cal. Civ. Code § 1798.100)：** 适用于私人实体在身份验证过程中收集和使用身份验证数据，赋予加利福尼亚州居民知情权、删除权以及选择退出出售身份验证过程中收集的个人信息的权利。
- **Illinois Biometric Information Privacy Act (BIPA, 740 ILCS 14)：** 规范身份验证中使用的生物特征标识符（指纹、虹膜扫描、面部几何特征）的收集，要求知情同意并设立私人诉权。伊利诺伊州最高法院在Rosenbach v. Six Flags (2019)和Cothron v. White Castle System (2023)中的判决显著扩大了BIPA的适用范围和救济方式。

### 重要案例

- **Aaronson v. IRS (D.D.C. 2023)：** 联邦法院审理了对国税局使用ID.me面部识别技术验证纳税人账户身份的挑战，引发了关于生物特征数据收集、算法偏见以及要求面部识别才能获取政府服务的强制性质的担忧。国税局随后修改了其身份验证程序。
- **ACLU v. Clearview AI (N.D. Ill. 2022)：** 和解了一项针对Clearview AI的BIPA诉讼，该公司从互联网抓取数十亿面部图像以建立面部识别身份数据库，导致永久禁令禁止Clearview向美国大多数私人实体出售其数据库。
- **Brnovich v. Democratic National Committee (2021)：** 虽然主要是一个投票权案件，但最高法院对投票身份要求的分析与数字身份政策交叉，涉及身份要求对边缘化社区造成的负担。
- **SSN数据库盗窃诉讼（2017年至今）：** 在Equifax数据泄露暴露了1.47亿美国人的SSN之后，后续诉讼和联邦贸易委员会7亿美元的和解凸显了基于SSN的身份系统的根本脆弱性，加速了SSN改革或替代的呼声。

## 德国

### 法律框架

德国的数字身份框架受到其强大的宪法隐私保护、联邦结构以及欧盟eIDAS要求的塑造：

- **《身份证法》（Personalausweisgesetz, PAuswG）：** 管理德国身份证（Personalausweis）的签发和使用，所有16岁及以上的德国公民必须持有：
  - **第5条——证件特征：** Personalausweis包含一个非接触式RFID芯片，存储持有人的姓名、出生日期、地址、照片和两枚指纹（自Regulation (EU) 2019/1157起强制采集）。
  - **第18条——在线身份识别功能（eID）：** eID功能使电子政务和私营部门服务能够进行远程身份验证。用户通过AusweisApp2移动应用或兼容的读卡器进行认证，PIN码保护对芯片数据的访问。
  - **第18a条——身份验证服务：** 授权私营部门身份验证服务提供商（eID-Server运营商）验证从eID芯片传输的身份属性，须经联邦行政管理局（BVA）授权。
  - **第21条——数据最小化：** 通过允许选择性属性披露实现数据最小化——服务提供商只能请求其目的所必需的特定身份属性（例如，在不披露完整身份的情况下进行年龄验证）。
- **《在线接入法》（Onlinezugangsgesetz, OZG，2017年）：** 要求所有联邦、州和市政府在2022年底前提供575项已确定的行政服务在线办理（该截止日期未完全实现）。OZG 2.0（2024年）扩展了数字化要求，并将BundID门户整合为电子政务服务的中央认证网关，利用eID功能。
- **eIDAS Regulation (Regulation (EU) No 910/2014)和eIDAS 2.0 (Regulation (EU) 2024/1183)：** 在德国直接适用：
  - **eIDAS 2.0第5a条——欧洲数字身份钱包：** 要求德国（及所有成员国）在2026年前向所有请求的公民和居民免费签发欧洲数字身份钱包（EUDI Wallets）。钱包必须能够存储和选择性披露身份属性、电子签名和可验证凭证。
  - **eIDAS 2.0第6a条——跨境承认：** 要求相互承认根据eIDAS通报的国家eID方案，使德国eID持有人能够访问任何欧盟成员国的公共服务。
- **《基本法》（Grundgesetz）第2条第1款与第1条第1款之结合——信息自决权（informationelle Selbstbestimmung）：** 由联邦宪法法院在人口普查判决（Volkszählungsurteil, BVerfGE 65, 1, 1983）中确认，这一宪法权利为德国数字身份政策提供了基础原则，要求个人对其个人数据（包括身份数据）的收集、处理和使用保持控制。

### 主要原则

德国的数字身份方法具有几个显著特征：

1. **隐私设计：** 德国eID系统从一开始就按照数据最小化原则设计，实现选择性属性披露（匿名年龄验证、不披露姓名的地址验证等）。这与每次交易都传输完整身份凭证的系统形成对比。

2. **去中心化架构：** 德国抵制集中化的身份数据库，而是将身份数据存储在各个身份证的分布式芯片基础设施上。这种去中心化方法反映了对集中化国家监控能力的宪法关切。

3. **eID采用率低的挑战：** 尽管德国eID系统技术先进，但采用率历来较低（截至2024年，估计仅有10-15%的合格持卡人积极使用eID功能），原因包括兼容服务的有限可用性、用户体验障碍以及替代身份识别方式的便利性。

4. **EUDI钱包实施：** 德国联邦政府通过BMI和BSI正在开发国家EUDI钱包实施方案（"Smart-eID"和更广泛的EUDI钱包倡议），旨在将现有eID基础设施与新的欧洲钱包架构整合。

### 重要案例

- **联邦宪法法院人口普查判决（BVerfGE 65, 1, 1983）：** 确立信息自决权的基础性判决，该权利继续塑造所有德国数字身份政策。法院认为，个人必须能够决定其个人数据的披露和使用，通过数据关联进行的全面画像威胁人的尊严。
- **联邦宪法法院身份证留存判决（BVerfGE 155, 119, 2020）：** 法院维持了德国身份证中强制纳入指纹的规定（实施Regulation (EU) 2019/1157），但对生物特征数据的存储、访问和使用施加了严格限制，要求指纹数据仅存储在证件芯片上，不得存储在集中化数据库中。
- **BSI Smart-eID安全评估（2024年）：** BSI对Smart-eID解决方案（将eID凭证存储在智能手机的安全元件上而非要求实体证件）进行了安全评估，根据eIDAS将其认证为"实质性"保证级别，并确定了达到"高"保证级别的条件。
- **汉堡数据保护官视频身份识别裁决（2023年）：** 汉堡数据保护专员裁定，银行和电信提供商用于远程身份验证的视频身份识别程序（VideoIdent）必须符合GDPR的透明度和数据最小化要求，禁止在验证交易之外留存完整的视频录像。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Karlsruhe_-_Bundesverfassungsgericht%2C_Dienstsitz_Schlossbezirk_-_20190929144816.jpg/1280px-Karlsruhe_-_Bundesverfassungsgericht%2C_Dienstsitz_Schlossbezirk_-_20190929144816.jpg" alt="在人口普查案判决（1983年）中确立信息自决权的德国联邦宪法法院" loading="lazy" />
<figcaption>在人口普查案判决（1983年）中确立信息自决权的德国联邦宪法法院<span class="credit">Eisensafran, <a href="https://commons.wikimedia.org/wiki/File:Karlsruhe_-_Bundesverfassungsgericht,_Dienstsitz_Schlossbezirk_-_20190929144816.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

## ECHR / 欧盟框架

### 公约条款

《欧洲人权公约》为数字身份系统提供了关键保护：

- **第8条——尊重私生活和家庭生活的权利：** 数字身份系统本质上涉及个人数据的收集和处理，触发第8条的保护。欧洲人权法院已确立，公共机关存储个人数据（包括生物特征数据）构成对第8条权利的干涉，必须满足第8条第2款的比例要求。关键判例法：
  - **S. and Marper v. United Kingdom（大审判庭，2008年，App. No. 30562/04）：** 法院认定，对未被定罪者的DNA档案和指纹进行全面留存违反第8条，确立了生物特征数据留存必须具有比例性并受充分保障措施约束。
  - **Gaughran v. United Kingdom（2020年，App. No. 45245/15）：** 法院将S. and Marper原则扩展至已定罪者，认定无期限留存生物特征数据且无定期审查违反第8条。
- **第14条——禁止歧视：** 对边缘化群体（老年人、残疾人、无证件个人、少数民族）造成障碍的数字身份系统可能违反第14条（与第8条或其他实体权利结合）。
- **第3条——禁止酷刑和不人道待遇：** 在极端情况下，拒绝提供数字身份导致无法获得基本服务可能构成有辱人格的待遇。

### 欧盟立法框架

- **eIDAS 2.0 (Regulation (EU) 2024/1183)：** 修订后的eIDAS条例代表了欧盟最具雄心的数字身份倡议：
  - **欧洲数字身份钱包（EUDI Wallet）：** 第5a条要求成员国向公民和居民提供EUDI钱包，使其能够：安全存储和选择性披露身份属性；创建合格电子签名；向在线服务进行认证；以及存储可验证凭证（文凭、执照、许可证）。
  - **保证级别：** 第8条为电子身份方案建立三个保证级别（低、实质性、高），EUDI钱包需要支持政府服务的"高"保证级别。
  - **唯一标识：** 第11a条引入了跨境身份识别的强制性"个人身份数据"最小数据集，同时尊重各国在唯一标识符方面的选择。
  - **隐私与数据保护：** 第5a条第(16)-(17)款嵌入了隐私设计原则，要求钱包实现选择性披露、防止签发者和验证者追踪，并确保钱包提供商无法访问用户交易数据。
  - **合格信任服务：** eIDAS 2.0扩展了合格信任服务框架，包括合格电子属性证明（QEAA），使可信机构签发的经验证凭证成为可能。
- **Regulation (EU) 2019/1157——加强身份证安全：** 要求所有欧盟成员国签发带有非接触式芯片的身份证，包含面部图像和两枚指纹，符合ICAO标准。2021年8月3日前须完全合规，现有证件有过渡期。
- **GDPR (Regulation (EU) 2016/679)：** GDPR为数字身份处理提供了总体数据保护框架：
  - **第9条——特殊类别数据：** 用于唯一识别自然人的生物特征数据被归类为特殊类别数据，需要第9条第2款的例外才能合法处理。
  - **第25条——设计时数据保护：** 要求数字身份系统从设计阶段就实施数据保护原则（最小化、目的限制、存储限制）。
  - **第35条——数据保护影响评估：** 出于身份识别目的处理生物特征数据触发强制性DPIA要求。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Berlaymont_EU_Building-Brussels.jpg/1280px-Berlaymont_EU_Building-Brussels.jpg" alt="根据eIDAS 2.0提出欧洲数字身份钱包的布鲁塞尔欧盟委员会" loading="lazy" />
<figcaption>根据eIDAS 2.0提出欧洲数字身份钱包的布鲁塞尔欧盟委员会<span class="credit">acediscovery, <a href="https://commons.wikimedia.org/wiki/File:Berlaymont_EU_Building-Brussels.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

### 主要判例法和决定

- **S. and Marper v. United Kingdom（欧洲人权法院，大审判庭，2008年）：** 确立全面生物特征数据留存违反ECHR第8条的里程碑判决，对国家身份数据库的设计具有直接影响。
- **CJEU, Joined Cases C-511/18, C-512/18 and C-520/18, La Quadrature du Net (2020)：** CJEU裁定，对与身份相关的元数据进行普遍和不加区分的留存违反欧盟基本权利，确立了适用于数字身份交易日志记录的原则。
- **CJEU, Case C-205/21, Ministerstvo na vatreshnite raboti (2023)：** CJEU就警方使用生物特征身份数据库的条件作出裁决，要求访问限于真实且现存或可预见的严重威胁情形，具有比例性，并受司法或独立审查。
- **EDPB关于EUDI钱包的意见（2024年）：** 欧洲数据保护委员会就EUDI钱包实施法案发表意见，强调需要强有力的不可关联性（防止钱包交易的关联），每次披露均需用户同意，并禁止钱包提供商进行集中化交易日志记录。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/European_Court_of_Human_Rights%2C_courtroom%2C_2014_%28cropped%29.JPG/1280px-European_Court_of_Human_Rights%2C_courtroom%2C_2014_%28cropped%29.JPG" alt="斯特拉斯堡欧洲人权法院的审判庭" loading="lazy" />
<figcaption>斯特拉斯堡欧洲人权法院的审判庭<span class="credit">Adrian Grycuk, <a href="https://commons.wikimedia.org/wiki/File:European_Court_of_Human_Rights,_courtroom,_2014_(cropped).JPG">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en">CC BY-SA 3.0 pl</a></span></figcaption>
</figure>

## 比较分析

| 维度 | 韩国 | 美国 | 德国/欧盟 | ECHR框架 |
|------|------|------|-----------|----------|
| **系统架构** | 集中式RRN；向混合模式过渡（移动+DID） | 去中心化（州签发）；无国家身份证 | 去中心化（基于卡的eID）；EUDI钱包 | 对系统设计的人权约束 |
| **生物特征整合** | 广泛（指纹、面部识别） | 有限；因州而异；BIPA约束 | 强制指纹（欧盟条例）；eID芯片 | 比例要求（S. and Marper） |
| **隐私模式** | PIPA规范；2014年后RRN限制 | 碎片化；无联邦综合隐私法 | 宪法信息自决权；GDPR | 第8条比例原则；数据最小化 |
| **SSI/去中心化身份** | 活跃的DID试点项目；政府支持 | 联邦参与有限；私营部门试点 | IDunion试点；EUDI钱包融入SSI原则 | 不适用 |
| **数字包容** | 数字渗透率高（95%以上）；老年人使用问题 | 显著的数字鸿沟；身份验证公平性 | 尽管普遍签发证件但eID采用率低 | 第14条禁止歧视义务 |
| **跨境承认** | 双边协议（如与日本、欧盟） | REAL ID适用于国内；护照适用于国际 | eIDAS相互承认；EUDI钱包跨境 | 不适用 |

## 时间线

| 年份 | 司法管辖区 | 里程碑 |
|------|-----------|--------|
| 1962 | 韩国 | 《居民登记法》颁布；RRN制度建立 |
| 1974 | 美国 | Privacy Act颁布，规范联邦机构身份记录 |
| 1983 | 德国 | 联邦宪法法院人口普查判决（BVerfGE 65, 1） |
| 1999 | 韩国 | 《电子签名法》建立基于PKI的数字证书 |
| 2005 | 美国 | REAL ID Act颁布 |
| 2010 | 德国 | 带eID功能的新Personalausweis启用 |
| 2014 | 欧盟 | eIDAS Regulation通过（Regulation (EU) No 910/2014） |
| 2014 | 韩国 | PIPA修正案限制私人实体收集RRN |
| 2015 | 韩国 | 宪法法院RRN保护判决 |
| 2017 | 德国 | Online Access Act (OZG)颁布 |
| 2018 | 欧盟 | eIDAS相互承认义务生效 |
| 2019 | 欧盟 | Regulation (EU) 2019/1157（加强身份证安全）通过 |
| 2020 | 韩国 | 《电子签名法》修正；PKI垄断废除 |
| 2020 | 欧洲人权法院 | Gaughran v. UK：无限期生物特征留存违反第8条 |
| 2021 | 欧盟 | EUDI钱包提案发布（6月） |
| 2023 | 韩国 | 通过政府24平台启动DID试点项目 |
| 2023 | 德国 | 汉堡数据保护官VideoIdent裁决 |
| 2024 | 欧盟 | eIDAS 2.0通过（Regulation (EU) 2024/1183） |
| 2024 | 美国 | NIST SP 800-63-4（数字身份指南第4版）发布 |
| 2024 | 德国 | BSI Smart-eID安全认证 |
| 2024 | 欧盟 | EDPB关于EUDI钱包实施法案的意见 |
| 2025 | 美国 | REAL ID全面执行开始（5月7日） |
| 2026 | 欧盟 | 成员国必须向公民和居民提供EUDI钱包 |

## 参考文献

1. Regulation (EU) 2024/1183 of the European Parliament and of the Council amending Regulation (EU) No 910/2014 as regards establishing the European Digital Identity Framework (eIDAS 2.0), OJ L, 2024.
2. Regulation (EU) No 910/2014 on electronic identification and trust services (eIDAS), OJ L 257, 28 August 2014.
3. South Korea, Resident Registration Act (주민등록법), as amended.
4. South Korea, Personal Information Protection Act (개인정보보호법), as amended.
5. South Korea, Electronic Signature Act (전자서명법), as amended 2020.
6. United States, REAL ID Act of 2005, Pub. L. 109-13, Division B.
7. NIST, Special Publication 800-63-4, "Digital Identity Guidelines," 2024.
8. Personalausweisgesetz (PAuswG), Federal Law Gazette I.
9. Onlinezugangsgesetz (OZG), Federal Law Gazette I, 2017; OZG 2.0, 2024.
10. Regulation (EU) 2019/1157 on strengthening the security of identity cards and of residence documents, OJ L 188, 12 July 2019.
11. ECtHR, S. and Marper v. United Kingdom, App. Nos. 30562/04 and 30566/04, Grand Chamber, 4 December 2008.
12. ECtHR, Gaughran v. United Kingdom, App. No. 45245/15, 13 February 2020.
13. BVerfG, Census Decision (Volkszählungsurteil), BVerfGE 65, 1, 15 December 1983.
14. BVerfG, ID Card Fingerprint Decision, BVerfGE 155, 119, 2020.
15. CJEU, Joined Cases C-511/18, C-512/18, C-520/18, La Quadrature du Net and Others, 6 October 2020.
16. CJEU, Case C-205/21, Ministerstvo na vatreshnite raboti, 26 January 2023.
17. EDPB, "Opinion on the EUDI Wallet Implementing Acts," 2024.
18. South Korea Constitutional Court, Decision 2011헌마731, 2015.
19. South Korea Personal Information Protection Commission, "LG U+ Data Breach Decision," 2023.
20. Rosenbach v. Six Flags Entertainment Corp., 2019 IL 123186 (Ill. 2019).
