---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# CpG 可能的 DNA 位置
- DNA 並不是每個位置都具有相同的功能，有些位置可能參與基因轉錄，有些則處於相對不活躍的染色質區域
  
  > [!table-both]
> | Chromatin state | 簡單理解 |
> |:---:|:---:|
> | Enhancer（增強子） | 參與調節基因轉錄 |
> | Active transcription region | 與活躍轉錄有關的區域 |
> | Repressed region | 處於轉錄受抑制狀態的區域 |
> | Quiescent region | 相對不活躍的區域 |


# Enrichment analysis 富集分析
- 主要是為了判斷 CpG 是否更常出現在 Enhancer
- CpG 更常出現在 Enhancer，就可能具有值得繼續研究的基因調控意義
	- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	1. Genomic annotation 確認 CpG 位在哪種染色質區域
		- 利用已知的基因組位置資訊，查詢 CpG 落在哪一類染色質區域
		- 使用 PBMC reference epigenome（E062），一種 Roadmap Epigenomics 的參考資料，此資料已經將基因組不同位置標註為各種染色質狀態
		  <br>
		  > [!flow|box] 假設的基因組位置註解
> <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; text-align: center; margin: 4px 0 14px;">
>   <div style="background: #809bc2; color: #ffffff; padding: 18px 8px; border-radius: 8px 0 0 8px;">Enhancer</div>
>   <div style="background: #a8aec0; color: #ffffff; padding: 18px 8px;">Transcribed</div>
>   <div style="background: #d6d8dc; color: #333333; padding: 18px 8px; border-radius: 0 8px 8px 0;">Quiescent</div>
> </div>
> <div style="display: flex; justify-content: space-between; color: #777777; margin: 12px 0;">
>   <span>DNA 位置 A</span>
>   <span>DNA 位置 B</span>
> </div>
>
> 示意圖，不代表實際的染色體區段或長度。
		- 作者發現候選 CpG 對應到 15 種 chromatin states
			- 8 active states
			- 7 repressed states
	1. Enrichment 富集
		- 確認這個 CpG 出現在 DNA 位置上的比例，與背景組相比是高還是低
		- 作者發現在 73 個與 Adiponectin 相關的 CpG 中，有 18 個位在 Enhancer上
		  $$
		  \frac{18}{73}\times100\%=24.7\%
		  $$
		  
		  
		  > [!table-both]
> | 比較對象 | 位於 Enhancer 的比例 |
> |:---:|:---:|
> | Adiponectin-associated CpGs | 24.7% |
> | Leptin-associated CpGs | 15.6% |
> | 背景受測 CpGs | 3.6% |
			- Adiponectin 相關 CpG 出現在 Enhancer 的比例，比背景 CpG 高很多
	2. Logistic regression 邏輯斯迴歸
		- 用於解決二元分類（Binary Classification）問題的統計
		- 主要用來預測某個事件發生的機率，並根據機率將資料歸類為「是（1）」或「否（0）」
		- 和 Linear regression 的不同
		  
		  > [!table-both]
> | | Linear regression | Logistic regression |
> |:---:|:---:|:---:|
> | 主要處理的 Y | 連續數值 | 二元分類結果 |
> | 例子 | RNA expression = 5.8 | 是否為候選 CpG：是／否 |
> | 常見結果表示 | Regression coefficient β | Odds ratio（OR） |
		- 假設
		  

			> [!table-both]
> | Enhancer 狀態（X） | Y = 1<br>Adiponectin-associated CpG | Y = 0<br>背景 CpG |
> |:---:|:---:|:---:|
> | **X = 1**<br>位於 Enhancer | a | b |
> | **X = 0**<br>不位於 Enhancer | c | d |

			> [!flow|yellow end] Logistic regression｜評估 Enhancer 與 Adiponectin-associated CpG 的關聯
