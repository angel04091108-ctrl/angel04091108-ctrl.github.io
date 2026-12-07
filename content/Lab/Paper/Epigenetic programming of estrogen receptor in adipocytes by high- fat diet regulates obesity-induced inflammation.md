[[173423.2-20251010104932-covered-4fa089109ce452e764bbb8648b44a723.pdf]]

Adipose inflammation plays a key role in obesity-induced metabolic abnormalities. Epigenetic regulation, including DNA methylation, is a molecular link between environmental factors and complex diseases. Here we found that high-fat diet (HFD) feeding induced a dynamic change of DNA methylome in mouse white adipose tissue (WAT) analyzed by reduced representative bisulfite sequencing. Interestingly, DNA methylation at the promoter of estrogen receptor α (Esr1) was significantly increased by HFD, concomitant with a downregulation of Esr1 expression. HFD feeding in mice increased the expression of DNA methyltransferase 1 ( Dnmt1) and Dnmt3a and binding of DNMT1 and DNMT3a to Esr1 promoter in WAT. Mice with adipocyte-specific Dnmt1 deficiency displayed increased Esr1 expression, decreased adipose inflammation, and improved insulin sensitivity upon HFD challenge; mice with adipocyte-specific Dnmt3a deficiency showed a mild metabolic phenotype. Using a modified CRISPR/RNA-guided system to specifically target DNA methylation at the Esr1 promoter in WAT, we found that reducing DNA methylation at Esr1 promoter increased Esr1 expression, decreased adipose inflammation, and improved insulin sensitivity in HFD-challenged mice. Our study demonstrated that DNA methylation at Esr1 promoter played an important role in regulating adipose inflammation, which may contribute to obesity-induced insulin resistance.

## 一、Introduction｜前言

### 1. 肥胖與脂肪組織慢性發炎

脂肪組織不只是儲存三酸甘油酯的器官，也具有內分泌與免疫調控功能。

長期高脂飲食（High-fat diet, HFD）及肥胖可能導致脂肪組織發生慢性低度發炎，包括促發炎細胞激素表現上升，以及巨噬細胞在脂肪組織內累積。

這些現象與 insulin resistance（胰島素阻抗）及第二型糖尿病的發展有關。

研究背景的關鍵問題：為什麼高脂飲食會使脂肪細胞的促發炎基因表現增加？

### 2. DNA methylation 可能連結飲食與基因表現

DNA methylation 是重要的表觀遺傳調控機制之一。

在許多基因中，promoter 區域的 DNA 高甲基化與轉錄活性下降有關。主要參與的酵素包括：

- DNMT1：主要負責維持 DNA 甲基化，但在部分情況也可能參與新的甲基化建立。
    
- DNMT3A / DNMT3B：主要參與 de novo DNA methylation。
    
- TET family：參與 5mC 氧化與 DNA 去甲基化過程。
    

作者推測，高脂飲食可能改變脂肪組織的 DNA methylation pattern，進而調節發炎相關基因的表現。

### 3. 為什麼研究 ESR1？

Esr1 編碼 estrogen receptor α（ERα），是一種參與代謝、免疫及發炎調控的核受體。

既有研究指出 ESR1 在脂肪細胞中具有抗發炎作用，因此作者選擇 ESR1 作為候選調控基因。

作者想知道：高脂飲食是否透過增加 Esr1 promoter 的甲基化，抑制 ESR1 表現，進而促進脂肪組織發炎？

### 4. 研究假說

High-fat diet
↓
DNMT1 相關的 Esr1 promoter methylation ↑
↓
ESR1 expression ↓
↓
Adipocyte inflammation / macrophage recruitment ↑
↓
Insulin sensitivity ↓

這個假說也決定了作者後續實驗的順序：先觀察甲基化變化，再尋找調控酵素，最後驗證其功能與生理意義。

## 二、Materials and Methods｜材料與方法

這篇使用細胞實驗、基因剔除小鼠、甲基化分析與定點表觀遺傳編輯。

