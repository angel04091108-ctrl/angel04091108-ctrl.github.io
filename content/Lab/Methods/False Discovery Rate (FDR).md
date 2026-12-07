---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# Multiple Testing Correction 多重比較校正
- 當同時進行多項統計假設檢定時，用來修正顯著性水準、防止出現過多「偽陽性（假 陽性，Type I error）」的統計方法
	1. Family-Wise Error Rate (FWER, 控制族系錯誤率)
		- 定義：犯下「至少一次」型一錯誤（假陽性）的機率
		  $$
		  \text{FWER} = P(V \ge 1)
		  $$
		- 特點：極度嚴格，能強有力地壓低假陽性，但當檢定次數 m 很大時，檢定力會大幅下降，容易漏掉真正的效果（增加型二錯誤）
		- 常見方法：
			- Bonferroni 校正：將顯著水準除以總檢定數，門檻設為 α / m
			- Holm 法（逐步下降法, step-down）、Sidak 法等
	2. False Discovery Rate (FDR, 控制偽發現率)
		- 定義：在所有被宣告為「顯著（拒絕）」的結果中，期望的偽發現所占的比例
		  $$
		  text{FDR} = \mathbb{E}[V / R]
		  $$
		- 特點：適用於高維度資料（如基因微陣列、海量 A/B 測試），容許在大量真實發現中夾帶極少數的假陽性，換取比 FWER 高出許多、更實用的檢定力
		- 常見方法：
			- Benjamini–Hochberg (BH) 方法
			- Benjamini–Yekutieli (BY) 方法


# False Discovery Rate, FDR, 錯誤發現率
- 在我們具有統計顯著性的結果中，錯誤發現所占的比例
- 假設研究者分析了 400,000 個 CpG，並找到了 100 個顯著 CpG，但
	- 95 個真的具有關聯
	- 5 個其實沒有關聯，只是因為隨機誤差而被選中
	- 那這次研究的錯誤發現比例就是
	  $$
	  \frac{5}{100}=0.05=0.05\ \%
	  $$
- 但研究者通常不知道究竟有幾個是真的、幾個是假的，所以此方法的目的是在適當假設下，控制「重複進行這套分析時，錯誤發現比例的期望值」
	- 當作者設定 FDR < 0.05 時，代表希望將錯誤發現率控制在 5% 的水準
- 以Benjamini–Hochberg（BH）方法進行計算
	1. 假設我們測試 10 個 CpG
	   
	   
	   > [!table-both]
> | CpG | 原始 p value |
> |---|---:|
> | cgA | 0.001 |
> | cgB | 0.008 |
> | cgC | 0.012 |
> | cgD | 0.030 |
> | cgE | 0.040 |
> | cgF | 0.120 |
> | cgG | 0.200 |
> | cgH | 0.350 |
> | cgI | 0.600 |
> | cgJ | 0.900 |
		- 如果只使用 p < 0.05，cgA、cgB、cgC、cgD和cgE皆為顯著，但因為測多個CpG，所以必須進行多重比較校正
	1. 將 p value 由小排到大
	   
	   > [!table-both]
> | 排名 | CpG | p value |
> |---|---|---:|
> | 1 | cgA | 0.001 |
> | 2 | cgB | 0.008 |
> | 3 | cgC | 0.012 |
> | 4 | cgD | 0.030 |
> | 5 | cgE | 0.040 |
> | 6 | cgF | 0.120 |
> | 7 | cgG | 0.200 |
> | 8 | cgH | 0.350 |
> | 9 | cgI | 0.600 |
> | 10 | cgJ | 0.900 |
	1. 計算每個排名對應的 BH 門檻
		- 如果p value小於此 BH 門檻，代表有顯著性
		- BH 是找出符合門檻的最大排名，並將該排名及之前的檢定都列為發現
		- 公式如下
		  $$
		  \text{BH 門檻}=\frac{i}{m}\times q \\\\
		  i：目前這個 CpG 的排名\\\\
		  m：總共做了幾次檢定\\\\
		  q：希望控制的 FDR 水準
		  $$
		  
		  > [!table-both]
> | 排名 | CpG | 原始 p | BH 門檻 | 是否符合門檻？ |
> |---|---|---:|---:|---|
> | 1 | cgA | 0.001 | 0.005 | <span style="background:#dff3e2; color:#2e7d32; padding:3px 9px; border-radius:12px;">符合</span> |
> | 2 | cgB | 0.008 | 0.010 | <span style="background:#dff3e2; color:#2e7d32; padding:3px 9px; border-radius:12px;">符合</span> |
> | 3 | cgC | 0.012 | 0.015 | <span style="background:#dff3e2; color:#2e7d32; padding:3px 9px; border-radius:12px;">符合</span> |
> | 4 | cgD | 0.030 | 0.020 | <span style="background:#fce4e1; color:#c62828; padding:3px 9px; border-radius:12px;">不符合</span> |
> | 5 | cgE | 0.040 | 0.025 | <span style="background:#fce4e1; color:#c62828; padding:3px 9px; border-radius:12px;">不符合</span> |
> | 6–10 | 其餘 | >0.120 | 0.030–0.050 | <span style="background:#e9e9e9; color:#444444; padding:3px 9px; border-radius:12px;">不符合</span> |
		
		> [!flow|box] 同一批資料，篩選結果不同
> > [!flow-row]
> > > [!flow|end] <span style="font-size: 1.6em;">5</span>
> > > 原始 p < 0.05
> >
> > > [!flow|green end] <span style="font-size: 1.6em;">3</span>
> > > FDR 校正後
>
> FDR 會考慮整批檢定，因此可能使部分原本 p < 0.05 的結果不再達到顯著門檻。


