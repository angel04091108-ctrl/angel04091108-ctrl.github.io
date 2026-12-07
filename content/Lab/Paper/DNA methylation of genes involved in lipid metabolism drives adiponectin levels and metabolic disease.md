[[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.pdf]]

**Aims/hypothesis :** Despite playing critical roles in the pathophysiology of type 2 diabetes and other metabolic disorders, the molecular mechanisms underlying circulating adipokine levels remain poorly understood. By identifying genomic regions involved in the regulation of adipokine levels and adipokine-mediated disease risk, we can improve our understanding of type 2 diabetes pathogenesis and inter-individual differences in metabolic risk. 

**Methods :** We conducted an epigenome-wide meta-analysis of associations between serum adiponectin (n=2791) and leptin (n=3661) and leukocyte DNA methylation at over 400,000 CpG sites across five European cohorts. The resulting methylation signatures were followed up using functional genomics, integrative analyses and causal inference methods. 

**Results :** Our findings revealed robust associations with adiponectin at 73 CpGs and leptin at 211 CpGs. Many of the identified sites were also associated with risk factors for the metabolic syndrome and located in enhancers close to relevant transcription factor binding sites. Integrative analyses additionally linked 35 of the adiponectin-associated CpGs to the expression of 46 genes, and 100 of the leptin-associated CpGs to the expression of 151 genes, with implicated genes enriched for lipid transport (e.g. ABCG1), metabolism (e.g. CPT1A) and biosynthesis (e.g. DHCR24). Bidirectional two-sample Mendelian randomisation further identified two specific CpG sites as plausible drivers of both adiponectin levels and metabolic health: one annotated to ADIPOQ, the gene encoding adiponectin; and another linked to the expression of SREBF1, an established modifier of type 2 diabetes risk known to exert its effects via adiponectin. 

**Conclusions/interpretation :** Taken together, these large-scale and integrative analyses uncovered links between adipokines and widespread, yet functionally specific, differences in regulation of genes with a central role in type 2 diabetes and its risk factors.

## 一、Introduction｜前言

### 1. Adiponectin 和 leptin 是什麼？

脂肪組織不只是儲存脂質的器官，也會分泌具有內分泌功能的 adipokines（脂肪激素）。

其中，作者主要研究兩種脂肪激素。

||Adiponectin|Leptin|
|---|---|---|
|中文|脂聯素|瘦素|
|主要來源|脂肪細胞|脂肪細胞|
|主要作用|調控胰島素敏感性與能量代謝|參與食慾、能量平衡與代謝調控|
|與肥胖的關係|肥胖及代謝異常時常下降|肥胖時通常升高，可能伴隨 leptin resistance|
|相關疾病|Insulin resistance、T2D、metabolic syndrome|Obesity、metabolic dysfunction|

Adiponectin 和 leptin 都與全身代謝健康密切相關，但兩者在肥胖中的變化及生理作用並不完全相同。

作者認為，了解這兩種脂肪激素的分子調控機制，有助於理解個體之間的代謝疾病風險差異。

### 2. 為什麼要研究 DNA methylation？

DNA methylation 能影響基因表現，也可能受到飲食、生活型態及代謝狀態的影響。

已有研究指出，血液 DNA methylation 與 BMI、第二型糖尿病及其他代謝指標存在關聯。

但仍有兩個問題沒有充分解答。

問題 A：哪些 CpG sites 與 adiponectin、leptin 濃度有關？

早期研究規模相對有限，作者希望透過大型 EWAS 找出更穩定的 methylation signatures。

問題 B：DNA methylation 是代謝異常的原因，還是結果？

這才是整篇的重要研究動機。

例如：

可能性 A

DNA methylation 改變

Adiponectin 改變

代謝風險改變

可能性 B

代謝狀態改變

Adiponectin 改變

DNA methylation 改變

也可能存在共同的上游因素，例如飲食同時影響 methylation 與 adipokine 濃度。

因此，作者不能只做相關性分析，還需要進一步探討可能的因果方向。

### 3. 為什麼選擇血液 DNA methylation？

脂肪組織是 adipokines 的主要來源，但大規模收集人體脂肪組織較不容易。

相較之下，血液較容易取得，也能進行大型甲基化分析。

作者希望利用血液 DNA methylation，辨識可能與脂質代謝、脂肪激素調控及代謝疾病相關的 CpG sites。

但這裡有一個重要限制：血液中的甲基化變化，不一定等於脂肪細胞中的甲基化變化。

這個問題會在 Discussion 中反覆出現。

### 4. 研究目的

這篇主要有四個研究目標：

