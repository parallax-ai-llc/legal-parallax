---
id: "open-banking-law-comparison"
name: "开放银行监管：跨司法管辖区比较"
date: "2026-03-16"
nationality: "全球"
occupation: ["法律分析", "比较法", "金融监管"]
image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Euro_bank_notes_centered_%2850s%2C_100s%2C_500s%29%2C_maestro_card%2C_master_card_%E2%80%94_Mattes_2006-05-12.jpg"
imageCredit: "User:Mattes, <a href=\"https://commons.wikimedia.org/wiki/File:Euro_bank_notes_centered_(50s,_100s,_500s),_maestro_card,_master_card_%E2%80%94_Mattes_2006-05-12.jpg\">Wikimedia Commons</a>, Public domain"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Open_banking"
lastUpdated: "2026-03-16"
---

## 摘要

开放银行监管要求或促进传统银行与第三方提供商（TPP）之间通过标准化应用程序编程接口（API）共享金融数据，从根本上重塑了金融服务的竞争格局。各司法管辖区的监管方式各异，从欧盟在《支付服务指令2》（PSD2, Directive (EU) 2015/2366）及其后续PSD3（2023年提案）下的全面立法强制要求，到美国消费者金融保护局（CFPB）依据《多德-弗兰克法》第1033条实施的《个人金融数据权利规则》的不断演进框架，再到韩国依据《信用信息利用和保护相关法律》（신용정보의 이용 및 보호에 관한 법률，MyData倡议）推行的渐进式数据共享强制要求。德国作为欧盟成员国，通过《支付服务监管法》（Zahlungsdiensteaufsichtsgesetz，ZAG）实施PSD2，其强大的银行业塑造了合规实践和API标准的发展。这些框架处理了消费者同意、数据可携带性、API标准化、责任分配和竞争政策等相互关联的问题，对金融普惠、创新和隐私产生重大影响。

## 比较表

| 方面 | 韩国 | 美国 | 德国 | 欧盟 |
|--------|-------------|---------------|---------|-----|
| **主要立法** | 《信用信息利用和保护法》（MyData）；《电子金融交易法》 | Dodd-Frank Act § 1033；CFPB《个人金融数据权利规则》（2024年） | ZAG（PSD2实施）；KWG | PSD2 (Directive 2015/2366)；PSD3/PSR（2023年提案） |
| **监管模式** | 强制API共享；政府主导的MyData | 强制访问权；联邦规则不断演进 | 强制（PSD2）；通过专用接口实现XS2A | 强制；消费者授权的数据访问 |
| **数据范围** | 全面（银行、保险、证券、电信、公共数据） | 受监管数据提供商持有的金融数据 | 支付账户数据；PSD2范围 | 支付账户数据；PSD3/FIDA下扩展 |
| **API标准** | MyData API标准（金融安全院） | 无统一标准；FDX作为行业标准 | Berlin Group NextGenPSD2；专有API | 无统一欧盟标准；Berlin Group、STET、UK OBIE |
| **同意框架** | 明确同意；集中式MyData同意管理 | 消费者授权；撤销权 | GDPR + PSD2明确同意；SCA | PSD2第94条下的明确同意；与GDPR对接 |
| **监管机构** | 金融委员会（FSC）；金融监督院（FSS） | CFPB；OCC；美联储 | BaFin；德国联邦银行 | EBA；各国主管机构 |
| **未授权交易责任** | 金融机构承担初始负担 | 数据访问提供者；§ 1033规则下不断演进 | 支付服务提供商（PSD2第73-74条） | 付款人的支付服务提供商；未授权交易有限责任（50欧元） |

## 韩国

### 法律框架

韩国通过其MyData（마이데이터）倡议发展了世界上最先进的开放银行和开放金融制度之一，将数据可携带性从银行扩展到保险、证券、电信和政府服务：

- **《信用信息利用和保护相关法律》（신용정보의 이용 및 보호에 관한 법률，2020年修订）：**韩国MyData制度的基础立法，于2020年进行全面修订以实现开放金融：
  - **第2条——定义：**广泛定义"个人信用信息"，涵盖金融交易记录、信用评估、保险和证券数据以及其他与金融相关的个人数据。
  - **第22条之9——MyData业务：**设立MyData业务许可类别（개인신용정보 전송요구권），授权持牌实体使用消费者从多个金融机构授权的数据进行聚合、分析和提供个性化金融服务。
  - **第33条之2——数据可携带权（전송요구권）：**赋予个人要求数据持有者（银行、保险公司、证券公司）以标准化电子格式将其个人信用信息传输给授权的MyData运营商或个人本身的权利。
  - **第39条之3——API标准：**授权金融委员会规定数据传输的API标准和技术规范，确保金融机构间的互操作性。
