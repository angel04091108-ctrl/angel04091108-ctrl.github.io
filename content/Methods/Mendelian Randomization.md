---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# Single Nucleotide Polymorphism, SNP
- 人與人之間某個 DNA 鹼基位置的遺傳差異
- 假設人類基因組的某個位置，有些人的 DNA 是 A，有些人是 G，因為人通常有兩套染色體，所以這個位置可能出現AA、AG 和 GG
- 如果我們把 G 當作 effect allele（效應等位基因），那麼 G 的數量就如下表，此數量也就是 allele dosage（等位基因劑量），常作為 X，進行統計分析
  
  > [!table-both]
> | 基因型 | G 的數量 |
> |:---:|:---:|
> | AA | 0 |
> | AG | 1 |
> | GG | 2 |


# Methylation Quantitative Trait Locus, mQTL
- 與 CpG 甲基化程度相關的遺傳變異
- 假設某個 SNP 的 G 數量，與甲基化程度有關，如下表
  
  > [!table-both]
> | 基因型 | G 數量 | 平均甲基化 β value |
> |:---:|:---:|:---:|
> | AA | 0 | 0.40 |
> | AG | 1 | 0.50 |
> | GG | 2 | 0.60 |
	- 每多一個 G
	  $$
	  \Delta\text{Methylation}=+0.10
	  $$
  - 如果這種 SNP 與 CpG 甲基化的關聯有統計證據支持，就可能被視為該 CpG 的 mQTL，但不是所有 SNP 都是 mQTL，也不是所有 mQTL 都適合當作 MR 工具變數


# Bidirectional Two-Sample Mendelian Randomization, 2SMR , 雙向兩樣本孟德爾隨機化
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- 如果某個遺傳變異會影響甲基化，而這個變異也與 Adiponectin 有關，我們可以利用兩組關聯來推論甲基化對 Adiponectin 的可能效應
	  <br>
	  > [!flow] SNP（遺傳工具變數）

		> [!flow] CpG Methylation（暴露 X）

		> [!flow|end] Adiponectin（結果 Y）

		> <span style="color: #777777; font-size: 0.9em;">這是 MR 希望檢驗的因果路徑。箭頭是研究假設，不代表已證實。</span>
	- SNP 不能直接或透過其他路徑影響 Adiponectin，否則就可能違反 MR 的假設
- MR 的 3 個假設
	1. Relevance（相關性）
		- SNP 必須與我們想研究的目標有關
		- 如果
		  $$
		  G=\text{SNP}\\\\
		  X=\text{CpG methylation}
		  $$
		- 那我們需要的相關性就是
		  $$
		  G\rightarrow X
		  $$
		- 比如上述例子中 SNP 的 G 等位基因每增加一個，CpG 甲基化平均增加 0.10
		- 如果 SNP 幾乎不影響甲基化，就會成為 weak instrument（弱工具變數），可能使 MR 結果不穩定或產生偏差
	2. Independence（獨立性）
		- SNP 不應與同時影響甲基化和 Adiponectin 的因素有關聯
		- 比如 BMI 會同時影響 DNA methylation 和 Adiponectin，那就會希望 SNP 和 BMI 間沒有其他有影響的關聯
	3. Exclusion restriction（排除限制）
		- SNP 對 Adiponectin 的作用，必須透過我們正在研究的 CpG methylation，而不是透過其他獨立路徑
		  <br>
		  > [!flow|box] 理想情況
> <div style="display:grid; grid-template-columns:1fr auto 1fr auto 1fr; align-items:center; gap:10px; margin:12px 0 20px;">
>   <div style="background:#eeeeee; border-radius:9px; padding:14px 8px; text-align:center;">SNP</div>
>   <div style="font-size:22px; color:#666;">→</div>
>   <div style="background:#eeeeee; border-radius:9px; padding:14px 8px; text-align:center;">Methylation</div>
>   <div style="font-size:22px; color:#666;">→</div>
>   <div style="background:#eeeeee; border-radius:9px; padding:14px 8px; text-align:center;">Adiponectin</div>
> </div>

			> [!flow|box] 可能違反假設的情況