| 實驗模型／方法                   | 用途                                   |
| ------------------------- | ------------------------------------ |
| C57BL/6J 小鼠，LFD / HFD     | 建立飲食誘導的代謝異常模型                        |
| 3T3-L1 adipocytes         | 研究脂肪細胞中的 ESR1 與 DNMT 功能              |
| AD1KO、AD3aKO mice         | 分別測試脂肪細胞 DNMT1、DNMT3A 缺失的影響          |
| RRBS                      | 篩選脂肪組織中 DNA 甲基化改變的區域                 |
| Pyrosequencing            | 測定 Esr1 promoter 特定 CpG sites 的甲基化程度 |
| ChIP assay                | 檢測 DNMT1、DNMT3A 是否結合 Esr1 promoter   |
| Luciferase reporter assay | 測試 promoter 甲基化是否影響轉錄活性              |
| qPCR / Western blot       | 分析 ESR1、DNMT 與發炎相關基因／蛋白              |
| 5-aza-dC                  | 藥理方式抑制 DNA 甲基化                       |
| RNA-seq                   | 分析 DNMT1 缺失引起的轉錄體變化                  |
| FACS / CD68 染色            | 評估脂肪組織免疫細胞浸潤                         |
| GTT / ITT                 | 評估葡萄糖耐受性與胰島素反應                       |
| dCas9-DNMT3A / dCas9-TET1 | 在 Esr1 promoter 進行定點甲基化調控            |

### 方法設計的三個層次

第一層：觀察關聯。 比較高脂飲食與低脂飲食小鼠的 DNA methylation pattern，確認 Esr1 是否出現甲基化變化。

第二層：驗證調控因子。 透過 DNMT1 / DNMT3A knockdown、knockout，以及 ESR1 knockdown 等實驗，確認它們如何影響基因表現與發炎。

第三層：測試功能。 使用 dCas9-DNMT3A / TET1 定點調控 Esr1 promoter，觀察發炎及代謝功能是否改變。

第三層特別重要，因為 DNMT1 會影響很多基因；只有 knockout DNMT1，不能直接證明所有變化都是由 Esr1 promoter 甲基化造成的。


## 三、Results｜結果

### Result 1｜高脂飲食改變脂肪組織的 DNA 甲基化

Figure 1：HFD regulates Esr1 expression via promoter DNA methylation

作者使用 RRBS 分析高脂飲食小鼠的 gonadal white adipose tissue（gWAT）。

主要發現：

- HFD 與 LFD 比較，辨識出 1,630 個 differentially methylated regions（DMRs）。
    
- 在甲基化發生變化的基因中，700 個呈現甲基化增加，211 個呈現減少。
    
- Esr1 promoter 的甲基化增加，伴隨 Esr1 mRNA 表現下降。
    
- Pyrosequencing 支持 Esr1 promoter 特定 CpG sites 的甲基化增加。
    
- 在 luciferase assay 中，未甲基化的 Esr1 promoter 活性高於完全甲基化組。
    

此外，研究使用飽和脂肪酸 palmitate 和 stearate 處理脂肪細胞，發現部分脂肪酸處理也會影響 Esr1 promoter 甲基化與轉錄活性。

這組實驗支持：HFD 相關的 Esr1 高甲基化，可能參與抑制 ESR1 的轉錄。

但此時主要仍是相關性與 promoter reporter 的功能證據，尚未直接證明體內發炎現象是由這個甲基化位點造成。

### Result 2｜DNMT1 是重要的 ESR1 調控因子

Figure 2：DNMT1 mediates HFD-induced increase of DNA methylation at Esr1 promoter

作者接著研究 DNMT1 和 DNMT3A。

主要發現：

- HFD 增加 DNMT1 與 DNMT3A 在 Esr1 promoter 的結合。
    
- HFD 也增加脂肪組織內 Dnmt1、Dnmt3a 的表現。
    
- 在 3T3-L1 脂肪細胞中，降低 DNMT1 可增加 ESR1 表現。
    
- 降低 DNMT3A 則沒有產生一致的 ESR1 上升效果。
    
- Dnmt1-deficient primary adipocytes 也呈現 ESR1 表現增加。
    

因此，雖然 DNMT1 和 DNMT3A 都可能參與甲基化調控，但作者後續更聚焦於 DNMT1。

### Result 3｜降低 DNA 甲基化相關作用可減少脂肪細胞發炎

Figure 3–4

作者使用三種策略：調節 ESR1 表現、使用 DNMT 抑制劑 5-aza-dC，以及降低 DNMT1。

主要發現包括：

- ESR1 knockdown 促進部分促發炎基因表現；ESR1 overexpression 則有相反效果。
    
- 5-aza-dC 處理 HFD 小鼠，可恢復部分 ESR1 表現並降低促發炎基因表現。
    
- Dnmt1-deficient adipocytes 對 palmitate、stearate 和 TNF-α 誘導的發炎反應較弱。
    
- 在 3T3-L1 細胞中，同時降低 ESR1 會削弱 DNMT1 knockdown 帶來的抗發炎效果。
    

最後一項特別重要。

這代表 ESR1 不只是與 DNMT1 的作用同時改變，而是在 DNMT1 相關的發炎調控中扮演重要功能角色。