# FDR 和 p value 的不同
> [!table-both]
> | | p value | FDR |
> |---|---|---|
> | 關心的問題 | 單一檢定結果有多極端？ | 大量檢定中，如何控制錯誤發現？ |
> | 主要用途 | 評估某個 CpG 的統計證據 | 同時篩選大量 CpG |
> | 常見判斷 | p < 0.05 | FDR-adjusted p < 0.05 |
> | 是否考慮其他 CpG 的檢定？ | 單一 p value 本身不考慮 | 會考慮整批 p value |


# FDR-adjusted p value 
- 將動態變化的「BH 門檻」轉換回我們習慣的固定標準
- 把原始 p value 經過校正，轉成 FDR-adjusted p value，直接看它是否小於 0.05（或 0.1）即可
- 計算
	1. 從小到大排隊（給名次）
	  > [!table-both]
> | 排名 | p value |
> |---|---:|
> | 第 1 名 | 0.004 |
> | 第 2 名 | 0.018 |
> | 第 3 名 | 0.035 |
> | 第 4 名 | 0.038 |
> | 第 5 名 | 0.250 |
	  
	2. 各自乘上懲罰倍數
		- 因為你一次做了好幾次次檢定，怕有運氣成分，所以要對每個數字進行「放大（懲罰）」
		- 公式 : 原始數字 p<sub>(i)</sub> × (總數 m  ÷ 自己的名次 i)
			
			> [!table-both]
> | 名次 (i) | 原始 p 值 | 初步放大（$p_{(i)} \times \frac{m}{i}$） |
> |---|---|---|
> | **1** | 0.004 | $\displaystyle 0.004 \times \frac{5}{1}$ <br><br> $\displaystyle = 0.0200$ |
> | **2** | 0.018 | $\displaystyle 0.018 \times \frac{5}{2}$ <br><br> $\displaystyle = 0.0450$ |
> | **3** | 0.035 | $\displaystyle 0.035 \times \frac{5}{3}$ <br><br> $\displaystyle = 0.0583$ |
> | **4** | 0.038 | $\displaystyle 0.038 \times \frac{5}{4}$ <br><br> $\displaystyle = 0.0475$ |
> | **5** | 0.250 | $\displaystyle 0.250 \times \frac{5}{5}$ <br><br> $\displaystyle = 0.2500$ |
	1. 看調整後的 FDR-adjusted p value 是否有排名問題
		- 從最後一名往前檢查，如果前面的人分數比後面大，就直接把前面的人改成跟後面一樣小
			- 看第 3 名，原本是 0.0583。跟後面的第 4 名（0.0475）比，它居然比較大！所以直接改成跟第 4 名一樣的 0.0475
			
			> [!table-both]
> | 名次 (i) | 原始 p 值 | 初步放大（$p_{(i)} \times \frac{m}{i}$） | 由後往前取最小值修正 | FDR-adjusted p value | 是否 < 0.05？ |
> |---|---|---|---|---|---|
> | **1** | 0.004 | $\displaystyle 0.004 \times \frac{5}{1}$ <br><br> $\displaystyle = 0.0200$ | $\min(0.0200, 0.0450)$ | **0.0200** | **是（顯著）** |
> | **2** | 0.018 | $\displaystyle 0.018 \times \frac{5}{2}$ <br><br> $\displaystyle = 0.0450$ | $\min(0.0450, 0.0475)$ | **0.0450** | **是（顯著）** |
> | **3** | 0.035 | $\displaystyle 0.035 \times \frac{5}{3}$ <br><br> $\displaystyle = 0.0583$ | $\min(0.0583, \mathbf{0.0475})$ | **0.0475** | **是（顯著）** |
> | **4** | 0.038 | $\displaystyle 0.038 \times \frac{5}{4}$ <br><br> $\displaystyle = \mathbf{0.0475}$ | $\min(0.0475, 0.2500)$ | **0.0475** | **是（顯著）** |
> | **5** | 0.250 | $\displaystyle 0.250 \times \frac{5}{5}$ <br><br> $\displaystyle = 0.2500$ | $\min(1, 0.2500)$ | **0.2500** | 否（不顯著） |
- 以這篇文獻為例
	- [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- 作者檢驗了約 41 萬個 CpG，想找出哪些 DNA 甲基化位置（CpG），與 Adiponectin 濃度存在統計關聯
		- 如果只使用 p<0.05，可能產生大量假陽性，所以作者使用 FDR - adjusted p < 0.05 作為主要的多重比較顯著性標準
		- 在 Adiponectin 的 EWAS 分析中，作者報告了 73 個達到 FDR 顯著性的 CpG

---

# Summary
> [!flow] Step 1｜同時檢驗大量 CpG
> Adiponectin EWAS：約 41 萬個 CpG

> [!flow] Step 2｜計算原始 p value
> p < 0.05 無法解決大量檢定的問題

> [!flow] Step 3｜小心假陽性
> 若 40 萬個都無關聯，預期約 2 萬個 p < 0.05

> [!flow] Step 4｜進行 BH-FDR 校正
> 將所有 p 值排序，依檢定數量調整門檻

> [!flow] Step 5｜使用 FDR 顯著性標準
> FDR-adjusted p < 0.05，控制錯誤發現比例的期望值

> [!flow|red] Step 6｜本篇 Adiponectin 結果
> 找到 73 個達 FDR 顯著標準的 CpG

> [!flow|blue end] Step 7｜繼續探索生物學意義
> 統計關聯 ≠ 因果，後續還需 eQTM、MR 分析
