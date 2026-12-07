---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# Triangulation Analysis 三角驗證分析
- 一種透過結合多種資料來源、研究方法、研究者或理論來交叉比對同一現象的研究與分析策略
- 目的是降低單一視角偏誤、提升結論的可信度與效度
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- 作者透過 MR ，並用 SNP 作為工具變數，想確認是否是 DNA methylation → Adiponectin ?
	- 雖然在 cg02235049 有找到 MR 證據，支持甲基化可能影響 Adiponectin，但這類分析通常只有很少工具的變數，甚至某些 CpG 甚至沒有足夠的 SNP 資料可以進行 MR
	- 因此作者希望再從另一個角度評估如果甲基化真的位於 Adiponectin 變化的上游，那麼 SNP 對 Adiponectin 的實際觀察效應，是否與透過甲基化所預測的效應呈現一致的趨勢？
	- MR 和 Triangulation 的差別
  
	  > [!table-both]
> | | MR | Triangulation |
> |:---:|:---:|:---:|
> | 核心問題 | 遺傳工具支持哪個因果方向？ | 預測的遺傳效應與觀察到的效應是否一致？ |
> | 主要輸入 | SNP–暴露、SNP–結果效應 | 工具變數、EWAS、GWAS、mQTL 的效應 |
> | 統計方法 | Wald ratio、IVW | 效應推算、散布圖、Pearson correlation |
> | 主要輸出 | MR effect、SE、p value | Pearson R、p value |
> | 對應圖表 | MR 結果表、Figure 6 的整合證據 | Figure 5a–d |
	1. Instrumental Variable, IV, 工具變數
		- 本篇主要利用 SNP，像是某個 SNP 會影響 cg02235049 的甲基化程度
	2. Observed effect
		- 遺傳變異與最終結果之間，資料實際估計出來的關聯效應
		- 假設一個 SNP 的效應等位基因每增加一個，Adiponectin 的 log 濃度平均減少 0.02 (這個數值來自 SNP–Adiponectin 的 GWAS 關聯分析)
		  $$\beta_{\text{observed}}=-0.02$$
	3. Predicted effect
		- 假設效果是經由研究中的暴露變數傳遞，我們根據已知關聯，預期 SNP 對結果應該產生什麼效應
		- 比如 SNP 先影響甲基化，甲基化又與 Adiponectin 有關，因此作者嘗試將這兩段資訊連起來，得到預測效應
		  <br>
		  > [!flow] SNP（工具變數）

			> [!flow-row]
> > [!flow] Observed
> > 直接從 SNP–Adiponectin 資料取得效應
>
> > [!flow] Predicted
> > 結合 SNP–甲基化與甲基化相關效應進行推算

			> [!flow|blue end] 比較 Observed 與 Predicted
		- 簡單來說 Observed 是資料實際估計到的關聯效應；Predicted 是利用其他關聯資料推算出來的效應指標
	- Fig 5
	  
	  > [!table-both]
> | Figure | 假設方向 | 想知道什麼？ |
> |:---:|:---:|:---:|
> | 5a | Adiponectin → Methylation | Adiponectin 會不會影響甲基化？ |
> | 5b | Leptin → Methylation | Leptin 會不會影響甲基化？ |
> | 5c | Methylation → Adiponectin | 甲基化會不會影響 Adiponectin？ |
> | 5d | Methylation → Leptin | 甲基化會不會影響 Leptin？ |
		- Fig 5a
			- Step 1 | 取得 SNP 對 Adiponectin 的效應
				- 假設 $\text{SNP}\rightarrow\text{Adiponectin}\rightarrow\text{Methylation}$ 且 
				  $$\beta_{G,A}=+0.20$$
				- 代表log(Adiponectin) 平均增加 0.20 單位，數值來自 Adiponectin GWAS
			- Step 2 | 取得 Adiponectin 與 Methylation 的 EWAS 效應
				- EWAS 的迴歸公式
				  $$
				\text{Methylation} = \beta_0+\beta_{\text{EWAS}}\log(\text{Adiponectin}) +\cdots  
				$$
				- 假設 $\beta_{\text{EWAS}}=-0.03$，代表 log(Adiponectin) 增加 1 單位時，甲基化 β value 平均下降 0.03
			- Step 3 | 計算 Predicted effect
				- 如果 SNP 影響甲基化的路徑真的是經由 Adiponectin，那麼簡化的預測公式如下
				  $$
				\beta_{G,M}^{pred} = \beta_{G,A} \times \beta_{\text{EWAS}}=0.20\times(-0.03)=-0.006
				$$
				- 代表這個 SNP 的效應等位基因每增加一個，甲基化 β value 會下降 0.006
			- Step 4 | 取得 Observed effect
				- 直接從遺傳資料中查詢，這個 SNP 實際上與 CpG methylation 有什麼關聯
				- 假設得到
				  $$
				\beta_{G,M}^{obs} = -0.004
				$$
			- 最終得到
			  
			  > [!table-both]
