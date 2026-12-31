---
id: "open-source-licensing-law-comparison"
name: "开源许可：跨司法管辖区法律分析"
date: "2026-03-11"
nationality: "比较法"
occupation: ["技术法", "知识产权", "软件许可"]
image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Stallman_GPLv3_launch_MIT_060116.jpg/1280px-Stallman_GPLv3_launch_MIT_060116.jpg"
imageCredit: "Photographer: Pingswept, <a href=\"https://commons.wikimedia.org/wiki/File:Stallman_GPLv3_launch_MIT_060116.jpg\">Wikimedia Commons</a>, <a href=\"https://creativecommons.org/licenses/by-sa/2.5\">CC BY-SA 2.5</a>"
socialLinks:
  wikipedia: "https://en.wikipedia.org/wiki/Open-source_license"
lastUpdated: "2026-03-11"
---

## 摘要

开源许可（오픈소스 라이선스）——管理源代码在授予特定权限的许可下公开提供的软件的分发、修改和使用的法律框架——已成为全球软件生态系统的关键组成部分，据估计开源代码占现代软件应用的70-90%。韩国通过《公开软件振兴法》（공개소프트웨어 진흥법，已提案并在制定中）和《软件产业振兴法》（소프트웨어 산업 진흥법）积极推动开源采用，同时韩国法院通过现有的《著作权法》（저작권법）和合同法原则处理许可合规争议；韩国著作权委员会（한국저작권위원회）提供开源许可合规指导，并建立了开源软件许可综合信息系统（OLIS）。美国作为开源运动的发源地，在解释开源许可方面发展了最广泛的判例法，其中里程碑性判决包括Jacobsen v. Katzer (535 F.3d 1373, Fed. Cir. 2008)确立了开源许可条件属于可执行的著作权条件而非仅仅是合同承诺，以及Artifex Software, Inc. v. Hancom, Inc. (2017)确立了对外国被许可人执行GPL的管辖权；美国《版权法》（17 U.S.C.）和合同法提供了主要法律框架，并由OSI（开源倡议组织）对批准许可的广泛标准化予以补充。德国通过一系列地方法院判决发展了欧洲最健全的开源许可执行司法先例，特别是Welte v. Sitecom (LG Munich I, 2004)、Welte v. Skype (LG Munich I, 2007)和McHardy诉多被告案，在这些案件中执行了GNU通用公共许可证（GPL）作为《著作权法》（Urheberrechtsgesetz，UrhG）下的有效许可，德国法院始终将许可违规视为可通过禁令救济和损害赔偿追究的著作权侵权。在欧盟层面，欧盟委员会采用了欧盟公共许可证（EUPL）作为欧盟软件的官方开源许可证，《计算机程序指令》（2009/24/EC）确立了开源许可运作的著作权框架，《网络弹性法》（Regulation (EU) 2024/2847）引入了影响开源软件安全的新义务，而欧盟法院在SAS Institute v. World Programming (Case C-406/10)案中确立了关于软件著作权保护范围的基本原则，这些原则支撑着整个欧盟的开源许可。

## 比较表

| 要素 | 韩国 | 美国 | 德国 | 欧洲人权公约/欧盟 |
|---------|-------------|---------------|---------|-----------|
| **法律依据** | 《著作权法》（저작권법）；合同法 | 美国《版权法》（17 U.S.C.）；合同法 | Urheberrechtsgesetz (UrhG)；合同法 | Computer Programs Directive 2009/24/EC；各国著作权法 |
| **许可执行理论** | 著作权+合同 | 著作权条件（Jacobsen v. Katzer） | 著作权（Urheberrecht）；许可作为权利授予 | 因成员国而异；以著作权为基础为主 |
| **关键法院判决** | 判例法有限；韩国著作权委员会指导 | Jacobsen v. Katzer (Fed. Cir. 2008) | Welte v. Sitecom (LG Munich I, 2004) | SAS Institute v. WPL (CJEU C-406/10, 2012) |
| **GPL可执行性** | 承认为有效的著作权许可 | 可作为著作权条件执行 | 完全可执行；大量诉讼 | 在各国著作权法下可执行 |
| **政府开源政策** | 积极推动；《软件产业振兴法》 | 联邦源代码政策（2016年）；SHARE-IT法案提案 | 开源软件战略（2022年）；主权技术基金 | EUPL；欧盟开源软件战略2020-2023 |
| **Copyleft合规** | 承认Copyleft义务 | 通过诉讼强力执行Copyleft | 司法强力执行 | 在各国著作权框架下承认 |
| **安全义务** | KISA指南 | CISA开源安全倡议 | 《网络弹性法》义务（含开源豁免） | Cyber Resilience Act (2024/2847)含开源豁免 |