1. 找出與 serum adiponectin、leptin 相關的 DNA methylation sites。
    
2. 確認這些 CpG sites 是否與脂質代謝相關基因的表現有關。
    
3. 評估 DNA methylation 與 adipokines 的可能因果方向。
    
4. 確認重要 CpG sites 是否可能進一步影響三酸甘油酯、胰島素及第二型糖尿病風險。
    

整體研究不是只尋找 biomarkers，而是試圖從甲基化訊號中找出具有潛在調控功能的位點。

## 二、Materials and Methods｜材料與方法

這篇 Methods 比前兩篇複雜，因為大多數研究並不是傳統濕實驗，而是多個大型資料集的統計與生物資訊整合。

### 1. 研究族群與樣本

研究納入五個歐洲世代：

|Cohort|Adiponectin 分析人數|Leptin 分析人數|
|---|---|---|
|KORA F4|807|1,702|
|LLS|718|723|
|LifeLines DEEP|701|701|
|TwinsUK|124|94|
|SHIP-TREND|441|441|
|總計|2,791|3,661|

主要測量血液 DNA methylation 與血清 adiponectin、leptin 濃度。

DNA methylation 使用 Illumina HumanMethylation450 或 MethylationEPIC BeadChip 進行分析。

這些是測量大量特定 CpG 位點甲基化程度的晶片，並不是 WGBS 全基因體定序。

### 2. 核心研究流程

五個人類 Cohorts

血液甲基化＋血清 adiponectin / leptin

EWAS meta-analysis

找出與脂肪激素濃度相關的 CpG

Functional genomic annotation

Chromatin states、TF binding、基因調控區域

eQTM / Gene expression analysis

確認甲基化是否與基因表現相關

Bidirectional two-sample MR

推估 DNA methylation 與 adipokine 的因果方向

Metabolic disease risk

Triglycerides、HDL、fasting insulin、T2D

### 3. EWAS：Epigenome-wide association study

EWAS 的概念可以理解為：

在大量 CpG sites 中，尋找甲基化程度與某個表型是否具有統計關聯。

本研究的表型是血液中的 adiponectin 或 leptin 濃度。

作者在每個 cohort 進行線性迴歸，再使用 fixed-effects meta-analysis 合併結果。

模型調整的因素包括年齡、性別、血球組成及技術因素；另以 BMI、吸菸狀態及更細的血球比例進行敏感度分析。

統計顯著性主要以 FDR-adjusted p < 0.05 判定。

為什麼要調整 BMI？

因為肥胖本身會影響 adipokine 濃度及 DNA methylation。如果不考慮 BMI，可能找出許多只是反映肥胖程度的位點，而不是 adipokine 相對獨立的相關訊號。

### 4. eQTM：甲基化與基因表現的關係

Expression quantitative trait methylation

EWAS 只能知道某個 CpG 與 adipokine 濃度相關，並不能直接知道該 CpG 是否影響基因表現。

因此，作者使用 BIOS consortium 的資料：

BIOS：n = 3,152

分析相關 CpG sites 附近 ±100 kb 內的基因表現。

例如，若某個 CpG 的甲基化程度越高、附近基因表現越低，就可以提供甲基化參與轉錄調控的支持證據。

但要注意，eQTM 是甲基化與表現的相關性分析，並不是直接基因功能實驗。

### 5. Chromatin state 與 transcription factor 分析

作者利用既有表觀基因體資料，判斷相關 CpG 是否落在：

- Enhancer、活躍轉錄區域或其他 chromatin states。
    
- 可能的 transcription factor binding sites。
    
- 與代謝調控相關的基因區域。
    

使用的資料與工具包括 Roadmap Epigenomics、HOMER 及 pathway enrichment 分析。

這些分析有助於從大量 CpG 中，篩選可能具有生物功能的候選位點。

### 6. Mendelian randomization（MR）：整篇最難的方法

作者使用 bidirectional two-sample MR（雙向雙樣本孟德爾隨機化）。

其基本概念是利用與甲基化程度或 adipokine 濃度有關的遺傳變異（SNPs）作為工具變數，進行因果方向的統計推論。

例如：

假設要研究 DNA methylation 是否影響 adiponectin

SNP（mQTL）

與特定 CpG 甲基化程度有關的遺傳變異

DNA methylation

Adiponectin concentration

這是 MR 欲評估的假設因果方向，並非在實驗中直接操縱 SNP 或甲基化。

作者同時分析反向可能性，也就是 adiponectin 是否影響 DNA methylation。

