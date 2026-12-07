[[1-s2.0-S2211124723012081-main.pdf]]

Maintaining healthy adipose tissue is crucial for metabolic health, requiring a deeper understanding of adipocyte development and response to high-calorie diets. This study highlights the importance of TET3 during white adipose tissue (WAT) development and expansion. Selective depletion of Tet3 in adipose precursor cells (APCs) reduces adipogenesis, protects against diet-induced adipose expansion, and enhances whole-body metabolism. Transcriptomic analysis of wild-type and Tet3 knockout (KO) APCs unveiled TET3 target genes, including Pparg and several genes linked to the extracellular matrix, pivotal for adipogenesis and remodeling. DNA methylation profiling and functional studies underscore the importance of DNA demethylation in gene regulation. Remarkably, targeted DNA demethylation at the Pparg promoter restored its transcription. In conclusion, TET3 significantly governs adipogenesis and diet-induced adipose expansion by regulating key target genes in APCs.

## 一、Introduction｜前言

### 1. 脂肪組織對代謝健康的重要性

白色脂肪組織（White adipose tissue, WAT）具有儲存能量、調控脂質代謝及分泌 adipokines 等功能。

當能量攝取過剩時，脂肪組織主要可以透過兩種方式擴張：

| 方式          | 意義              |
| ----------- | --------------- |
| Hypertrophy | 原有脂肪細胞體積增大      |
| Hyperplasia | 產生新的脂肪細胞，增加細胞數量 |

過度的脂肪組織擴張可能伴隨慢性發炎、細胞外基質（ECM）重塑及纖維化。

但另一方面，若脂肪細胞生成嚴重受損，也可能導致脂質無法正常儲存，出現異位脂肪堆積或 lipodystrophy 相關代謝異常。

因此，作者認為有必要理解：哪些分子機制控制脂肪細胞生成，以及脂肪組織在高脂飲食下的重塑？

### 2. Adipogenesis 與 DNA methylation

Adipogenesis 是前驅脂肪細胞分化為成熟脂肪細胞的過程。

PPARγ 是最重要的脂肪細胞分化調控因子之一。

過去研究指出，在脂肪細胞分化過程中，Pparg、Cebpa 等基因的調控區域可能發生 DNA 去甲基化，伴隨相關基因表現上升。

但作者關心的是：

究竟是哪個 DNA 去甲基化調控因子，對脂肪組織內的脂肪細胞生成特別重要？

### 3. 為什麼選擇 TET3？

TET family 包含 TET1、TET2、TET3，能參與 DNA 主動去甲基化過程。

## 5mC

5-methylcytosine

## 5hmC

5-hydroxymethylcytosine

TET 催化的第一步氧化反應，後續還可形成 5fC、5caC 並參與去甲基化。

作者過去的研究發現，TET3 在脂肪細胞分化期間表現增加，因此推測 TET3 可能是重要的 adipogenesis 調控因子。

然而，TET3 在活體脂肪組織發育、飲食誘導的脂肪組織擴張，以及全身代謝功能中的作用，仍需要進一步驗證。

### 4. 研究假說

TET3 活性

目標基因調控區域的 DNA demethylation

Pparg、Cilp 等基因表現調節

Adipogenesis / ECM remodeling

Adipose development 與 metabolic phenotype

作者想證明 TET3 不只是與脂肪分化相關，而是透過 DNA 甲基化調控，實際參與脂肪組織的發育及高脂飲食適應。

## 二、Materials and Methods｜材料與方法

這篇最大的特色是將 基因剔除小鼠、細胞分化、轉錄體、甲基體及功能性去甲基化實驗 結合。