- **《电子金融交易法》（전자금융거래법）：**管理电子支付服务，建立支付发起和账户信息服务的法律框架，补充MyData制度。
- **《金融创新支持特别法》（금융혁신지원 특별법，2019年）：**建立创新金融服务的监管沙箱，使金融科技公司能够在放宽的监管条件下测试开放银行应用，最长可达四年。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Government_Complex_Seoul_Main_Building.jpg/1280px-Government_Complex_Seoul_Main_Building.jpg" alt="政府首尔办公楼主楼" loading="lazy" />
<figcaption>主管韩国开放银行制度的金融委员会所在的政府首尔办公楼。<span class="credit">Seoul Institute, <a href="https://commons.wikimedia.org/wiki/File:Government_Complex_Seoul_Main_Building.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></span></figcaption>
</figure>

### 核心原则

韩国的MyData系统于2021年12月1日正式启动，由金融委员会监督MyData运营商的许可和监管。截至2025年，已有超过60家实体持有MyData业务许可证，包括传统银行、金融科技初创企业和技术公司。该系统使用由韩国金融结算院（KFTC，금융결제원）运营的集中式API基础设施，为数据交换提供标准化接口。

MyData制度在数据范围上明显比欧洲或美国的同类制度更为广泛：

- **第一阶段（2021-2022年）：**银行交易数据、信用卡数据和保险数据。
- **第二阶段（2023-2024年）：**证券数据、电信数据、公用事业数据。
- **第三阶段（2025-2026年）：**医疗数据、政府行政数据，向全面的个人数据可携带生态系统扩展。

金融安全院（FSI，금융보안원）发布和维护MyData API标准，要求使用基于JSON的RESTful API和OAuth 2.0认证，要求所有受监管金融机构实施专用API端点。

### 典型案例

- **金融委员会MyData许可证警告——Banksalad（2024年）：**金融委员会对领先的MyData运营商Banksalad（뱅크샐러드）因数据安全实践不足发出警告，漏洞评估显示聚合的消费者金融数据的存储超过了同意的保留期限，违反了《信用信息法》第20条之2。
- **Toss数据可携带扩展案（2023年）：**Toss（비바리퍼블리카）成功向金融委员会申请扩大MyData框架下可传输数据的范围，纳入保险单详情和证券投资组合数据，加速了第二阶段的推出。
- **KB国民银行API合规令（2023年）：**金融监督院命令KB国民银行整改API性能缺陷，因该行的专用接口持续未能达到MyData API技术规范要求的99.5%可用性标准，依据《电子金融交易法》下达整改令。

## 美国

### 联邦框架

美国通过CFPB实施《多德-弗兰克法》第1033条，迈向强制开放银行框架：

- **《多德-弗兰克华尔街改革和消费者保护法》第1033条（12 U.S.C. § 5533）：**于2010年制定，第1033条规定受监管主体（银行、信用合作社、非银行金融公司）应按消费者要求提供其控制或持有的、关于消费者从该受监管主体获得的金融产品或服务的信息，包括：交易数据、账户余额信息以及从账户发起支付所需的信息。
- **CFPB《个人金融数据权利规则》（2024年10月终版规则）：**CFPB最终确定了期待已久的第1033条实施细则，建立了：
  - **涵盖数据：**交易信息、账户余额数据、支付发起信息以及适用于消费者金融产品的条款和条件。排除机密商业信息、专有算法和为欺诈预防收集的信息。
  - **受监管数据提供商：**存款机构、非存款金融机构、信用卡发行商以及其他控制消费者金融数据的实体。根据资产规模分阶段实施。
  - **第三方访问：**经授权的第三方可在消费者明确知情同意的情况下，通过开发者接口（API）访问消费者金融数据。该规则要求第三方将数据收集限制在授权目的"合理必要"的范围内。
  - **消费者授权与撤销：**消费者必须主动授权数据访问，并可随时撤销授权。授权必须每年续期，续期需要消费者主动操作。
  - **数据安全：**受监管数据提供商和经授权的第三方必须维持符合适用法律的安全实践，包括《格雷姆-利奇-布利雷法》（15 U.S.C. § 6801）的保障措施。
  - **实施时间表：**最大数据提供商（资产超过5000亿美元）必须在2026年4月前合规；中等机构在2027年前；较小机构在2028-2030年。
