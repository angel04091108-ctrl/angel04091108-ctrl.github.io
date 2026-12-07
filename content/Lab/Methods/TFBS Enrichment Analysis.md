---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# Transcription Factor
- 能夠辨識特定 DNA 區域，並參與調節基因轉錄活動的蛋白質
- 可能
	- 促進某個基因的轉錄
	- 抑制某個基因的轉錄
	- 與其他蛋白質共同調節轉錄


# DNA Motif
- 轉錄因子偏好辨識的 DNA 序列
  

	  > [!table-left]
> | TF | 轉錄因子，是一種蛋白質 |
> |:---:|:---:|
> | Motif | 轉錄因子偏好的 DNA 序列模式 |


# TFBS Enrichment Analysis
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	1. 作者先前已經知道 73 個 Adiponectin-associated CpGs 和 211 個 Leptin-associated CpGs
	2. 接著使用 HOMER 的 findMotifsGenome.pl 分析每個顯著 CpG 周圍的 50 bp DNA 序列視窗，確認這些 CpG 附近，是否有某些特定的轉錄因子 motif 特別常出現
		- HOMER
			- 一套用於 DNA motif 分析的工具，這篇使用的是 findMotifsGenome.pl
			1. 取得 DNA 序列
				- 根據 CpG 的基因組座標，取得周圍的 DNA 序列
			2. 尋找已知 Motif
				- HOMER 具有已知的轉錄因子 motif 資訊，會檢查哪些 motif 出現在這批 DNA 序列中
			3. 建立背景比較
				- 使用 GC content 相匹配的 Background DNA
			4. 計算富集程度
				- 比較候選 CpG 周圍的 motif 出現情況，是否比背景更常見
			5. 計算統計顯著性
				- p value
					- 假設背景 DNA 出現某個 motif 的機率是
					  $$
					  p_0=0.10=10 \ \%
					  $$
					- 現在我們分析 20 個候選序列，如果沒有富集，平均預期多少個序列包含 motif？
					  $$
					  20\times0.10=2 個
					  $$
					- 但實際發現 8 個，計算這個結果的罕見性 P(X>=8)，也就是20 個序列裡，出現至少 8 個 motif 的機率
					  $$
					  P(X\geq8) = \sum_{k=8}^{20} \binom{20}{k}(0.1)^k(0.9)^{20-k} = 0.000416=0.0416\ \%\\\\ 
					  P(X=8)=(\frac{20 × 19 × 18 × 17 × 16 × 15 × 14 × 13}{8×7×6×5×4×3×2×1})×0.1^8×0.9^{12}\\\\
					  \approx0.000356\\\\
					  n=20：總共有 20 個候選序列\\\\
p_0=0.10：背景出現 motif 的機率\\\\
X：20 個序列中，包含 motif 的數量
						  $$
					  - 將 p value 轉換成 - log<sub>10</sub>(p)，以利畫圖
			- 與 Background DNA 比較的原因
				- 假設 20 個候選 CpG 的周圍 DNA 中，有 8 個包含某種 motif
				  $$
				  \frac{8}{20}\times100\%=40\%
				  $$
				- Background DNA
				  $$
				  \frac{20}{200}\times100\%=10\%\\\\
				  \frac{40\%}{10\%}=4 倍
				  $$
				- 得到候選 CpG 附近的 motif 出現比例，是背景的4倍，但不等於統計上一定顯著，還須計算 p value
			- DNA 需要有一致的 GC content的原因
				- 因為候選 CpG 周圍的 DNA 特別富含 GC，而背景 DNA 的 GC 含量很低，就可能讓研究者誤以為某些 GC-rich motifs 特別富集，實際上，這可能只是兩組 DNA 的鹼基組成不同
					- GC content
						- 一段 DNA 中，G 和 C 兩種鹼基所占的比例
						- 假設 「ATGCGC」
						  $$
						  GC\ content=\frac{4}{6}\times100\%=66.7\%
						  $$
	3. ENCODE
		- 雖然 HOMER 找到 motif，但不代表那個轉錄因子真的曾經結合在該位置，所以另外使用 ENCODE 的轉錄因子結合位點註解資料
		-  ENCODE 是一個超大型的公開資料庫，存了過去在實驗室裡實際抓到蛋白質（轉錄因子）黏在 DNA 上的真實實驗紀錄
		- 這篇研究考察了 171 種轉錄因子的相關註解資訊，並進一步分析
			- 結合區域的大小
			- CpG 與結合訊號峰頂（summit）的距離
				- 在轉錄因子結合相關的實驗訊號中，某些基因組區域會出現較強的訊號峰，而 Summit 是訊號峰最強的位置附近
				- 如果某個 CpG 距離 summit 很近，代表它可能位於轉錄因子結合區域附近
				- 但需注意 ENCODE 的實驗可能使用不同細胞類型，不能視為已經證明同一個轉錄因子在本研究所有受試者的血液細胞中，都結合於該 CpG 附近
- 作者最終發現候選 CpG 附近的序列富集分析，具有 14 種不同轉錄因子相關的訊號
  
  > [!table-both]
> | 轉錄因子 | 作者討論的生物學方向 |
> |:---:|:---:|
> | BATF | 免疫與發炎相關調控 |
> | BACH2 | 免疫細胞功能相關調控 |
> | AP-1 | 發炎訊號與轉錄調控 |
> | FOSL2 | 與 Leptin 表現調控有關 |
> | MafA | 與 Adiponectin 表現調控有關 |

---

# Summary

> [!flow] Step 1｜取得顯著 CpG
> 以 EWAS 和 FDR 篩選出的 CpG 為分析對象

> [!flow] Step 2｜擷取 CpG 附近的 DNA 序列
> 每個 CpG 周圍設定 50 bp 的分析視窗

> [!flow] Step 3｜使用 HOMER 搜尋 Motifs
> 檢查哪些已知轉錄因子辨識序列出現

> [!flow] Step 4｜與背景 DNA 比較
> 使用 GC 含量相近的隨機基因組序列作為對照

> [!flow|red end] Step 5｜判斷哪些 TFBS 顯著富集
> 找出在目標 CpG 附近出現比例特別高的 Motifs