|實驗模型／方法|用途|
|---|---|
|Pdgfra-Cre; Tet3 floxed mice|建立以脂肪前驅細胞為主要研究對象的 Tet3 conditional KO 模型|
|Chow diet / HFD|比較正常與高脂飲食條件下的脂肪組織功能|
|Primary APCs、3T3-L1|評估 TET3 對脂肪分化的影響|
|Tet3 knockdown / overexpression|測試降低或提高 TET3 的效果|
|Oil Red O staining|評估細胞內脂質累積與分化情況|
|5hmC dot blot|分析與 TET 活性有關的 5hmC 變化|
|H&E、脂肪細胞計數|評估脂肪組織形態及細胞數量|
|GTT、ITT、HOMA-IR|評估葡萄糖與胰島素相關代謝表型|
|RNA-seq|尋找 Tet3 KO 後改變的基因|
|WGBS|分析全基因體 DNA 甲基化變化|
|ChIP-qPCR|評估 TET3 與候選基因調控區域的結合|
|Methylation-dependent reporter assay|測試候選區域甲基化對轉錄活性的影響|
|dCas9-TET1|定點調控 Pparg2 promoter 甲基化|
|TET3 catalytic mutant|測試 TET3 催化活性是否為分化所需|

### 方法設計的四個層次

第一層：TET3 有沒有功能？ 透過 Tet3 KO、KD、OE 和 Oil Red O，確認 TET3 是否影響 adipogenesis。

第二層：對脂肪組織及代謝有什麼影響？ 透過正常與高脂飲食小鼠，測量脂肪組織重量、細胞數量、發炎、纖維化及代謝表型。

第三層：TET3 調控哪些基因？ 使用 RNA-seq 找出差異表現基因，再以 WGBS 尋找甲基化改變的區域。

第四層：DNA 去甲基化是不是關鍵機制？ 透過催化活性突變、reporter assay、ChIP-qPCR 與定點去甲基化，進行功能驗證。

## 三、Results｜結果

### Result 1｜TET3 促進脂肪細胞分化

Figure 1：TET3 is necessary for full adipogenesis in vitro and ex vivo

作者首先分析 TET 家族在脂肪前驅細胞分化過程中的表現。

發現 Tet3 隨脂肪分化上升，而 Tet1、Tet2 並未呈現同樣的模式。

之後進行兩組實驗：

實驗 A：Tet3 knockout 的 primary APCs

- Oil Red O 染色下降。
    
- Pparg、Fabp4 等分化相關基因表現下降。
    

實驗 B：3T3-L1 中調節 TET3

- TET3 overexpression 促進 5hmC、脂質累積與分化標記增加。
    
- Tet3 knockdown 則抑制相關表現。
    

結論：TET3 對脂肪細胞分化具有促進作用。

這是整篇後續動物及甲基化實驗的起點。

### Result 2｜Tet3 knockout 減少正常飲食下的脂肪組織量

Figure 2：Reduced adiposity on a chow diet

作者比較正常飲食的 WT 與 Pdgfra-Tet3 KO 小鼠。

主要結果：

- 體重沒有顯著差異。
    
- 全身 fat mass 約降低 22%。
    
- WAT mass 約降低 40%。
    
- 脂肪細胞大小沒有明顯改變。
    
- 脂肪細胞總數下降。
    
- PPARγ 及部分脂肪分化基因表現下降。
    

這表示脂肪組織量減少，主要與細胞生成不足有關，而不只是成熟脂肪細胞縮小。

作者的解讀：TET3 對維持正常脂肪組織的細胞生成能力很重要。

### Result 3｜Tet3 knockout 減少高脂飲食造成的不健康脂肪組織擴張

Figure 3：Protection from unhealthy adipose expansion and remodeling

接著給予 HFD，觀察長期高脂飲食造成的脂肪組織變化。

主要發現：

- Tet3 KO 小鼠的體重及脂肪量增加較少。
    
- 脂肪細胞大小和數量均下降。
    
- 脂肪組織巨噬細胞浸潤及 crown-like structures 減少。
    
- 發炎及纖維化相關基因表現下降。
    
- Hydroxyproline 含量下降，支持纖維化程度減少。
    

這組結果表示 TET3 缺失不只影響分化，也與高脂飲食下的脂肪組織重塑程度有關。

不過，這裡仍無法完全區分：發炎下降是 Tet3 KO 的直接基因調控效果，還是脂肪組織擴張較少所帶來的次級結果。