- **《格雷姆-利奇-布利雷法》（GLBA, 15 U.S.C. §§ 6801-6809）：**建立了与开放银行数据共享相互关联的金融隐私和数据安全要求，要求金融机构通过行政、技术和物理保障措施保护消费者金融信息。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Consumer_Financial_Protection_Bureau_%2853844898134%29.jpg/1280px-Consumer_Financial_Protection_Bureau_%2853844898134%29.jpg" alt="华盛顿特区的消费者金融保护局(CFPB)总部" loading="lazy" />
<figcaption>依据《多德-弗兰克法》第1033条规制消费者金融数据访问的消费者金融保护局(CFPB)总部。<span class="credit">ajay_suresh, <a href="https://commons.wikimedia.org/wiki/File:Consumer_Financial_Protection_Bureau_(53844898134).jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

### 行业标准

在缺乏单一强制API标准的情况下，美国开放银行生态系统依赖行业主导的标准化：

- **金融数据交换（FDX）：**一个非营利行业联盟，已开发FDX API标准，被超过70家金融机构和数据聚合商采用。FDX 6.0（2024年）支持完全符合CFPB第1033条的合规要求。
- **屏幕抓取退出：**CFPB规则有效地要求从屏幕抓取（基于凭证的数据聚合）过渡到基于API的访问，解决了长期存在的安全和可靠性问题。数据提供商必须维护具有商业合理性能标准的开发者接口。

### 典型案例

- **CFPB v. TransUnion（2024年）：**CFPB对TransUnion提起执法行动，指控其未能依据《公平信用报告法》（FCRA）向消费者提供准确的金融数据访问，对第1033条框架下的数据可携带义务具有重要影响。
- **Plaid公司诉讼（2021-2023年）：**多项集体诉讼指控美国领先的数据聚合中介Plaid通过模仿银行登录界面的欺骗性界面收集消费者银行凭证，访问了超出消费者授权范围的数据。Plaid于2022年以5800万美元和解了合并的集体诉讼。
- **Capital One与数据聚合商纠纷（2020-2023年）：**Capital One阻止数据聚合商的屏幕抓取访问，以及随后就基于API的访问进行的谈判，突显了银行数据控制与消费者数据可携带权之间的矛盾，直接影响了CFPB的规则制定过程。
- **消费者金融数据权利规则制定诉讼（2025年）：**银行业贸易协会（美国银行家协会、银行政策研究所）对CFPB的第1033条规则提出法律挑战，认为该规则超越了CFPB的法定权限，且对免费提供数据访问的义务施加了不合理的合规负担。

## 德国

### 法律框架

德国通过国内立法实施欧盟开放银行框架，同时其银行业的特征——包括商业银行、储蓄银行（Sparkassen）和合作银行（Genossenschaftsbanken）的三支柱体系——塑造了实施动态：

- **《支付服务监管法》（Zahlungsdiensteaufsichtsgesetz，ZAG）：**将PSD2转化为德国法律，建立了支付服务的监管框架，包括：
  - **ZAG第1条第1款——支付服务：**定义受监管的支付服务，包括账户信息服务（Kontoinformationsdienste）和支付发起服务（Zahlungsauslösedienste）——PSD2创设的两类新服务。
  - **ZAG第48条——支付账户访问（XS2A）：**实施PSD2第66条（支付发起）和第67条（账户信息），要求账户服务支付服务提供商（ASPSP）通过专用接口或（在不可行时）通过面向客户的接口（回退机制）向经授权的第三方提供商提供访问。
  - **ZAG第49条——强客户认证（SCA）：**实施PSD2的SCA要求，要求电子支付交易和账户访问采用多因素认证。
- **《德国银行法》（KWG）：**BaFin在KWG的许可框架下监管提供开放银行服务的支付机构和金融科技公司。
- **BGB第675c-676c条（支付服务条款）：**支付服务合同的民法框架，包括未授权交易的责任分配（第675u条：在无重大过失的情况下，支付服务提供商承担责任，消费者对未授权使用承担最高50欧元）以及信息义务。
- **GDPR和BDSG：**开放银行下的数据共享必须符合GDPR要求，包括处理的合法依据（第6条）、目的限制（第5条第1款b项）和数据主体权利（第15-22条）。PSD2同意与GDPR同意的交叉是一个重大合规挑战。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Bundesanstalt_f%C3%BCr_Finanzdienstleistungsaufsicht.jpg/1280px-Bundesanstalt_f%C3%BCr_Finanzdienstleistungsaufsicht.jpg" alt="德国联邦金融监管局(BaFin)办公楼" loading="lazy" />
<figcaption>负责在德国许可和监管提供开放银行服务之支付机构的联邦金融监管局(BaFin)。<span class="credit">Thomas Wolf (Der Wolf im Wald), <a href="https://commons.wikimedia.org/wiki/File:Bundesanstalt_f%C3%BCr_Finanzdienstleistungsaufsicht.jpg">Wikimedia Commons</a>, <a href="http://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></span></figcaption>
</figure>

