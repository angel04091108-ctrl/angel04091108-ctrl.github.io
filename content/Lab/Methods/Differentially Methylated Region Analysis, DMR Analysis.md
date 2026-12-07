---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# 相關名詞解釋
> [!table-both]
> | 名詞 | 全名 | 意思 |
> |:---:|:---:|:---:|
> | CpG | CpG site | DNA 上可測量甲基化的位置 |
> | DMP | Differentially Methylated Position | 被判定為顯著的單一甲基化位置 |
> | DMR | Differentially Methylated Region | 由多個符合條件的 DMP 聚集形成的區域 |
# DMR Analysis 差異甲基化區域分析
- 目的是==🟡辨認哪些顯著 CpG 聚集在相同的 DNA 區域，進一步計算有多少個不同的基因組位置==
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- 作者使用 DMRfinder 演算法，可以根據 CpG 在基因組上的位置，以及其是否具有顯著甲基化關聯，來辨認 DMR，並透過 DNAmArray workflow 執行
		- DNAmArray workflow 是一套專為 EWAS 設計的開源 R 語言分析流程，主要用於處理 Illumina DNA 甲基化晶片（如 450k 或 EPIC 晶片）數據
		- 假設
		   > [!table-both]
> | CpG | 染色體 | 位置 | FDR-adjusted p value | 是否顯著 |
> |:---:|:---:|:---:|:---:|:---:|
> | A | chr1 | 1,000 | 0.001 | 是 |
> | B | chr1 | 1,200 | 0.30 | 否 |
> | C | chr1 | 1,500 | 0.003 | 是 |
> | D | chr1 | 1,800 | 0.020 | 是 |
> | E | chr1 | 5,000 | 0.001 | 是 |
	  
		- 作者判斷 DMR 的條件
			1. ==🟡至少有 3 個顯著 DMP==
				- A, C, D 皆為顯著，符合第一條件
			2. ==🟡相鄰 CpG 的距離小於 1 kb (1000 bp)==
				- A ~ B : 1200-1000 = 200 bp
				- B ~ C : 1500-1200 = 300 bp
				- C ~ D : 1800-1500 = 300 bp
				- 這些相鄰位置的距離都符合距離條件
			3. ==🟡整段 DMR 最多容許 3 個不顯著 CpG==
			   
				   > [!table-both]
> | CpG | 顯著性 |
> |:---:|:---:|
> | A | <span style="display:inline-block; background:#dff3e2; color:#2e7d32; padding:3px 9px; border-radius:12px;">顯著</span> |
> | B | <span style="display:inline-block; background:#e9e9e9; color:#444444; padding:3px 9px; border-radius:12px;">不顯著</span> |
> | C | <span style="display:inline-block; background:#dff3e2; color:#2e7d32; padding:3px 9px; border-radius:12px;">顯著</span> |
> | D | <span style="display:inline-block; background:#dff3e2; color:#2e7d32; padding:3px 9px; border-radius:12px;">顯著</span> |
			- A ~ D 這段因為有三個顯著位置、一個不顯著位置，且距離符合要求，因此在這個例子裡，可以形成一個 DMR
		- Distinct loci 計算
		  $$
		  Distinct\ loci=Total\ DMPs-DMPs\ in\ DMRs+Numbers\ of\ DMRs
		  $$
		  1. 全部有多少個顯著 CpG？
				  - A、C、D、E 都顯著
			     $$
			     \text{Total DMPs}=4
			     $$
			 1. 有多少顯著 CpG 被歸進 DMR？
				 - A、C、D 被分成同一個 DMR
					$$
					\text{DMPs in DMRs}=3
					$$
			2. 形成多少個 DMR？
				- A、B、C、D 形成一段 DMR
				  $$
				  \text{Number of DMRs}=1
				  $$
			  3. 代入上述Distinct loci公式
			     $$
			     \text{Distinct loci}=4-3+1=2
			     $$
	 - 作者最終得到以下結果
	   
	   > [!table-both]
> | 分析 | 顯著 CpG 數量 | Distinct loci |
> |:---:|:---:|:---:|
> | Adiponectin | 73 | 65 |
> | Leptin | 211 | 203 |


# DMR 分析的意義
- 可以更==🟡清楚地區分哪些顯著 CpG 是彼此接近且可能反映相同區域訊號的==
- 如果未來想了解某段 DNA 的甲基化是否會影響基因表現，就可以把 DMR 視為值得深入調查的區域
- 但不能直接證明
	- 這段 DNA 一定會調控基因
	- 這段 DNA 甲基化會造成改變
	- 相鄰 CpG 的甲基化一定同方向變化
	- 一個 DMR 就代表一個基因

---

# Summary
> [!flow|left end] <span style="font-size: 1.5em; font-weight: 600; color: #222222;">DMR Analysis</span>
> <div style="text-align: left; font-size: 1.05em;">
>   <div style="margin-bottom: 12px;"><span style="color: #4776e6; margin-right: 10px;">◎</span><strong>目的：</strong>找出聚集在相同區域的顯著 CpG</div>
>   <div style="margin-bottom: 12px;"><span style="color: #4776e6; margin-right: 10px;">⚙</span><strong>工具：</strong>DMRfinder</div>
>   <div style="margin-bottom: 12px;"><span style="color: #4776e6; margin-right: 10px;">☑</span><strong>條件：</strong>≥ 3 個 DMP、相鄰距離 &lt; 1 kb、≤ 3 個 non-DMP</div>
>   <div style="margin-bottom: 12px;"><span style="color: #4776e6; margin-right: 10px;">▦</span><strong>計算：</strong>Total DMPs − DMPs in DMRs + DMRs</div>
> </div>
> <div style="border-top: 1px solid #d6d6d6; margin: 18px 0 16px;"></div>
> <div style="text-align: center; font-size: 1.8em; font-weight: 600; color: #222222; margin-bottom: 8px;">73 CpGs → 65 distinct loci</div>
> <div style="text-align: center; font-size: 1.05em; color: #777777;">Adiponectin 的實際研究結果</div>