> **研究問題**
>
> 位於 Enhancer 的 CpG，其屬於 Adiponectin-associated CpG 的勝算，是否比不位於 Enhancer 的 CpG 更高？
>
> $\displaystyle OR=\frac{a/b}{c/d}=\frac{ad}{bc}$
>
> - **OR > 1**：位於 Enhancer 者的勝算較高
> - **OR = 1**：兩組勝算相同
> - **OR < 1**：位於 Enhancer 者的勝算較低
		- Odds Ratio 勝算比
			- 來衡量某個條件或特徵改變時，事件發生「勝算」的變化倍數
			- Odds 勝算
				- 和 Probability（機率）不一樣
				  
				  > [!table-both]
> |  | Probability（機率） | Odds（勝算） |
> |:---:|:---:|:---:|
> | 假設情境 | 發生 20 次、未發生 80 次 | 發生 20 次、未發生 80 次 |
> | 定義 | 發生次數 ÷ <font color="#ff0000">全部次數</font> | 發生次數 ÷ <font color="#0070c0">未發生次數</font> |
> | 分子 | 發生次數（20） | 發生次數（20） |
> | 分母 | <font color="#ff0000">全部次數 （20 + 80）</font> | <font color="#0070c0">未發生次數（80）</font> |
> | 計算公式 | $\displaystyle P=\frac{20}{20+80}$ | $\displaystyle Odds=\frac{20}{80}$ |
> | 計算結果 | **0.20（20%）** | **0.25（1:4）** |
> | 結果解讀 | 事件發生的機率為 20% | 每發生 1 次，對應 4 次未發生 |
> | 核心差異 | 比較「發生」與「全部」 | 比較「發生」與「未發生」 |
			- 假設
		  
			  > [!table-both]
> |  | Enhancer | 非 Enhancer |
> |:---:|:---:|:---:|
> | Adiponectin CpGs | 18 | 55 |
> | 背景 CpGs | 360 | 9,640 |
				- 計算
			  
				  > [!flow] Step 1｜計算 Adiponectin CpGs 的 Odds
> $$
> \begin{aligned}
> \mathrm{Odds}_A &= \frac{18}{55} \\[12pt]
> &\approx 0.327
> \end{aligned}
> $$

					> [!flow] Step 2｜計算背景 CpGs 的 Odds
> $$
> \begin{aligned}
> \mathrm{Odds}_B &= \frac{360}{9640} \\[12pt]
> &\approx 0.0373
> \end{aligned}
> $$

					> [!flow|red end] Step 3｜計算 Odds Ratio（OR）
> $$
> \begin{aligned}
> \mathrm{OR} &= \frac{\mathrm{Odds}_A}{\mathrm{Odds}_B} \\[14pt]
> &= \frac{18\times9640}{55\times360} \\[14pt]
> &\approx {8.76}
> \end{aligned}
> $$
				代表相較於背景 CpG，Adiponectin-associated CpGs 位於 Enhancer 的勝算約為 8.76 倍
			- 因為 OR 的範圍不是以 0 為中心，所以轉換成 ln(OR)，使中心為 0
			  
			  | OR | ln(OR) | 意義 |
			  |:---:|:---:|:---:|
			  | 0.25 | −1.39 | 在該區域中較少出現 |
			  | 0.50 | −0.69 | 較少出現 |
			  | 1.00 | 0 | 與背景沒有富集差異 |
			  | 2.00 | +0.69 | 較多出現 |
			  | 8.82 | +2.18 | 明顯富集 |
			  
			  > [!flow|box] ln(OR) 的讀圖方式