### 核心原则

德国PSD2的实施受到以下几个独特因素的影响：

1. **Berlin Group NextGenPSD2标准：**德国一直是Berlin Group NextGenPSD2 API框架的推动力量，该框架已被德国银行广泛采用，特别是通过德国银行业委员会（Deutsche Kreditwirtschaft）联合运营的接口。
2. **强客户认证（SCA）实施：**德国银行在SCA解决方案上进行了大量投资，主要方式是将基于应用的认证（pushTAN）与生物识别验证相结合。德国联邦银行报告称，SCA的实施使德国的支付欺诈损失在2020年至2024年间减少了35%。
3. **储蓄银行和合作银行合规：**德国储蓄银行和合作银行的分散结构——包括超过900家独立机构——带来了独特的实施挑战。集中式IT服务提供商（储蓄银行的Finanz Informatik；合作银行的Atruvia）开发了共享API基础设施，实现了规模经济。

### 典型案例

- **BaFin N26开放银行合规令（2022年）：**BaFin命令数字银行N26整改其为第三方提供商提供的专用接口的缺陷，认定该行的API可用性不足（低于99%的目标），且施加了不合理的速率限制，实际上拒绝了经授权的账户信息服务提供商的访问，违反了ZAG第48条。
- **联邦最高法院（BGH）屏幕抓取裁定（2020年，XI ZR 535/18）：**BGH就PSD2下屏幕抓取的过渡期作出裁定，认为在符合Commission Delegated Regulation (EU) 2018/389技术要求的专用接口完全运行之前，银行不得单方面阻止经授权的支付发起服务提供商的屏幕抓取访问。
- **德国联邦银行PSD2豁免裁定（2023年）：**联邦银行作为PSD2 SCA豁免的主管机构，发布了关于Delegated Regulation第18条下交易风险分析（TRA）豁免适用的裁定，允许在支付服务提供商的欺诈率保持在规定阈值以下时，对500欧元以下的低风险交易无需SCA即可进行。
- **BaFin金融科技许可程序（2024年）：**BaFin向多家寻求提供开放银行服务的德国金融科技公司授予了支付机构许可证，为ZAG下基于API的金融数据中介的监管待遇确立了先例。

## 欧洲人权公约/欧盟框架

### 公约条款

《欧洲人权公约》提供了适用于开放银行监管的基础原则：

- **第8条——尊重私人和家庭生活的权利：**金融数据共享涉及第8条作为私人生活组成部分的个人数据保护。欧洲人权法院已承认金融信息构成受第8条保护的个人数据（M.N. and Others v. San Marino, 2015, App. No. 28005/12）。任何强制数据共享制度都必须满足第8条第2款的比例原则要求。
- **第1议定书第1条——财产保护：**银行持有的金融数据可能构成银行（作为专有商业信息）和消费者（作为消费者拥有权利的个人数据）的"财产"。通过开放银行强制要求的此类数据的强制共享涉及第1议定书的保护，要求数据共享服务于合法目的并保持比例原则。
- **第6条——公正审判权：**受开放银行框架下监管执法的消费者和金融机构有权获得公正的诉讼程序，包括对监管决定的司法审查权。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Piece_of_Berlin_Wall_in_front_of_the_European_Court_of_Human_Rights%2C_Strasbourg.jpg" alt="斯特拉斯堡欧洲人权法院前的柏林墙残段" loading="lazy" />
<figcaption>斯特拉斯堡的欧洲人权法院。《公约》第8条保护个人金融数据隐私。<span class="credit">francois from Strasbourg, france, <a href="https://commons.wikimedia.org/wiki/File:Piece_of_Berlin_Wall_in_front_of_the_European_Court_of_Human_Rights,_Strasbourg.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></span></figcaption>
</figure>

### 欧盟立法框架

