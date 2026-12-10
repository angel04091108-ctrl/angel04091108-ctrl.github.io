---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# Over-representation Analysis, ORA 過度代表性分析
- 目的
	- 想知道由 eQTM 發現的與某些基因表現有關的 CpG 是否參與某些 pathway，主要是比較目標基因和背景基因的比例
- 計算
	- 假設可以分析的基因總共有 100 個，如下表
	  
	  > [!table-both]
> | | 屬於脂質代謝 | 不屬於脂質代謝 | 總數 |
> |:---:|:---:|:---:|:---:|
> | eQTM 找到的基因 | 6 | 4 | 10 |
> | 其他背景基因 | 14 | 76 | 90 |
> | 總計 | 20 | 80 | 100 |
	1. 先計算背景比例，全部 100 個基因中，20 個屬於脂質代謝
  $$
  P=\frac{20}{100}=0.2=20\ \%
  $$
	  2. 計算目標基因比例，eQTM 找到 10 個基因，其中 6 個屬於脂質代謝
		     $$
		     P=\frac{6}{10}=0.6=60\ \%
		     $$
	 3. 計算富集倍數
		    $$
		    \text{Fold enrichment}=\frac{\text{目標比例}}{\text{背景比例}}=\frac{0.6}{0.2}=3
		    $$
	4. Hypergeometric test 超幾何檢定計算 ORA 的 p value，或是 Fisher's exact test 也可以
		- N：背景基因總數
		- K : 背景中屬於某條 pathway 的基因數
		- n : 選出的目標基因數
		- X : 目標基因中屬於該 pathway 的數量
		- 公式
		  $$
		  P(X=k)= \frac{ \binom{K}{k}\binom{N-K}{n-k} }{ \binom{N}{n} }
		  $$
		- 以上述例子為例，想知道如果這 10 個基因只是隨機從背景中抽出，得到至少 6 個脂質代謝基因的機率有多大？
		  $$
		  N = 100\\\\
		  K = 20\\\\
		  n = 10\\\\
		  X \geq6\\\\
		  P(X=6)=\frac{\binom{20}{6}\binom{80}{4}}{\binom{100}{10}}\\\\
		  P(X\geq6) = \sum_{k=6}^{10} \frac{ \binom{20}{k}\binom{80}{10-k} }{ \binom{100}{10} }\approx 0.00393
		  $$
	  5. 進行 FDR 校正，並以 FDR < 0.05 為標準
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- 作者使用的資料庫，並把資料匯入 R，使用 **clusterProfiler** 進行 ORA，並對 p value 進行 FDR 校正
	  
	  |          資料庫          |       主要用途       |
| :---: | :---: |
| GO Biological Process |    基因參與的生物學過程    |
|      KEGG Human       |   已知代謝與訊號傳遞路徑    |
|       Reactome        |   生物化學反應及訊號路徑    |
|    MSigDB Hallmark    | 整理過的代表性生物學功能基因集合 |
|       BioPlanet       |      生物學路徑       |
|     WikiPathways      |    生物學及疾病相關路徑    |
|         OMIM          |   人類基因與疾病相關資訊    |
	- 作者得到以下結果
	  
	  > [!table-both]
> | 結果 | Adiponectin | Leptin |
> |:---:|:---:|:---:|
> | 輸入的相關基因 | 46 | 151 |
> | 測試的 gene sets | 16,037 | 16,037 |
> | 顯著富集的 gene sets | 79 | 15 |
		- 雖然 Adiponectin 的相關基因比較少 (46 <151)，但找到的顯著 gene sets 反而比較多 (79 > 15)
		- 代表Adiponectin 相關基因在作者測試的基因中，呈現更多顯著的功能富集結果，但不代表Adiponectin影響的功能一定比 Leptin 多
	- 作者發現的pathway
		- 兩組基因都呈現與脂質代謝相關的功能富集，如 Cholesterol metabolism 和 Metabolism of lipids，但 Adiponectin 相關基因出現了值得注意的訊號路徑
			1. AMPK signaling
			   $$
			   p_{\mathrm{FDR}}=0.0034
			   $$
		   1. mTORC1 signaling
			  $$
			  p_{\mathrm{FDR}}=0.0097
			  $$
- ORA、EWAS enrichment 和 TFBS enrichment 的不同
  
  > [!table-both]
> | 分析項目 | 輸入資料 | 想回答的問題 |
> |:---:|:---:|:---:|
> | EWAS enrichment | 顯著 CpG | 這些 CpG 是否與其他性狀的 EWAS 結果特別重疊？ |
> | TFBS enrichment | CpG 附近 DNA 序列 | 是否富集特定轉錄因子辨識序列？ |
> | ORA | eQTM 相關基因 | 這些基因是否特別集中在特定生物學功能或 pathway？ |

---

# Summary
> [!flow] Step 1｜eQTM Analysis
> 找到甲基化與 RNA 表現有統計關聯的基因

> [!flow] Step 2｜建立基因清單
> Adiponectin：46 genes；Leptin：151 genes

> [!flow] Step 3｜與已知 Gene Sets 比較
> 透過 Enrichr 資料及 clusterProfiler 分析

> [!flow] Step 4｜統計檢定與 FDR 校正
> 測試 16,037 個 gene sets

> [!flow|red end] Step 5｜找出顯著富集的功能
> **Adiponectin：79 個 gene sets**
>
> 包含脂質代謝、AMPK 與 mTORC1 相關訊號