MR 依賴工具變數相關性、獨立性，以及沒有違反排除限制的水平多效性等假設。所以即使 MR 支持某個方向，也不能直接視為已由細胞實驗證明。

## 三、Results｜結果

這篇共有 6 組主要 Figures。整體研究邏輯可以分成三階段：

第一階段： 找到與 adiponectin、leptin 有關的甲基化位點。

第二階段： 確認這些位點是否具有基因調控與脂質代謝相關功能。

第三階段： 利用 MR 分析甲基化是否可能位於脂肪激素與代謝疾病的上游。

### Result 1｜Adiponectin 和 leptin 具有不同的 DNA methylation signatures

Figure 1–2：EWAS 與敏感度分析

作者首先分析血清 adiponectin、leptin 濃度與血液 CpG 甲基化程度的關係。

初步 EWAS 結果找到：

||Adiponectin|Leptin|
|---|---|---|
|初步顯著 CpG sites|73|621|
|經敏感度分析後|73|211|
|不同基因組位點（loci）|65|203|

其中，leptin 原先有 621 個顯著 CpG，但在額外調整 BMI 後，有 401 個位點不再顯著。最終作者保留 211 個與 leptin 較穩定相關的 CpG sites。

Figure 1：敏感度分析

作者比較調整吸菸、血球細胞比例及 BMI 前後的 EWAS effect sizes，確認哪些 CpG 的相關性較穩定。

Figure 2：Manhattan plots

展示 adiponectin 與 leptin 相關 CpG sites 在不同染色體上的分布，以及統計顯著程度。

這組結果代表什麼？

Adiponectin 和 leptin 都具有相關的 DNA methylation signatures，但 leptin 的許多訊號與 BMI 有較密切關係。

這不代表 leptin 的甲基化調控比較不重要，而是說，在這組資料中，有相當多 leptin–DNA methylation 關聯可能同時反映肥胖程度。

### Result 2｜Adipokine 相關甲基化位點，也與代謝疾病有關

Figure 3：Adipokine-associated methylation and metabolic health

作者將 adiponectin 和 leptin 的相關位點與既有 EWAS 結果比較，評估它們是否也與其他代謝指標有關。

主要發現：

- Adiponectin 的 73 個 CpG 中，65 個曾與至少一項其他表型相關。
    
- Leptin 的 211 個 CpG 中，145 個曾與其他表型相關。
    
- 兩種 adipokines 共有 10 個重疊的 CpG sites。
    
- 在具有顯著關聯的位點中，adiponectin 與 leptin 的 EWAS effect sizes 呈現明顯負相關（R = −0.81）。
    

作者也發現，這些位點與 BMI、triglycerides、HDL-cholesterol、fasting insulin、blood pressure 及第二型糖尿病等表型具有富集關係。

這組結果的意義：

Adiponectin 和 leptin 相關的甲基化訊號不只是與單一脂肪激素濃度相關，也與較廣泛的心血管代謝風險有關。

但這些仍然是 EWAS 層級的關聯，不能說某個 CpG 已直接造成第二型糖尿病。

### Result 3｜相關 CpG sites 可能位於具有調控功能的基因組區域

Figure 4A–B：Chromatin states 與 transcription factor binding motifs

作者想知道：

這些 CpG sites 是否只是隨機分布，還是特別集中在具有基因調控功能的區域？

於是使用 Roadmap Epigenomics 和 HOMER 分析。

Figure 4A：Enhancer enrichment

# 24.7%

Adiponectin CpGs 位於 enhancer

# 15.6%

Leptin CpGs 位於 enhancer

# 3.6%

受測 CpGs 的背景比例

與背景位點相比，adipokine 相關 CpG 更容易出現在 enhancer 等活躍調控區域。

Figure 4B：Transcription factor motif enrichment

作者也找到與 BATF、BACH2、AP-1、FOSL2、MAFA 等轉錄因子相關的 motif enrichment。

其中部分轉錄因子參與免疫發炎，另一些與脂肪激素調控有關。

這些分析支持：adipokine 相關 CpG sites 可能具有轉錄調控功能。

但 motif enrichment 並不等於已經在實驗中證明某個轉錄因子直接結合該 CpG 區域。

### Result 4｜DNA methylation 與脂質代謝基因的表現相關

Figure 4C–D：eQTM 與 pathway enrichment

這是整篇與「脂肪代謝」關聯非常直接的一組分析。

作者利用 BIOS consortium 的 3,152 人資料，分析甲基化與附近基因表現的關係。

主要結果：

||Adiponectin|Leptin|
|---|---|---|
|與基因表現顯著相關的 CpGs|35|100|
|對應的基因數量|46|151|