> <div style="position: relative; width: 100%; height: 205px; color: #222222;">
>   <div style="position: absolute; top: 4px; left: 25%; transform: translateX(-50%); font-size: 1.3em;">Depletion</div>
>   <div style="position: absolute; top: 4px; left: 75%; transform: translateX(-50%); font-size: 1.3em;">Enrichment</div>
>   <div style="position: absolute; top: 49px; left: 17%; width: 33%; height: 6px; background: #9ca3af;"></div>
>   <div style="position: absolute; top: 42px; left: 14%; border-top: 10px solid transparent; border-bottom: 10px solid transparent; border-right: 20px solid #9ca3af;"></div>
>   <div style="position: absolute; top: 49px; left: 50%; width: 33%; height: 6px; background: #5d7eaf;"></div>
>   <div style="position: absolute; top: 42px; left: 83%; border-top: 10px solid transparent; border-bottom: 10px solid transparent; border-left: 20px solid #5d7eaf;"></div>
>   <div style="position: absolute; top: 25px; left: 50%; height: 125px; border-left: 2px dashed #999999;"></div>
>   <div style="position: absolute; top: 100px; left: 8%; width: 84%; border-top: 2px solid #222222;"></div>
>   <div style="position: absolute; top: 88px; left: 15%; height: 24px; border-left: 2px solid #222222;"></div>
>   <div style="position: absolute; top: 88px; left: 32.5%; height: 24px; border-left: 2px solid #222222;"></div>
>   <div style="position: absolute; top: 88px; left: 50%; height: 24px; border-left: 2px solid #222222;"></div>
>   <div style="position: absolute; top: 88px; left: 67.5%; height: 24px; border-left: 2px solid #222222;"></div>
>   <div style="position: absolute; top: 88px; left: 85%; height: 24px; border-left: 2px solid #222222;"></div>
>   <div style="position: absolute; top: 120px; left: 15%; transform: translateX(-50%);">−2</div>
>   <div style="position: absolute; top: 120px; left: 32.5%; transform: translateX(-50%);">−1</div>
>   <div style="position: absolute; top: 120px; left: 50%; transform: translateX(-50%);">0</div>
>   <div style="position: absolute; top: 120px; left: 67.5%; transform: translateX(-50%);">+1</div>
>   <div style="position: absolute; top: 120px; left: 85%; transform: translateX(-50%);">+2</div>
>   <div style="position: absolute; top: 165px; left: 50%; transform: translateX(-50%); width: 100%; text-align: center; font-size: 1.2em;">Log<sub>e</sub>-transformed OR</div>
> </div>
>
> <span style="color: #777777; font-size: 0.9em;">示意圖：0 是沒有富集差異的參考位置；正數表示富集，負數表示缺乏。</span>
		- Logistic regression 公式
			
			  $$
			  \ln\left(\frac{p}{1-p}\right)=a+bX =\ln\left(Odds\right)\\\\
			  p：某個二元事件發生的機率。\\\\
			  X：是否位於 Enhancer\\\\
			  b：Logistic\ regression\ coefficient
			  $$
		  - 情況一：位於 Enhancer (X = 1)
		    $$
		    \ln\left(Odd_1\right)=a+b(1)=a+b
		    $$
			- 情況二：不在 Enhancer (X = 0)
			  $$
		    \ln\left(Odd_0\right)=a+b(0)=a
		    $$
			- 想知道「位於 Enhancer」比「不在 Enhancer」多了多少，所以把情況一減去情況二
				$$
			    \ln\left(Odd_1\right)-\ln\left(Odd_0\right)=b
			    $$
			- 兩個對數相減，等於裡面的數字相除
				  $$
			    \ln\left(Odd_1\right)-\ln\left(Odd_0\right)=b=\ln\left(\frac{Odd_1}{Odd_0}\right)\\\\
			    b=\ln\left(OR\right)\\\\
			    OR=e^b
			    $$
		- Logistic regression 也會有 SE 、 p value 和 FDR

---

# Summary

> [!flow] Step 1｜取得 EWAS 候選 CpG
> 73 個 Adiponectin、211 個 Leptin CpG

> [!flow] Step 2｜Roadmap Chromatin Annotation
> 將 CpG 對應至 PBMC 的 15 種染色質狀態

> [!flow] Step 3｜與背景 CpG 比較
> 檢查候選 CpG 是否特別常出現在某類區域

> [!flow] Step 4｜Logistic Regression
> 計算 OR、信賴區間及 p value

> [!flow] Step 5｜FDR Correction
> 進行多重比較校正

> [!flow|red end] Step 6｜Figure 4a
> Adiponectin：Enhancer enrichment，OR = 8.82