> <div style="background:#eeeeee; border-radius:9px; padding:14px; text-align:center; font-size:1.15em;">SNP</div>
> <div style="display:grid; grid-template-columns:1fr 1fr; text-align:center; color:#666; font-size:22px; margin:8px 0;"> 
>   <span>↙</span><span>↘</span>
> </div>
> <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
>   <div style="background:#eeeeee; border-radius:9px; padding:14px 8px; text-align:center;">Methylation</div>
>   <div style="background:#eeeeee; border-radius:9px; padding:14px 8px; text-align:center;">其他生物學路徑</div>
> </div>
> <div style="display:grid; grid-template-columns:1fr 1fr; text-align:center; color:#666; font-size:22px; margin:8px 0;">
>   <span>↘</span><span>↙</span>
> </div>
> <div style="background:#eeeeee; border-radius:9px; padding:14px; text-align:center; font-size:1.15em;">Adiponectin</div>
>
> <span style="color:#777777; font-size:0.9em;">這是假設違反的概念示意：SNP 可能繞過目標甲基化位點，經由其他路徑影響結果。</span>
		- Horizontal pleiotropy（水平多效性）
			- 沒有按照預想的情況進行，而是透過另一條路徑影響結果的情況
			- 比如 SNP 可能同時影響某個 CpG 的甲基化，以及附近基因的轉錄活動，如果 Adiponectin 的變化其實是 SNP 透過其他轉錄調控機制產生的，我們就不能把全部效果歸因於甲基化
# Two-Sample MR
1. Sample 1 | mQTL 資料
	- 從 GoDMC（Genetics of DNA Methylation Consortium） 取得 mQTL 資料
	- 假設得到以下資料
	  
	  |  SNP  | 對 CpG methylation 的效應 |
	  |:-----:|:-------------------------:|
	  | SNP-A |           +0.10           |
	  - 這筆資料代表每增加一個 effect allele，甲基化程度平均改變多少，並將其稱為
		$$
		\beta_{GX}\\\\
		G = genetic\ variant\\\\
		X = exposure=methylation
		$$
1. Sample 2 | GWAS 資料
	- 從大型 Adiponectin GWAS 取得資料
	- 假設得到以下資料
	  
	  |  SNP  | 對 Adiponectin 的效應 |
	  |:-----:|:---------------------:|
	  | SNP-A |         -0.04         |
	  - 這筆資料代表每增加一個 effect allele，Adiponectin 的測量結果平均改變多少，並將其稱為
		$$   
		\beta_{GY}\\\\
		G = genetic\ variant\\\\
		X = outcome=Adiponectin
		$$
- Harmonisation
	- mQTL 資料報告 G 等位基因的作用，每多一個 G，甲基化會 +0.10
	- GWAS 資料報告 A 等位基因的作用，每多一個 A，Adiponectin 會 -0.04
	- 如果 G 和 A 是同一 SNP 的相對等位基因，其中一個資料就可能需要轉換，將GWAS 資料庫變成每多一個 G 會增加 +0.04，這樣才能確保 β<sub>GX</sub> 和  β<sub>GY</sub>  對應同一個 effect allele，否則可能得到錯誤的因果效應方向
- Two sample  MR 的「Two sample」，是指這 2 組 SNP - exposure 和 SNP  - outcome的關聯，分別取自兩組研究資料，不一定代表兩組資料中的受試者完全沒有重疊
- MR 計算 | Wald Ratio
	- 目的是想知道這個 SNP 對 Adiponectin 的關聯，有多少可以換算成每單位甲基化的效應
	- 假設已知 
		- β<sub>GX</sub> = +0.10
		- β<sub>GY</sub> = -0.04
	- Wald ratio 公式
	  $$
	 \beta_{MR}=\frac{\beta_{GY}}{\beta_{GX}} = \frac{-0.04}{+0.10}=-0.40
	  $$
	  - 代表 SNP 的甲基化每增加 1 單位，Adiponectin 結果估計變化為 −0.40
	  - 但 CpG methylation β value 介於 0–1 之間，增加整整 1 單位並不常見，因此也可以換算成增加 0.1 單位
	    $$
	    -0.40\times0.1=-0.04
	    $$
		- 也就是甲基化增加 10 個百分點，對應 Adiponectin 結果尺度上的估計變化為 −0.04
		- 負號表示在這個例子中，工具變數所支持的方向是甲基化增加，Adiponectin 傾向下降
	- Wald Ratio SE 計算
		- 假設已知
			- β<sub>GX</sub> = +0.10
			- β<sub>GY</sub> = -0.04
			- SE<sub>GY</sub> = 0.01
		- 在把 β<sub>GX</sub> 視為估計得相當精確的狀況下，公式簡化成以下
		  $$
		  SE_{MR}\approx\frac{SE_{GY}}{|\beta_{GX}|}\approx\frac{0.01}{0.10}=0.10
		  $$
	  - 進一步計算 Z
		$$
		Z=\frac{\beta_{MR}}{SE_{MR}}=\frac{-0.40}{0.10}=-4		    $$
		- 使用標準常態分布進行雙尾檢定
		  $$
		  p=2P(Z\leq-4)\approx 0.000063
		  $$
	  - 如果是完整版的 Delta method 且假設兩項效應估計獨立，公式如下
	    $$
	    SE_{MR} = \sqrt{\frac{SE_{GY}^2}{\beta_{GX}^2} + \frac{\beta_{GY}^2 \cdot SE_{GX}^2}{\beta_{GX}^4}}
	    $$