## 韩国

### 法律框架

韩国对开源许可的法律处理主要通过《著作权法》（저작권법）和一般合同法进行，同时政府政策大力推动开源采用。

**《著作权法》（저작권법）：**在《著作权法》下，软件（计算机程序）作为文学作品受到保护。开源许可作为附条件的著作权许可运作——许可人授予使用、修改和分发软件的广泛许可，受特定条件（如署名、copyleft要求或专利授权）约束。违反许可条件构成著作权侵权，可通过民事救济（损害赔偿、禁令）和刑事追诉追究。

**合同法框架：**开源许可也在韩国合同法下进行分析。《民法》（민법）关于要约与承诺、条款和条件以及协议解释的条款适用。法院已承认使用、修改或分发开源软件的行为构成对许可条款的接受。

### 政府政策

**《软件产业振兴法》（소프트웨어 산업 진흥법）：**该法为政府支持软件产业发展提供法律基础，包括鼓励在公共部门采购和政府信息系统中采用开源软件的条款。

**国家信息化战略委员会：**韩国政府已通过政策推动政府机关使用开源，科学技术信息通信部发布了开源软件采购和合规管理指南。

**韩国著作权委员会（한국저작권위원회）：**韩国著作权委员会运营开源软件许可综合信息系统（OLIS），提供许可兼容性分析工具、合规指导和面向韩国企业的教育资源。OLIS收录了超过2,500种开源许可，附有韩文条款和义务分析。

### 合规挑战

韩国电子制造商和汽车公司在嵌入式系统中广泛使用开源软件，面临着合规挑战，特别是涉及GPLv2和GPLv3 copyleft要求。韩国互联网振兴院（KISA）已发布开源软件安全管理指南，包括面向物联网和汽车行业的源代码扫描和许可合规程序。

## 美国

### 法律框架

美国在开源许可方面产生了最广泛的判例法，确立了影响全球解释的基础原则。

**Jacobsen v. Katzer (535 F.3d 1373, Fed. Cir. 2008)：**这一里程碑判决处理了Artistic许可证（一种宽容型开源许可）的可执行性问题。联邦巡回法院裁定许可条件（署名、变更追踪和源代码可用性）是著作权许可的可执行**条件**，而非仅仅是**承诺**（合同约定）。这一区分至关重要，因为违反条件会产生著作权侵权诉讼请求（可获得法定损害赔偿和禁令救济），而违反承诺仅产生合同损害赔偿请求。该判决确认了开源许可具有法律可执行性，著作权持有人可以利用著作权法的有力救济手段来执行合规。

**Artifex Software, Inc. v. Hancom, Inc. (N.D. Cal. 2017)：**Artifex起诉韩国软件公司Hancom，指控其Hangul办公套件中集成了Artifex的Ghostscript库而未遵守GPL要求。法院驳回了Hancom的驳回动议，裁定美国法院对外国被告享有管辖权，且GPL创设了可执行的合同义务。该案以Hancom获取商业许可证结案。

**其他重要案件：**