- **PSD2（Directive (EU) 2015/2366）：**欧盟开放银行的基础立法，PSD2引入了两项关键创新：（1）持牌第三方提供商（TPP）有权（经消费者同意）通过账户信息服务（AIS）访问消费者支付账户数据，并通过支付发起服务（PIS）发起支付；（2）电子支付的强客户认证（SCA）要求。PSD2自2019年9月14日起在所有欧盟成员国全面实施，SCA条款自2020年12月31日起适用（经延长的迁移期后）。
- **PSD3和《支付服务法规》（PSR）（2023年6月提案）：**欧盟委员会提议以修订指令（PSD3）和直接适用的法规（PSR）取代PSD2，以解决PSD2的不足之处：
  - **增强的API性能标准：**PSR为专用接口规定了定量性能标准，解决银行通过差劣API性能"软阻断"TPP访问的问题。
  - **IBAN/姓名验证：**信用转账的强制收款人匹配验证，减少欺诈。
  - **开放金融扩展：**虽然PSD3/PSR聚焦于支付账户，但提议的《金融信息数据访问法规》（FIDA）将数据共享扩展到保险、养老金、投资和信贷数据——从开放银行迈向开放金融。
  - **责任框架改革：**PSR明确了ASPSP和TPP之间在未授权交易方面的责任分配，解决了PSD2中导致机构间争议的模糊之处。
- **《金融信息数据访问法规》（FIDA）（2023年6月提案）：**FIDA提案将开放银行模式扩展为全面的开放金融框架：
  - 要求金融数据持有者（银行、保险公司、投资公司、养老金提供商）通过标准化接口向经授权的金融信息服务提供商（FISP）提供消费者金融数据。
  - 建立"金融数据共享方案"作为行业主导的治理机构，负责制定技术标准、解决争议和设定补偿安排。
  - 与GDPR数据可携带原则对接，同时为金融数据共享建立行业专属规则。
- **GDPR（Regulation (EU) 2016/679）：**GDPR的数据保护框架与开放银行广泛交叉：
  - **第6条第1款c项——法律义务：**金融机构可以法律义务作为依据PSD2/PSR要求共享数据的合法基础。
  - **第20条——数据可携带权：**补充PSD2的数据访问条款，尽管GDPR数据可携带和PSD2访问权的范围并不完全对应。
  - **第7条——同意条件：**当同意是数据共享的合法基础时，必须满足GDPR关于自由给予、具体、知情和明确同意的要求。

### 关键判例和裁定

- **EBA关于PSD2 API性能的意见（2023年）：**欧洲银行管理局发布意见，认定欧盟范围内30%的专用接口未能达到可接受的性能标准，建议各国主管机构对不合规的账户服务支付服务提供商采取执法行动，并支持在PSR中纳入定量API性能标准。
- **CJEU Case C-306/20, Heureka Group（2023年）：**虽然不是直接的开放银行案件，但欧盟法院关于竞争法下平台数据访问的裁定确立了与占主导地位的金融机构以公平、合理和非歧视条件提供数据访问义务相关的原则。
- **EDPB关于PSD2和GDPR相互作用的指南（2020年，指南06/2020）：**EDPB通过指南，明确了PSD2同意要求与GDPR数据保护原则之间的相互作用，确认PSD2下的账户访问同意不自动满足GDPR的同意要求，且数据最小化原则适用于TPP数据收集。

## 比较分析

| 维度 | 韩国 | 美国 | 德国/欧盟 | 欧洲人权公约框架 |
|-----------|-------------|---------------|--------------|----------------|
| **监管成熟度** | 先进；MyData自2021年运营 | 新兴；第1033条规则于2024年最终确定 | 成熟；PSD2自2019年起；PSD3待定 | 人权基准 |
| **数据范围** | 最广：银行、保险、证券、电信、公共数据 | 支付账户和金融产品数据 | 支付账户（PSD2）；FIDA下扩展中 | 金融数据属于私人生活（第8条） |
| **API标准化** | 集中式MyData API标准 | 市场主导（FDX）；无政府强制 | Berlin Group NextGenPSD2；各国差异 | 不适用 |
| **屏幕抓取** | MyData运营商被禁止 | 第1033条规则要求退出 | PSD2下被禁止（专用接口义务） | 不适用 |
| **竞争影响** | 加速金融科技增长；60多家MyData持牌机构 | 预计增加竞争；银行抵制 | 混合：金融科技增长但银行适应 | 数据中的财产权（第1议定书） |
| **消费者采用** | 高；截至2025年超过3000万MyData用户 | 初期阶段；取决于规则实施 | 中等；TPP使用量增长中 | 不适用 |