> | 項目 | 效應 |
> |:---:|:---:|
> | Predicted effect | −0.006 |
> | Observed effect | −0.004 |
				- 兩者都為負數，方向相同，但單一 SNP 的方向一致還不夠，而作者希望知道 Across many CpGs（跨越許多 CpG），預測效應和觀察效應是否具有整體相關性，因此進一步計算 Pearson correlation
			- 作者不是只看單一 SNP，而是使用與脂肪激素有關的多個 SNP，建立帶有權重的 Polygenic Score（PGS，多基因分數）相關效應，並在方法中提到依據 effect allele frequency（EAF，效應等位基因頻率）進行加權，簡單來說就是將多個與 Adiponectin 有關的遺傳訊號整合，評估它們與每個 CpG 甲基化的關聯
		- Fig 5b
			- 假設方向為 $\text{SNP}\rightarrow\text{Leptin}\rightarrow\text{Methylation}$
			- 作者利用 Leptin GWAS 與 EWAS 資料推算 Predicted effect，再與 PGS–CpG 的 Observed effect 比較
		- Fig 5a & 5b 一起確認脂肪激素是否可能是 DNA methylation 變化的上游因素
		  
		  > [!table-both]
> | | Figure 5a | Figure 5b |
> |:---:|:---:|:---:|
> | Exposure | Adiponectin | Leptin |
> | Outcome | DNA methylation | DNA methylation |
> | Predicted effect | 經由 Adiponectin 預測的 CpG 效應 | 經由 Leptin 預測的 CpG 效應 |
> | Observed effect | PGS–CpG | PGS–CpG |
		- Figure 5c
			- Step 1 | 取得 SNP → Methylation 的效應
				- 假設方向為 $\text{SNP}\rightarrow\text{Methylation}\rightarrow\text{Adiponectin}$ 且
				  $$
				\beta_{G,M}=+0.05  
				$$
				- 代表每增加一個 effect allele，CpG 甲基化 β value 平均增加 0.05
			- Step 2 | 利用 EWAS 資料計算預測指標
				- 假設
				  $$
				\beta_{\mathrm{mQTL}}=+0.05\\\\
				\beta_{\mathrm{EWAS}}=-0.02
				$$
				- 計算公式如下
				  $$\beta_{\text{predicted}} = \beta_{\text{mQTL}} \times \beta_{\text{EWAS}}= 0.05\times(-0.02)=-0.001
				$$
			- Step 3 | 取得 Observed effect
				- 作者從 Adiponectin GWAS 查詢這個 mQTL SNP 實際上與 Adiponectin 的關聯是什麼
				  $$
				\beta_{G,A}^{obs}=-0.003  
				$$
			- 最終得到
			  
			  > [!table-both]
> | 項目 | 數值 |
> |:---:|:---:|
> | Predicted 指標 | −0.001 |
> | Observed SNP–Adiponectin effect | −0.003 |
		- Fig 5d
			- 假設方向為 $\text{SNP}\rightarrow\text{Methylation}\rightarrow\text{Leptin}$
		- Fig 5c & 5d 一起確認 DNA methylation 是否可能是脂肪激素變化的上游因素
		  
		  > [!table-both]
> | | Figure 5c | Figure 5d |
> |:---:|:---:|:---:|
> | Exposure | DNA methylation | DNA methylation |
> | Outcome | Adiponectin | Leptin |
> | Instrument | mQTL SNP | mQTL SNP |
> | Observed effect | mQTL–Adiponectin | mQTL–Leptin |
> | Predicted effect | 由 CpG 關聯推算 | 由 CpG 關聯推算 |
	- 作者使用 Pearson Correlation 衡量線性趨勢是否一致
		- 公式如下
		  $$
		  R=\frac{\sum(P_i-\bar P)(O_i-\bar O)}{\sqrt{\sum(P_i-\bar P)^2\sum(O_i-\bar O)^2}}
		$$
			- $P_i$：第 i 個 CpG 的 Predicted effect
			- $O_i$：第 i 個 CpG 的 Observed effect
			- $\bar P$：所有 Predicted effects 的平均
			- $\bar O$ : 所有 Observed effects 的平均
		- 假設
		  
		  > [!table-both]
> | CpG | Predicted | Observed |
> |:---:|:---:|:---:|
> | A | −0.02 | −0.04 |
> | B | −0.01 | −0.02 |
> | C | +0.01 | +0.02 |
> | D | +0.02 | +0.04 |
			- Predicted 越大，Observed 也越大
			- Observed 效應永遠是 Predicted 的兩倍
	- Figure 5 的灰色虛線是 Y = X，也就是 Observed effect = Predicted effect
	- Pearson R 和 Y = X 的不同
	  
	  > [!table-both]
> | 統計概念 | 回答的問題 |
> |:---:|:---:|
> | Pearson R | 當 Predicted 增加時，Observed 是否也呈現線性增加？ |
> | $Y=X$ | Predicted 和 Observed 的數值是否完全相同？ |
	- Triangulation 限制
	  
	  > [!table-both]
> | 限制 | 為什麼重要？ |
> |:---:|:---:|
> | 使用既有 EWAS、GWAS、mQTL 統計資料 | 仍受到原始分析偏差影響 |
> | Predicted effect 依賴關聯模型 | 預測值不一定是真正的因果效應 |
> | Pearson correlation 只衡量線性模式 | R 大不等於預測數值完全正確 |
> | 部分 CpG 缺乏 mQTL 資料 | 不代表全基因組所有 CpG |
> | 極端位點可能影響 R | 需要評估整體結果對個別點是否敏感 |
> | p value 不顯著 | 不代表能證明沒有因果作用 |