- Inverse Variance Weighted（IVW）
	- 目的是統計不只 1 個 SNP 的結果
	- 權重公式如下
	  $$
	  w_i=\frac{1}{SE^2_i}
	  $$
  - IVW 加權平均公式如下
	$$
	\beta_{IVW} = \frac{\sum w_i \beta_{MR,i}}{\sum w_i}
	$$
	- IVW SE 公式如下
	  $$
	  SE_{IVW}=\sqrt{\frac{1}{\sum w_i}}
	  $$
	- 假設有兩個獨立 SNP，如下表
	  
		> [!table-both]
> |  | $\beta_{GX}$ | $\beta_{GY}$ | $SE_{GY}$ |
> |:---:|:---:|:---:|:---:|
> | SNP-A | +0.10 | −0.04 | 0.01 |
> | SNP-B | +0.20 | −0.06 | 0.02 |
	1. 分別計算 Wald Ratio
	   $$
	\beta_{MR,A}=\frac{-0.04}{0.10}=-0.40\\\\
	\beta_{MR,B}=\frac{-0.06}{0.20}=-0.30
	$$
	2. 計算每個 SNP 的 SE
	   $$
	SE_A=\frac{0.01}{0.10}=0.10\\\\
	SE_B=\frac{0.02}{0.20}=0.10
	$$
	3. 計算權重
	   $$
	w_A=\frac{1}{SE^2_i}=\frac{1}{0.10^2}=100\\\\
	w_B=\frac{1}{SE^2_i}=\frac{1}{0.10^2}=100
	$$
	4. 計算 IVW 加權平均
	   $$
	\begin{aligned}
	\beta_{IVW} &= \frac{\sum w_i \beta_{MR,i}}{\sum w_i}\\\\
	&=\frac{100(-0.40)+100(-0.30)}{100+100}\\\\
	&=\frac{-40-30}{200}\\\\
	&=-0.35
	\end{aligned} 
	$$
	5. 計算 IVW 的 SE
	   $$
	\begin{aligned}
	SE_{IVW}&=\sqrt{\frac{1}{\sum w_i}}\\\\
	&=\sqrt{\frac{1}{100+100}}\\\\
	&=\sqrt{\frac{1}{200}}\\\\
	&\approx0.0707
	\end{aligned}
	$$
	6. 計算 Z 和 p value
	   $$
	Z=\frac{\beta_{MR}}{SE_{MR}}=\frac{-0.35}{0.0707}\approx-4.95   \\\\
	p\approx7.4\times10^{-7}
	$$
	- 最終結果如下表
  
	  > [!table-both]
> | | 效應估計 | SE |
> |:---:|:---:|:---:|
> | SNP-A | −0.40 | 0.10 |
> | SNP-B | −0.30 | 0.10 |
> | IVW 整合 | −0.35 | 0.0707 |
	- 真實 MR 的 IVW 不只是簡單平均 Wald ratios。它通常可表示成以 SNP–結果效應對 SNP–暴露效應進行加權、通過原點的迴歸；不同的誤差模型與異質性設定也可能影響 SE
	- 而且，IVW 不能修正本身違反工具變數假設的 SNP
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- 作者對於「CpG methylation → Adiponectin／Leptin」方向，使用 GoDMC 的 cis-mQTL，且每個可以分析的 CpG，有 1–4 個獨立 SNP 工具變數，所以作者 2 種方法都採用
	  
	  > [!table-both]
> | SNP 數量 | 作者採用的方法 |
> |:---:|:---:|
> | 1 個 | Wald ratio |
> | 多個獨立 SNP | IVW |
	- 作者使用的主要 R 工具是 TwoSampleMR，並且對 p value 進行 FDR 校正，以 5% 作為顯著性標準
	- 作者特別使用 cis-mQTL 是因為_cis_ 通常指位於目標 CpG 附近的遺傳變異，這些 SNP 更可能與局部甲基化調控有關，有時可以降低部分複雜生物學路徑的問題，但cis-mQTL 也不保證沒有水平多效性，因為附近的 SNP 也可能直接影響基因表現或其他分子性狀
	- 作者想知道因果方向，所以做 Bidirectional MR
		- 方向 A | Methylation → Adiponectin
		  
		  > [!table-both]