## 时间线

| 年份 | 司法管辖区 | 里程碑 |
|------|-------------|-----------|
| 2007 | 欧盟 | 《支付服务指令》（PSD1）通过 |
| 2010 | 美国 | 《多德-弗兰克法》第1033条制定 |
| 2015 | 欧盟 | PSD2通过（Directive (EU) 2015/2366） |
| 2017 | 韩国 | 《信用信息法》MyData修订程序启动 |
| 2018 | 欧盟 | PSD2转化截止日期（1月13日） |
| 2018 | 德国 | ZAG修订以转化PSD2 |
| 2019 | 欧盟 | PSD2 XS2A和SCA条款生效（9月14日） |
| 2019 | 韩国 | 《金融创新支持特别法》颁布 |
| 2020 | 韩国 | 《信用信息法》为MyData全面修订 |
| 2020 | 欧盟 | EDPB发布PSD2/GDPR相互作用指南 |
| 2020 | 德国 | BGH屏幕抓取过渡裁定 |
| 2021 | 韩国 | MyData系统正式启动（12月1日） |
| 2022 | 美国 | CFPB推进第1033条规则制定（SBREFA大纲） |
| 2022 | 德国 | BaFin命令N26改善API访问 |
| 2023 | 欧盟 | 委员会提出PSD3、PSR和FIDA |
| 2023 | 欧盟 | EBA发布关于PSD2 API性能缺陷的意见 |
| 2023 | 韩国 | MyData第二阶段（证券和电信数据）启动 |
| 2024 | 美国 | CFPB最终确定《个人金融数据权利规则》（10月） |
| 2025 | 美国 | 银行业对第1033条规则提出法律挑战 |
| 2025 | 韩国 | MyData达到3000万用户；第三阶段规划中 |
| 2026 | 美国 | 最大数据提供商必须遵守第1033条规则 |
| 2026 | 欧盟 | PSD3/PSR预计通过并开始转化期 |

## 参考文献

1. Directive (EU) 2015/2366 of the European Parliament and of the Council on payment services in the internal market (PSD2), OJ L 337, 23 December 2015.
2. European Commission, Proposal for a Regulation on payment services in the internal market (PSR), COM(2023) 367 final, 28 June 2023.
3. European Commission, Proposal for a Directive on payment services and electronic money services (PSD3), COM(2023) 366 final, 28 June 2023.
4. European Commission, Proposal for a Regulation on a framework for Financial Data Access (FIDA), COM(2023) 360 final, 28 June 2023.
5. United States, Dodd-Frank Wall Street Reform and Consumer Protection Act, Section 1033, 12 U.S.C. § 5533 (2010).
6. CFPB, "Personal Financial Data Rights; Final Rule," 89 Fed. Reg. [____], October 2024.
7. 韩国，《信用信息利用和保护相关法律》（신용정보의 이용 및 보호에 관한 법률），2020年修订。
8. 韩国，《金融创新支持特别法》（금융혁신지원 특별법），2019年。
9. Zahlungsdiensteaufsichtsgesetz (ZAG), Federal Law Gazette I, 2017, as amended.
10. Commission Delegated Regulation (EU) 2018/389 supplementing PSD2 with regard to regulatory technical standards for strong customer authentication, OJ L 69, 13 March 2018.
11. EDPB, "Guidelines 06/2020 on the interplay of the Second Payment Services Directive and the GDPR," Version 2.0, 15 December 2020.
12. EBA, "Opinion on the Functioning of the PSD2 Access to Account Framework," EBA-Op-2023-01, 2023.
13. Regulation (EU) 2016/679 (General Data Protection Regulation), OJ L 119, 4 May 2016.
14. ECtHR, M.N. and Others v. San Marino, App. No. 28005/12, 7 July 2015.
15. BGH, Judgment of 18 March 2020, XI ZR 535/18, on PSD2 screen scraping transition.
16. Plaid, Inc., Class Action Settlement Agreement, No. 4:20-cv-03056 (N.D. Cal. 2022).
17. Financial Data Exchange (FDX), "FDX API Standard v6.0," 2024.
18. 韩国金融结算院（KFTC），"MyData API技术规范"，2021年，2024年更新。
19. Deutsche Bundesbank, "PSD2 Implementation Report," 2023.
20. Gramm-Leach-Bliley Act, 15 U.S.C. §§ 6801-6809.