### Result 4｜脂肪細胞特異性 Dnmt1 knockout 改善部分代謝表型

Figure 5–8

作者建立脂肪細胞特異性 Dnmt1 knockout（AD1KO）小鼠，再給予高脂飲食。

在雌鼠中觀察到：

- 脂肪組織重量及脂肪細胞大小下降，但體重沒有顯著差異。
    
- 能量消耗增加。
    
- GTT 與 ITT 顯示代謝功能改善。
    
- Esr1 表現上升，部分發炎相關基因下降。
    
- 脂肪組織內巨噬細胞與其他免疫細胞浸潤減少。
    
- RNA-seq 顯示 DNMT1 缺失伴隨多個基因及調控途徑的改變。
    

作者也觀察到棕色脂肪產熱及白色脂肪米色化相關標記增加，認為這可能與能量消耗上升有關。

不過，雄性 AD1KO 小鼠的改善幅度明顯較小，並不能直接把雌鼠的結果推廣到所有條件。

### Result 5｜直接調控 Esr1 promoter 影響發炎與代謝功能

Figure 9–10：整篇最重要的功能驗證

Figure 9：細胞層級

dCas9-DNMT3A

將甲基化調控作用導向 Esr1 promoter

巨噬細胞遷移及促發炎反應增加

dCas9-TET1

將去甲基化調控作用導向 Esr1 promoter

巨噬細胞遷移及促發炎反應下降

Figure 10：動物層級

作者在 HFD 小鼠的脂肪組織局部導入 dCas9-TET1 與針對 Esr1 的 sgRNA。

觀察到葡萄糖耐受性與胰島素敏感性改善，Esr1 表現增加，以及促發炎基因與免疫細胞浸潤下降。

Figure 10 最值得讀的是 A、B 的 GTT / ITT，以及 C–E 的基因表現和 FACS 結果。它們將基因層次的調控與全身代謝表型連接起來。

作者的整體結果支持：Esr1 promoter 的 DNA methylation 是脂肪組織發炎及代謝調控的重要參與因素。

## 四、Discussion｜討論

### 1. DNA methylation 是環境影響代謝功能的可能機制

作者將高脂飲食視為環境刺激，認為 DNMT1 參與的甲基化調控可以改變脂肪細胞的基因表現，進而影響發炎反應。

這使 DNA methylation 不再只是肥胖相關的標記，而可能是代謝異常發展過程中的功能性調控因素。

### 2. DNMT1 可能不只具有 maintenance methylation 功能

一般認為 DNMT1 的主要角色是維持細胞分裂後的甲基化模式。

但成熟脂肪細胞的增殖能力有限，因此作者提出，DNMT1 在這個系統中可能也參與新的甲基化調控。

這是作者對 DNMT1 生理功能的延伸解釋，但並非單憑這篇就能全面改寫 DNMT1 的功能分類。

### 3. ESR1 與雌性小鼠的代謝反應

作者注意到 DNMT1 knockout 的保護效果在雌鼠較明顯。

討論中提出，雌激素與 ESR1 訊號可能放大其抗發炎作用；產熱相關表現增加，也可能對代謝改善有所貢獻。

因此，結果不一定全由脂肪組織發炎下降這一條途徑造成。

### 4. 研究限制與值得質疑的地方

這些是我根據原文方法、結果及作者討論整理出的批判重點：

|限制|為什麼重要？|
|---|---|
|RRBS 發現階段將每組 4 隻小鼠的 DNA 混合分析|初始全基因體分析無法充分估計個體間變異|
|DNMT1 具有廣泛調控作用|Knockout 產生的代謝改變不一定全部由 ESR1 解釋|
|Figure 10 每組 n=4|定點調控的動物實驗仍需要更大樣本及獨立驗證|
|雌雄小鼠結果不同|需要進一步確認性別差異的來源|
|DNMT1 knockout 還改變能量消耗|無法把全部代謝改善都歸因於脂肪發炎下降|

另外，作者也特別討論另一項研究曾在脂肪細胞 DNMT1 缺失模型觀察到不同的肥胖表型，並提出小鼠品系、Cre 系統、飲食及實驗條件等可能造成差異。

### 5. ESR1 論文總結

作者主要結論： 高脂飲食相關的 Esr1 promoter 高甲基化，會抑制 ESR1 表現，並參與脂肪組織發炎與胰島素阻抗的調控。

我的研究解讀： 這篇最強的地方是整合 promoter 甲基化、酵素功能、細胞發炎與定點表觀遺傳編輯。它提供相當有力的功能證據，但仍需考慮 DNMT1 的其他作用、性別差異與動物實驗規模。