在 1,069 組受測 CpG–gene pairs 中，有 227 組達統計顯著，而且多數呈負相關。

也就是甲基化程度較高時，對應基因表現通常較低；但這不是所有基因區域都遵循的絕對規則。

研究辨識出幾個值得注意的脂質代謝相關基因。

|基因|主要生物功能|
|---|---|
|ABCG1|參與膽固醇及脂質運輸|
|CPT1A|參與長鏈脂肪酸進入粒線體進行 β-oxidation|
|DHCR24|參與膽固醇生合成|
|SREBF1|編碼脂質代謝及生合成相關轉錄因子|

Pathway enrichment 也顯示 cholesterol metabolism、lipid metabolism，以及與 AMPK、mTORC1 有關的調控路徑。

這組結果的重點是：DNA 甲基化與脂肪激素之間的關聯，可能涉及脂質運輸、合成和代謝相關基因。

但要特別注意，這些 eQTM 主要是來自血液資料，不能直接當成作者已在脂肪細胞中證明 CPT1A、ABCG1 等基因受到甲基化調控。

### Result 5｜MR 指出兩個可能調控 adiponectin 的重要 CpG sites

Figure 5：Bidirectional Mendelian randomization 與 triangulation analysis

這是整篇統計與因果推論最重要的結果。

作者想分辨兩個可能方向：

- DNA methylation → Adiponectin / leptin。
    
- Adiponectin / leptin → DNA methylation。
    

結果發現，沒有足夠證據支持 adiponectin 或 leptin 濃度是這些 DNA 甲基化變化的主要原因。

反向分析則找到兩個值得注意的 CpG sites，其 MR 結果支持 methylation 可能影響 adiponectin 濃度。

CpG 1：cg11851174

相關基因

SREBF1

位於與 SREBF1 相關的調控區域；甲基化程度與 SREBF1 表現呈負相關，且 MR 支持其可能影響 serum adiponectin。

CpG 2：cg02235049

相關基因

ADIPOQ

與編碼 adiponectin 的 ADIPOQ 有關；甲基化與 ADIPOQ 表現呈負相關，MR 也支持其可能影響 serum adiponectin。

此外，作者進行 triangulation analysis，比較透過假設因果途徑預測的遺傳效應，以及實際觀察到的效應。

對 adiponectin，兩者具有顯著正相關（R = 0.335，p = 0.030）；對 leptin 則沒有觀察到相同支持。

因此，作者將研究焦點逐漸收斂到 adiponectin，而不是 leptin。

### Result 6｜兩個重要 CpG 位點可能連結 adiponectin 與代謝疾病

Figure 6：Combined evidence for cg11851174 and cg02235049

這是我認為你準備報告時最需要仔細理解的一張 Figure。

作者將 EWAS、eQTM、chromatin annotation、MR 及既有文獻的證據整合，提出兩條可能的調控路徑。

#### 路徑 A：SREBF1

cg11851174 methylation ↑

SREBF1 expression ↓

Adiponectin ↓

Metabolic risk ↑

此圖是研究證據支持的假設路徑，並非作者直接完成每一段的細胞機制驗證。

研究顯示，cg11851174 methylation 與 SREBF1 expression 呈負相關。

MR 結果也支持該位點的甲基化可能與 HDL 下降、fasting insulin 上升及第二型糖尿病風險增加有關。

作者因此提出，SREBF1 相關甲基化調控可能連結脂質代謝、adiponectin 與疾病風險。

但 Discussion 也提出另一種解釋：SREBF1 可能先影響免疫細胞功能與脂肪組織發炎，再間接改變 adiponectin 分泌。因此，不能將圖中路徑視為唯一的直接機制。

#### 路徑 B：ADIPOQ

cg02235049 methylation ↑

ADIPOQ expression ↓

Adiponectin ↓

Triglycerides ↑

這個位點比較有趣，因為 ADIPOQ 本身就是編碼 adiponectin 的基因。

作者利用公開的 SGBS 脂肪前驅細胞分化資料（n=38），分析 cg02235049 的甲基化與 ADIPOQ 表現。

結果呈現：

# −0.36

相關係數 R

p = 0.029

cg02235049 methylation 與 ADIPOQ expression 顯著負相關。

另外，MR 支持這個位點的 methylation 可能降低 adiponectin，並增加 triglyceride levels。

不過這裡仍是公開資料的相關分析與 MR 推論，不是作者直接使用 dCas9-DNMT 或 dCas9-TET 改變該 CpG 後測得的結果。

### Results 的整體結論

這篇最重要的不是找到很多 CpG sites，而是：