### Result 4｜Tet3 knockout 改善 HFD 相關代謝異常

Figure 4：Improved whole-body metabolism on HFD

作者進一步確認脂肪組織量下降是否會影響全身代謝健康。

|測量項目|主要結果|
|---|---|
|GTT|KO 小鼠葡萄糖耐受性改善|
|ITT|胰島素注射後的葡萄糖清除動態未呈現一致的顯著差異|
|HOMA-IR|KO 小鼠數值下降|
|Liver H&E|高脂飲食下肝臟脂質堆積較少|
|Hepatic TG|KO 小鼠肝臟三酸甘油酯含量下降|

這裡出現了很有意思的結果：

TET3 缺失減少脂肪細胞生成，卻沒有在這個模型中造成明顯的脂肪組織不足症候群，反而改善部分 HFD 相關代謝表型。

作者後續在 Discussion 中進一步討論這個現象。

### Result 5｜TET3 調控 Pparg 與細胞外基質相關基因

Figure 5：TET3 regulates critical target genes in APCs

作者利用 RNA-seq 比較 WT 與 Tet3 KO 脂肪前驅細胞。

辨識出：

# 176

上調基因

# 153

下調基因

其中，下調基因富集於 ECM remodeling 相關路徑。

作者特別關注：

- Pparg：脂肪細胞分化的核心轉錄因子。
    
- Cilp：與 ECM 相關的候選調控基因。
    
- C1qtnf7：另一個候選甲基化調控目標。
    

此外，添加 recombinant CILP 能促進 3T3-L1 的脂肪分化相關表現。

結論：TET3 可能透過調節 PPARγ 與 ECM 相關基因，共同影響脂肪細胞生成及組織重塑。

但要注意，Pparg 在 RNA-seq 中未達作者設定的差異表現門檻，後續 qPCR 則支持其表現下降。這是報告 Figure 5 時值得清楚交代的細節。

### Result 6｜DNA 去甲基化是 TET3 調控脂肪分化的重要機制

Figure 6：整篇最關鍵的表觀遺傳實驗

這組結果可以拆成四個部分理解。

#### A. TET3 缺失後，DNA 甲基化發生什麼變化？

WGBS 發現 Tet3 KO APCs 相對 WT 出現：

# 1,811

Hyper-DMRs

# 9

Hypo-DMRs

失去 TET3 後，DNA 高甲基化區域明顯增加，符合 TET3 參與去甲基化的預期。

作者也發現，153 個下調基因中，有 50 個與附近的 hyper-DMRs 相關。

#### B. 這些甲基化區域真的能調節轉錄嗎？

作者利用 methylation-dependent reporter assay，比較候選區域在甲基化及未甲基化狀態下的轉錄活性。

結果顯示 Pparg、Cilp、C1qtnf7 的候選區域甲基化後，reporter 活性下降。

另外，TET3 ChIP-qPCR 支持 TET3 與這些候選區域具有結合關係。

因此，WGBS 找出的區域不只是基因體上的甲基化差異，也具有調控轉錄的功能證據。

#### C. TET3 的催化活性是否必要？

作者比較具有正常催化活性的 TET3 與 catalytic-dead mutant。

實驗發現具有催化活性的 TET3 能促進脂肪分化，而催化失活的版本無法產生相同效果。

在 Tet3 knockdown 細胞中，重新表現正常 TET3 可以恢復部分分化能力，催化失活版本則不行。

這些證據支持 TET3 的催化功能是其促進脂肪分化的重要條件。

#### D. 直接調控 Pparg2 promoter 會怎樣？

作者使用 dCas9-TET1 catalytic domain，將去甲基化作用導向 Pparg2 promoter。

結果發現：

- 目標區域的 DNA 甲基化下降。
    
- Pparg2 表現顯著增加。
    
- Tet3 knockdown 細胞的部分脂肪分化相關基因表現可得到改善。
    

這對建立 Pparg2 甲基化調控與脂肪分化的功能關係非常重要。