| 案件 | 年份 | 意义 |
|------|------|-------------|
| MySQL AB v. Progress Software | 2001 | 早期GPL执行行动；和解 |
| Wallace v. IBM | 2006（第七巡回） | GPL不违反反垄断法；开源许可具有促进竞争性 |
| Oracle v. Google | 2021（最高法院） | Java API的合理使用；对API互操作性和开源的影响 |
| Vizio v. Software Freedom Conservancy | 2022 | 第三方GPL执行；接收者执行copyleft的权利 |

### 开源倡议组织（OSI）

OSI成立于1998年，维护开源定义并批准符合其标准的许可证。截至2025年，OSI已批准超过110种开源许可证。OSI的批准流程为全球许可证评估提供了标准化框架。

### 联邦政府政策

《联邦源代码政策》（M-16-21，2016年）要求联邦机构将至少20%的定制开发代码作为开源发布。Code.gov平台托管联邦机构的开源项目。包括SHARE-IT法案在内的多项立法提案试图扩大政府采购中的开源要求。

## 德国

### 法律框架

德国发展了欧洲最广泛的开源许可执行司法先例，确立了影响整个欧盟法院的关键原则。

**《著作权法》（Urheberrechtsgesetz，UrhG）：**在德国著作权法下，软件作为文学作品受到保护（UrhG第2条第1款第1项）。开源许可作为使用权授予（Nutzungsrechtseinräumungen）在UrhG第31条及以下条款下运作。当被许可人违反开源许可的条件时，使用权自动终止（或根据某些解释，从未被正确授予），将对软件的继续使用转化为著作权侵权（Urheberrechtsverletzung）。

### 标志性案件

**Welte v. Sitecom Deutschland GmbH (LG Munich I, 2004年5月19日, Case No. 21 O 6123/04)：**全球首个执行GNU GPL的法院判决。Harald Welte通过其gpl-violations.org项目获得了针对Sitecom的临时禁令，因为Sitecom分发了包含基于Linux固件的路由器而未按GPLv2的要求提供源代码。法院裁定GPL在德国法下是有效的许可证，不遵守其条件构成著作权侵权。

**Welte v. Skype Technologies SA (LG Munich I, 2007年7月16日, Case No. 7 O 5245/07)：**法院对Skype发出禁令，因为Skype分发了包含GPL许可软件的VoIP硬件而未提供源代码。法院确认GPL合规义务延伸至整个供应链，包括未自行开发侵权产品的分销商。

**McHardy诉多被告：**Linux内核贡献者Patrick McHardy对未遵守GPL的使用Linux的公司提起了多项执行诉讼，产生了大量判例法，但也因其激进的执行策略引发争议。法院处理了诉讼资格问题（合作作品的个别贡献者是否可以执行GPL），汉堡地方法院（LG Hamburg）通常承认贡献者的诉讼资格。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Harald_Welte_27C3.jpg/1280px-Harald_Welte_27C3.jpg" alt="在会议上演讲的哈拉尔德·韦尔特" loading="lazy" />
<figcaption>gpl-violations.org创始人哈拉尔德·韦尔特，他在Welte v. Sitecom案(慕尼黑，2004年)中赢得全球首例法院执行GNU GPL的判决。<span class="credit">Alexander Klink, <a href="https://commons.wikimedia.org/wiki/File:Harald_Welte_27C3.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/3.0">CC BY 3.0</a></span></figcaption>
</figure>

### Copyleft与德国合同法

德国法院始终裁定copyleft义务（要求以相同许可证分发衍生作品的要求）作为著作权许可授予的条件是可执行的。许可违规时权利的自动终止（Verfall der Nutzungsrechte）提供了有效的执行机制，因为终止后的继续使用构成著作权侵权，可获得所有相应的救济手段，包括禁令救济、损害赔偿和信息披露。

### 《网络弹性法》的影响

欧盟《网络弹性法》（Regulation (EU) 2024/2847），于2024年10月通过，对含有数字元素的产品施加网络安全要求。该法包含对在商业活动之外提供的开源软件的特定豁免（前言第18段，第3条），但开源管理者——系统性支持用于商业活动的开源产品开发的组织——必须实施轻量化的尽职调查。这一区分对德国活跃的开源社区和主权技术基金对开源基础设施的投资尤为相关。