> |  | 在本篇研究中是什麼？ |
> |:---:|:---:|
> | Exposure（X） | CpG methylation |
> | Instrument（G） | 與該 CpG 相關的 cis-mQTL |
> | Outcome（Y） | Adiponectin |
> | 資料來源 | GoDMC + Adiponectin GWAS |
		- 方向 B | Adiponectin → Methylation
		  
		  > [!table-both]
> | 角色 | 在本篇研究中是什麼？ |
> |:---:|:---:|
> | Exposure（X） | Adiponectin |
> | Instrument（G） | 與 Adiponectin 相關的 GWAS SNP |
> | Outcome（Y） | CpG methylation |
> | 資料來源 | Adiponectin GWAS + GoDMC |
	- 最終作者發現沒有足夠證據支持 Adiponectin 或 Leptin 是造成這些甲基化變化的原因，但找到兩個 CpG，其 MR 結果支持甲基化可能影響 Adiponectin
	  <br>
	  > [!flow|box] 作者著重討論的兩個 CpG
>
> **cg02235049 — ADIPOQ**
>
> > [!flow-row]
> > > [!flow|stat] MR effect β
> > > −0.217
> >
> > > [!flow|stat] FDR-adjusted p
> > > $2.1 \times 10^{-12}$
>
> - 研究結果支持 cg02235049 甲基化可能位於 Adiponectin 變化的上游
> - 代表遺傳上預測的甲基化增加，與較低的 Adiponectin 結果值相對應
>
> ---
>
> **cg11851174 — SREBF1**
>
> > [!flow-row]
> > > [!flow|stat] FDR-adjusted p
> > > 0.031
>
> - 同樣支持該位點的甲基化可能影響 Adiponectin，但統計證據不像 cg02235049 那麼強
>
> <span style="color:#777777; font-size:0.9em;">原文 Results 第 138 頁及 Figure 6c–d</span>
	- 作者還用 MR 分析一些代謝疾病
	  
	  > [!table-both]
> | CpG | 代謝性狀 | MR 所支持的方向 | FDR p |
> |:---:|:---:|:---:|:---:|
> | cg11851174 | Type 2 diabetes | 甲基化升高可能提高風險 | $2.39 \times 10^{-5}$ |
> | cg11851174 | Fasting insulin | 甲基化升高可能增加 | $3.84 \times 10^{-3}$ |
> | cg11851174 | HDL cholesterol | 甲基化升高可能降低 | $4.11 \times 10^{-3}$ |
> | cg11851174 | Triglycerides | 甲基化升高可能增加 | $2.94 \times 10^{-2}$ |
> | cg02235049 | Triglycerides | 甲基化升高可能增加 | $2.39 \times 10^{-5}$ |
		- 這也是 Figure 6c–d 為什麼不只畫甲基化、基因表現與 Adiponectin，還連到糖尿病與三酸甘油酯的原因
		- 這些 MR 結果仍不能單獨證明完整的因果，還需要其他分析或功能實驗
	- MR 因果證明的限制
	  
	  > [!table-both]
> | 限制 | 對結果的影響 |
> |:---:|:---:|
> | 部分 CpG 缺乏可用工具變數 | 無法對所有 CpG 進行 MR |
> | 每個 CpG 只有 1–4 個獨立 mQTL | 工具數量少，部分敏感度分析難以進行 |
> | SNP 可能有水平多效性 | 不一定完全透過甲基化影響結果 |
> | 部分暴露與結果資料存在樣本重疊 | 可能影響估計偏差與不確定性 |
> | 不同組織的甲基化功能不同 | 血液 mQTL 訊號不一定代表脂肪細胞的相同機制 |
		- 作者提及因資料不足，42.5% 的 Adiponectin 相關 CpG 與 38.4% 的 Leptin 相關 CpG，無法進行「CpG 甲基化影響脂肪激素」方向的 MR 檢驗
		- 因此沒有顯著 MR 結果，不代表一定沒有因果效應；有顯著 MR 結果，也不代表已經完成機制證明

---

# Summary
> [!flow] Step 1｜選擇 Exposure 與 Outcome
> 例如 Methylation → Adiponectin

> [!flow] Step 2｜尋找工具變數 SNP
> 從 GoDMC 取得 cis-mQTL

> [!flow] Step 3｜取得兩組效應
> βGX：SNP → Methylation
>
> βGY：SNP → Adiponectin

> [!flow] Step 4｜對齊 Effect Allele
> 確保兩個資料集的效應方向一致

> [!flow] Step 5｜計算 MR 效應
> 單一 SNP：Wald Ratio；多個 SNP：IVW

> [!flow] Step 6｜統計檢定
> Effect size → SE → p value → FDR

> [!flow|red end] Step 7｜交換方向，再做一次 MR
> Adiponectin → Methylation
