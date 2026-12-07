---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# Summary
- 研究者先透過化學處理，讓「有甲基化」和「沒有甲基化」的 DNA 產生可辨識的差異，再使用晶片與螢光訊號，估計每個 CpG 位點的甲基化程度。
- 使用 Illumina 450K 與 EPIC 甲基化晶片

---

- # DNA methylation microarray (甲基化晶片)
	- 晶片類似一個具有大量小型偵測位置的裝置，每個偵測位置都設計了特定的 DNA 探針 (probe)，用來辨識某個 CpG 位點
		- Probe : 
			- 通常是一段已知序列的短 DNA，能和互補的目標 DNA 結合，用來辨識 bisulfite 處理後的 DNA
		- Illumina Infinium 甲基化晶片主要使用兩種探針設計，兩者的化學設計不同，但最後的目的相同，估計同一個 CpG 位點中，甲基化及未甲基化 DNA 的相對訊號
		  
		  | **探針類型** | **簡單理解** |
		  | :---: | :--- |
		  | Infinium Type I | 使用不同探針辨識甲基化及未甲基化狀態 |
		  | Infinium Type II | 使用單一探針，透過單鹼基延伸及不同螢光訊號辨識狀態 |
		  <br>
	- 探針辨識目標 DNA 後，會透過單鹼基延伸和螢光標記等反應，讓研究者以掃描儀讀取訊號強度。
		- 假設 :
			- M signal (Methylated signal)： 甲基化狀態的偵測訊號
			- U signal(Unmethylated signal)： 未甲基化狀態的偵測訊號![[Pasted image 20261112133205.png]]
			- 代表在這個位置，甲基化訊號比未甲基化訊號強，但因為不同晶片或樣本的整體訊號強度可能不同，他們通常會進一步計算一個標準化比例，稱為DNA methylation β value
	- 此篇文獻使用 HumanMethylation450 BeadChip 和 MethylationEPIC BeadChip 2種 probe，但450K 和 EPIC 都不是測量人體所有 CpG 的方法
		- [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
		  > [!table-left]
> | **450K** | 大約可以測量 45 萬個預先設計的甲基化位置 |
> | :---: | :--- |
> | **EPIC** | 涵蓋範圍更廣的晶片，除了保留大量共同位點，也有額外的 CpG 探針，尤其加強部分調控區域的涵蓋 |

-  # β value Caculation
	- M : Methylated signal
	- U : Unmethylated signal
	- α : 用來穩定計算的偏移常數，llumina GenomeStudio 常用 α = 100
	  $$
	Methylation\ β = \frac{M}{M+U+α}=0.8
		$$
	- 假設 : M = 800、U = 100、α = 100
	$$
	Methylation\ β = \frac{800}{800+100+100}=0.8
		$$
	- 這個 CpG 的甲基化 β value 就是 0.8，代表此樣本中，這個 CpG 約有 80% 的平均甲基化訊號程度
	- 這是從螢光強度計算的估計值，不是研究者直接數到了 80 個甲基化細胞
	- 為什麼一個 CpG 的 β value 不是只有 0 或 1？
		- 因為研究者測量的不是一條單獨 DNA 分子，一份血液樣本中有非常多白血球，每個細胞又具有 DNA
		- 假設我們取出一份樣本，在某個 CpG 位置觀察 10 個 DNA 分子：![[Pasted image 20261112133342.png]]
		- 但晶片不是直接計數 DNA 分子，而是利用訊號強度估計這個比例，所以會看到介於 0 和 1 的連續數值
<br>
- # Quality Control
	- 為了確保晶片測量結果足夠可靠，假設某個 CpG 的探針訊號很弱，或無法準確辨識特定基因組位置，就可能得到不穩定的 β value，因此研究者不能直接把所有結果拿去分析，所以在一般的甲基化晶片分析流程中，會關注幾件事：
	  
	  |**QC 問題**|**為什麼重要？**|
	  |:---|:---|
	  |DNA 品質不好|可能影響後續檢測|
	  |Bisulfite conversion 不完全|未甲基化的 C 可能被誤認為有甲基化|
	  |Probe 訊號太弱|估計值可能不可靠|
	  |探針對應到多個位置|無法確定訊號來自哪個位置|
	  |SNP 影響探針辨識|遺傳序列差異可能干擾測量|
	  |不同晶片批次有差異|可能造成技術性偏差|

- 以這篇文獻的方法為例
	- [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	  <br>
	  > [!flow] Step 1 | 取得血液樣本
> 取得白血球 DNA；另有血清 adiponectin / leptin 測量值

		> [!flow] Step 2 | 提取 DNA
> 準備測量甲基化的 DNA 樣本

		> [!flow] Step 3 | Bisulfite conversion
> 未甲基化 C → U；甲基化 C 主要保持 C

		> [!flow] Step 4 | 晶片偵測
> 透過 probes、單鹼基延伸及螢光訊號辨識甲基化狀態

		> [!flow] Step 5 | 訊號處理與 β value
> 取得各個 CpG 位點的甲基化程度估計值

		> [!flow|blue|end] Step 6 | EWAS
> 比較每個 CpG β value 與血清 adiponectin / leptin 濃度的關係