## 欧洲人权公约与欧盟

### 《计算机程序指令》（2009/24/EC）

欧盟软件著作权的基础框架，Directive 2009/24/EC确立计算机程序作为《伯尔尼公约》下的文学作品受到保护。该指令关于复制权（第4条）、合法使用例外（第5条）和为互操作性目的反编译（第6条）的规定，构成了开源许可在所有成员国运作的著作权框架。

### SAS Institute v. World Programming Ltd (CJEU, Case C-406/10, 2012)

欧盟法院裁定计算机程序的功能及其使用的编程语言或数据文件格式均不受著作权保护。该裁定明确了整个欧盟的软件著作权保护范围，确立了开源许可不能限制对思想、接口或功能的使用——仅能限制软件代码本身的表达。

<figure class="legal-figure">
<img src="https://upload.wikimedia.org/wikipedia/commons/e/ee/Sign_in_front_of_the_CJEU_complex_March_2023.png" alt="卢森堡欧盟法院前的标牌" loading="lazy" />
<figcaption>在SAS Institute v. World Programming案中裁定程序功能不受版权保护的卢森堡欧盟法院。<span class="credit">Luxofluxo, <a href="https://commons.wikimedia.org/wiki/File:Sign_in_front_of_the_CJEU_complex_March_2023.png">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span></figcaption>
</figure>

### 欧盟公共许可证（EUPL）

EUPL于2007年首次发布，目前为1.2版本，是欧盟的官方开源许可证。它以所有23种欧盟官方语言提供，确保跨司法管辖区的法律确定性。EUPL是一种copyleft许可证，与多种其他开源许可证兼容（包括GPLv2、GPLv3、AGPL、MPL、LGPL、EPL和CeCILL）。欧盟委员会在其ISA2计划和其他互操作性倡议中开发的软件使用EUPL。

### 欧盟开源软件战略

欧盟委员会通过了2020-2023年开源软件战略，承诺增加欧盟机构对开源的使用、为开源项目做出贡献以及制定开源友好的采购实践。该战略在后续政策框架中得到更新和扩展，欧盟还为欧盟机构使用的关键开源软件建立了漏洞赏金计划。

### 《网络弹性法》（Regulation (EU) 2024/2847）

CRA为投放欧盟市场的含有数字元素的产品建立了强制性网络安全要求。影响开源的关键条款：

**开源豁免：**在商业活动之外开发或提供的软件免于CRA义务，承认对志愿开源开发者施加全部产品责任是不切实际且适得其反的。

**开源管理者（第24条）：**系统性支持用于商业活动的开源产品开发的组织必须实施网络安全政策、与市场监管机构合作并促进漏洞处理。其义务比制造商轻，但必须证明尽职调查。

**供应链义务：**将开源组件集成到产品中的商业实体对集成产品的安全承担责任，为供应链安全管理创造激励。

### 欧洲人权法院

《欧洲人权公约》与开源许可的关联虽然间接但意义重大。法院关于知识产权作为《第一议定书》第1条保护的财产形式的判例法（Anheuser-Busch Inc. v. Portugal, Application No. 73049/01, 2007年1月11日大审判庭判决）确认了著作权——包括软件著作权——是受公约保护的权利。法院在知识产权与信息自由（第10条）和财产权之间的平衡可能影响未来关于开源许可范围和执行的争议。

## 比较分析

### 执行机制

德国发展了最有效的司法执行机制，法院始终将GPL违规视为可获得临时禁令的著作权侵权。美国确立了许可条件即著作权条件的基础原则（Jacobsen v. Katzer），使得强有力的救济手段得以适用。韩国的执行主要是行政性和自愿性的，诉讼较少。欧盟框架在协调的著作权框架内依赖各国的著作权执行机制。

### 许可解释