但定點編輯使用的是 TET1 catalytic domain，且主要在細胞層級進行，因此不能直接說「已證明 TET3 對 Pparg2 的體內作用全部經由單一 CpG 區域完成」。

## 四、Discussion｜討論

### 1. TET3 是重要的脂肪生成表觀遺傳調控因子

作者認為，TET3 參與脂肪前驅細胞的 DNA 去甲基化，調節與 adipogenesis 及 ECM remodeling 相關的基因表現。

這些改變進一步影響脂肪組織發育及高脂飲食下的組織擴張。

作者整合了基因剔除、轉錄體、甲基體與功能驗證，提供 TET3 參與這些過程的證據。

### 2. 為什麼降低脂肪分化，反而改善代謝？

這是我認為全篇最值得討論的部分。

通常如果脂肪組織無法充分儲存脂質，可能造成肝臟及其他器官異位脂肪堆積，導致代謝惡化。

但 Tet3 KO 並沒有完全阻斷 adipogenesis，而是造成部分下降。

作者提出，這可能與 PPARγ 表現適度降低，以及脂肪組織較少發生過度擴張、纖維化及發炎有關。

不過，作者並沒有證明 PPARγ 是所有代謝改善的唯一原因，因此仍需保留 ECM 與其他調控途徑的可能性。

### 3. ECM remodeling 可能參與 TET3 的生理作用

作者認為 TET3 除了調節 PPARγ，也可能透過 ECM 相關基因影響脂肪組織的形成與適應。

例如 Cilp 的變化與脂肪分化相關，而 Tet3 KO 的脂肪組織中也觀察到較少的纖維化表現。

但是 CILP 的功能性驗證主要在細胞層次，尚不足以直接證明它是 KO 小鼠整體代謝改善的主要原因。

### 4. 研究限制與值得質疑的地方

|限制|為什麼重要？|
|---|---|
|許多 hyper-DMRs 並未對應下調基因|不能把所有甲基化改變都視為直接的轉錄調控|
|尚缺少完整的 TET3 ChIP-seq|無法在全基因體層級直接確認所有 TET3 結合位點|
|Pdgfra-Cre 並非只存在於單一脂肪前驅細胞族群|需考慮其他 PDGFRα 陽性細胞的貢獻|
|代謝表型可能受脂肪量下降影響|不能確定所有代謝改善皆來自直接的表觀遺傳調控|
|CILP 體內功能尚未充分驗證|難以完全建立 CILP 對代謝表型的因果貢獻|
|傳統 WGBS 無法直接區分 5mC、5hmC|無法只依 WGBS 完整判定 TET3 的氧化中間產物|

其中，大量 hyper-DMRs 未與基因下調建立明確關聯，也是作者在原文 Limitations of the study 中直接提出的限制。

### 5. TET3 論文總結

作者主要結論： TET3 透過 DNA 甲基化相關調控，促進脂肪細胞分化，並參與脂肪組織的正常發育和飲食誘導的重塑。

我的研究解讀： 這篇能將表觀遺傳調控與脂肪細胞分化、脂肪組織發育以及全身代謝連結起來。它的優勢是分子機制與生理表型都很完整，但部分基因體甲基化變化的直接功能，仍需要更多驗證。

# 五、兩篇整理完後，應該怎麼選？

|評估項目|ESR1|TET3|
|---|---|---|
|前言核心|肥胖發炎、胰島素阻抗|脂肪生成、組織擴張|
|主要甲基化方向|Promoter 高甲基化|DNA 去甲基化|
|研究中心|DNMT1–ESR1|TET3–PPARγ / ECM|
|方法特色|RRBS、ChIP、DNMT1 KO、dCas9 編輯|WGBS、TET3 KO、催化突變、dCas9 編輯|
|最重要 Figure|Fig. 1、2、4、9、10|Fig. 1、4、5、6|
|討論最精彩之處|甲基化如何影響發炎及胰島素阻抗|脂肪生成減少為何伴隨代謝改善|
|30–40 分鐘報告|實驗多，需要取捨|故事較集中，較容易完整呈現|