作者先從數十萬個 CpG 位點中找出與 adipokines 有關的訊號，再利用基因表現、染色質資訊與 MR，將候選位點縮小至 SREBF1 與 ADIPOQ 相關的兩個 CpG。

這兩個位點可能連結 DNA methylation、adiponectin 分泌、脂質代謝與第二型糖尿病風險。

## 四、Discussion｜討論

### 1. DNA methylation 可能參與 adiponectin 的上游調控

作者認為，DNA methylation 不一定只是代謝疾病發生後產生的變化。

透過 bidirectional MR，研究發現 cg11851174 和 cg02235049 的甲基化可能位於 adiponectin 調控的上游。

這是整篇最重要的新發現。

但是作者並未宣稱所有與 adipokines 相關的 CpG 都具有因果作用，也沒有在 MR 中找到 leptin 的明確因果關係。

### 2. DNA methylation 與脂質代謝有密切關聯

研究辨識出 ABCG1、CPT1A、DHCR24、SREBF1 等脂質代謝相關基因，支持 DNA methylation 可能涉及脂質運輸、氧化與生合成的調控網路。

但這些基因並不是全部經由實驗證明受到特定 CpG 的直接調控。

作者主要建立的是 甲基化、基因表現與脂質代謝相關表型之間的整合證據。

### 3. 血液甲基化能否反映脂肪組織的功能？

這是這篇最值得討論的生物學問題。

作者認為，即使研究使用血液 DNA methylation，也可能找到具有脂肪組織生物學意義的訊號。

例如 cg02235049 在血液 PBMC 的參考表觀基因體中位於較不活躍的染色質區域，但在脂肪細胞中可能具有 enhancer 調控功能。

這也說明 DNA methylation 的作用具有組織特異性。

然而，血液中的 CpG 與脂肪細胞真正的調控位點之間是否具有一致的機制，仍需要進一步驗證。

### 4. MR 的因果推論仍然有限制

雖然 MR 能增強研究對因果方向的判斷，但它仍有前提和限制。

例如：

- SNP 可能透過其他路徑影響研究結果，產生 horizontal pleiotropy。
    
- 某些 CpG 只有少量可用的獨立 mQTL 工具變數。
    
- 並非所有候選 CpG 都有足夠的遺傳資料進行 MR。
    
- 研究資料集中仍存在部分樣本重疊。
    

因此，MR 支持的因果方向應視為具有統計支持的因果假說，而非等同於基因編輯實驗的因果證明。

### 5. 研究限制

作者在 Discussion 中提出了幾個重要限制，另外也能從研究設計辨識一些方法學問題。

|研究限制|對結果解讀的影響|
|---|---|
|主要使用血液 DNA methylation|無法直接確認所有位點在脂肪細胞中的功能|
|脂肪細胞的功能性驗證有限|缺少直接的 methylation editing 實驗|
|MR 工具變數數量少|因果方向估計可能不穩定或缺乏統計能力|
|主要為歐洲族群|不確定是否可推廣到其他族群|
|未進行性別分層分析|無法充分評估甲基化與 adipokines 的性別差異|
|吸菸資料不完整|主分析無法全面調整吸菸，只能以敏感度分析補充|

其中，我認為最值得你報告時強調的是：

作者把 DNA methylation 與疾病風險建立了統計上的因果方向，但沒有直接證明特定甲基化改變會造成脂肪細胞分泌 adiponectin 的變化。

這正是這篇和 ESR1、TET3 最關鍵的差異。

### 6. 這篇的未來研究方向

依據作者 Discussion，未來可針對重要 CpG 位點進行進一步的功能性研究。

例如，在脂肪細胞中定點操縱 cg02235049 的 methylation，確認 ADIPOQ expression 與 adiponectin secretion 是否受到影響；或利用 macrophage–adipocyte 共培養系統，研究 SREBF1 相關甲基化與免疫發炎、adiponectin 分泌之間的關係。

這些是作者提出或延伸自其研究限制的未來方向，不是本篇已完成的實驗。

### 7. Discussion 總結

作者主要結論： 大規模 EWAS 結合 functional genomics 與 MR，辨識出與 adipokines 及代謝健康相關的 DNA methylation signatures，並提出 SREBF1 和 ADIPOQ 相關位點可能參與 adiponectin 的上游調控。

我的研究解讀： 這篇的優勢是大型人類資料及多層次生物資訊整合，特別是雙向 MR 與 triangulation 提供了潛在因果方向的證據。最大的不足則是缺少在脂肪細胞中直接操縱甲基化位點的功能實驗。