一个根本性挑战是，开源许可主要在美国法律假设下起草，却必须在多元化的国家法律体系下进行解释。GPL的"衍生作品"概念与德国法律中UrhG第23条下的"Bearbeitung"（改编）或韩国法律中的衍生作品条款并不完全对应。各司法管辖区的法院在尝试尊重许可意图的同时，将其解释调整到当地著作权法理中。

### 政府采用

四个司法管辖区都积极推动政府中的开源使用，但方式各异。欧盟通过EUPL和机构开源战略最为系统化。韩国将开源推广融入产业政策。美国将政策要求与平台基础设施（Code.gov）相结合。德国通过其主权技术基金和政府采用政策支持开源。

### 安全与责任

《网络弹性法》对开源安全的方式代表了最发达的监管框架，谨慎区分了志愿开源开发（豁免）和商业集成（适用完整CRA义务）。美国主要通过网络安全和基础设施安全局（CISA）的倡议和自愿框架处理开源安全。韩国依赖KISA指南。

## 时间线

| 年份 | 司法管辖区 | 事件 |
|------|-------------|-------|
| 1989 | 全球 | GNU通用公共许可证第1版发布 |
| 1998 | 美国 | 开源倡议组织（OSI）成立 |
| 2004 | 德国 | Welte v. Sitecom：全球首个GPL法院执行 |
| 2007 | 欧盟 | 欧盟公共许可证（EUPL）1.0版发布 |
| 2007 | 德国 | Welte v. Skype：GPL执行扩展至供应链 |
| 2008 | 美国 | Jacobsen v. Katzer：联邦巡回法院裁定开源条件为著作权条件 |
| 2012 | 欧盟 | CJEU SAS Institute v. WPL：软件功能不受著作权保护 |
| 2016 | 美国 | 《联邦源代码政策》（M-16-21）要求开源发布 |
| 2017 | 美国 | Artifex v. Hancom：对韩国公司执行GPL |
| 2020 | 欧盟 | 2020-2023年欧盟开源软件战略通过 |
| 2021 | 美国 | Oracle v. Google：最高法院裁定Java API使用为合理使用 |
| 2022 | 德国 | 德国政府设立主权技术基金支持开源基础设施 |
| 2024 | 欧盟 | 《网络弹性法》（Regulation 2024/2847）通过，含开源豁免 |
| 2024 | 韩国 | 《人工智能框架法》涉及开源AI模型治理 |

## 参考文献

### 韩国
- 《著作权法》（저작권법）。参见：https://elaw.klri.re.kr/
- 《软件产业振兴法》（소프트웨어 산업 진흥법）。参见：https://elaw.klri.re.kr/
- 韩国著作权委员会，开源软件许可综合信息系统（OLIS）。参见：https://www.olis.or.kr/

### 美国
- Jacobsen v. Katzer, 535 F.3d 1373 (Fed. Cir. 2008). 参见：https://www.law.cornell.edu/
- Wallace v. IBM Corp., 467 F.3d 1104 (7th Cir. 2006).
- Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021).
- 开源倡议组织，"开源定义"。参见：https://opensource.org/osd

### 德国
- Welte v. Sitecom Deutschland GmbH, LG Munich I, Case No. 21 O 6123/04 (2004年5月19日).
- Welte v. Skype Technologies SA, LG Munich I, Case No. 7 O 5245/07 (2007年7月16日).
- Urheberrechtsgesetz (UrhG). 参见：https://www.gesetze-im-internet.de/urhg/

### 欧洲人权公约与欧盟
- Directive 2009/24/EC (Computer Programs Directive). 参见：https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex:32009L0024
- CJEU, Case C-406/10, SAS Institute Inc. v. World Programming Ltd, 2012年5月2日判决。
- European Union Public Licence (EUPL) v1.2. 参见：https://joinup.ec.europa.eu/collection/eupl
- Regulation (EU) 2024/2847 (Cyber Resilience Act). 参见：https://eur-lex.europa.eu/eli/reg/2024/2847/oj
