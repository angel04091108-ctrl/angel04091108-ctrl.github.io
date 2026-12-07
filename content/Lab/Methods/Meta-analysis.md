---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# ==🟣Meta-analysis 統合分析==
- ==🟣Cohort 研究群體==
	- ==🟣在特定時間或條件下，具有共同特徵並被納入同一項分析的一群樣本或受試者==
	- 以此篇文獻為例，有5個Cohorts
		- [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
		- ### 作者想知道同一個 CpG 的 methylation，是否與血液 adiponectin 濃度有關？
		  > [!table-both]
> |縮寫|全名|國家／地區|樣本規模與主要研究特色|
> | :---: | :---: | :---: | :--- |
> |KORA|Cooperative Health Research in the Region of Augsburg|德國（奧格斯堡地區）|針對南德一般成年族群的長期追蹤研究，擁有極豐富的臨床表型、代謝體（Metabolomics）與表觀遺傳（DNA 甲基化）數據，常用於代謝疾病與心血管研究|
> |LLS|Leiden Longevity Study|荷蘭（萊頓）|專注於長壽與健康老化的家族世代研究，招募長壽手足及其子女與配偶，是老化生物學、代謝組學與表觀遺傳時鐘（Epigenetic clock）的核心資料庫|
> |TwinsUK|UK Adult Twin Registry|英國|英國最大的成人雙胞胎資料庫（約 12,000 至 13,000 名雙胞胎）。透過同卵與異卵雙胞胎的對照，能精準區分遺傳因素與環境／生活習慣對疾病、腸道菌相及多體學特徵的影響|
> |LifeLines DEEP|LifeLines DEEP Cohor|荷蘭（北部地區）|母計畫 LifeLines 擁有超過 16.5 萬人的三代同堂數據，而 DEEP 是從中精選約 1,500 人的深度多體學子世代。同步採集了全基因體、轉錄體、甲基化、代謝體與腸道菌相，是系統流行病學的重要資源|
> |SHIP-TREND|Study of Health in Pomerania - TREND|德國（東北部波美拉尼亞地區）|針對北德一般成年人的大型健康調查（約 4,420 人），與南德的 KORA 形成地理對比。特色是極為全面的全身健康檢查（包含全身 MRI 影像、牙科、代謝體與基因體數據）|
	- 五個 Cohorts 分別包含不同的受試者，因此，==🟣每個 Cohort 都會先執行自己的 Linear regression，但是是整合各 Cohort 的統計結果，而不是把所有人的原始資料直接放進同一個迴歸模型==

		> [!flow-row]
> > [!flow] KORA
> > Effect size + SE
>
> > [!flow] LLS
> > Effect size + SE

		> [!flow-row]
> > [!flow] TwinsUK
> > Effect size + SE
>
> > [!flow] LifeLines DEEP
> > Effect size + SE

		> [!flow] SHIP-TREND
> Effect size + SE

		> [!flow|red] Meta-analysis
> 整合相同 CpG 的研究結果

		> [!flow|outline|end] 一個合併後的 Effect size、SE 和 p value


	- ### 為什麼不能直接取平均？
		- 假設研究者分析同一個 CpG，直接平均
		  > [!table-both]
> ||Cohort A|Cohort B|
> | :---: | :---: | :---: |
> |Effect size|-0.02|-0.06|
> |SE|0.01|0.02|

	  
	  
		$$
		\frac {-0.02+(-0.06)} {2} = -0.04
		$$
		- 但Cohort A 的 SE 比較小，代表它的 effect size 估計比較精確，可是直接平均時，A 和 B 各占 50%，並不合理，因此，作者使用的方法Inverse-variance weighting（反變異數加權）有考慮到 SE

# ==🟡Inverse-variance weighting（反變異數加權）==
- 概念 : ==🟡估計越精確的研究，獲得越大的權重==
- 計算 :
  $$
  w=\frac{1}{SE^2}\\\\
  w\ 代表\ weight（權重）
  $$
- 假設
  
  > [!table-both]
> ||Cohort A|Cohort B|
> | :---: | :---: | :---: |
> |Effect size|-0.02|-0.06|
> |SE|0.01|0.02|
- 則
	$$
	w_A=\frac {1}{0.01^2}=10000\\\\
	w_B=\frac {1}{0.02^2}=2500\\\\
	w_A : w_B = 10000 : 2500 = 4 : 1
	$$
- 這代表 Cohort A 的權重是 Cohort B 的四倍，換成百分比後，A 對合併結果的影響比較大
  
    > [!table-both]
> ||Cohort A|Cohort B|
> | :---: | :---: | :---: |
> |Effect size|-0.02|-0.06|
> |SE|0.01|0.02|
> |權重比例|80%|20%|


# ==🟡Fixed-effects meta-analysis==
- 假設各 Cohort 正在估計同一個真正的關聯程度，然後讓估計比較精確的研究佔比較大的權重，計算出一個合併結果
- 可以用 Metal 電腦分析工具直接算
- 以上述例子為例
  $$
  \begin{aligned} \beta_{\text{meta}}&=(-0.02\times0.8)\\ &\quad+(-0.06\times0.2)\\ &=-0.016-0.012\\ &={-0.028} \end{aligned} 
  $$
  > [!flow|box] 兩種合併方式的比較
> > [!flow-row]
> > > [!flow|stat] 直接平均
> > > -0.040
> >
> > > [!flow|stat] 加權平均
> > > -0.028
>
> 因為 Cohort A 的估計比較精確，所以合併結果 -0.028 更靠近 A 的 -0.02。
- 如果有五個 Cohorts，把每個研究的 effect size 乘上權重，加總後再除以權重總和，公式可以寫成：
  $$
\beta_{\text{meta}} = \frac{\sum_{i} w_i \cdot \beta_i}{\sum_{i} w_i}
  $$

# Meta-analysis 合併後的SE
-  公式 : 
$$
SE_{\text{meta}}=\sqrt{\frac{1}{\sum_i w_i}}
$$
- 利用剛剛的例子：
  $$
SE_{\text{meta}}= \sqrt{\frac{1}{10,000+2,500}}=0.00894
  $$
- 比較一下， 合併後的 SE 比兩個 Cohorts 各自的 SE 都小，代表在此例及模型假設下，整合研究結果提高了估計的精確度
  > [!table-both]
> ||Effect size|SE|
> | :---: | :---: | :---: |
> |Cohort A|-0.02|0.01|
> |Cohort B|-0.06|0.02|
> |Meta-analysis|-0.028|0.00864|

# ==🟡Heterogeneity 異質性==
- ==🟡不同研究估計的效果，是否存在超出抽樣誤差所能合理解釋的差異==
- ==🟡I² : 量化這種異質性的統計指標==
  
  |I²|初步理解 (非絕對標準)|
|:--:|:--:|
|0%|沒有觀察到超出抽樣誤差的異質性|
|25%|可能有較低程度的異質性|
|50%|可能有中等程度的異質性|
|75% |可能有較高程度的異質性|
- 以此篇文獻為例
	- [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- ==🟣作者設定 I² ≥ 80%，就把該 CpG 排除，但沒有任何 CpG 因為 I² ≥ 80% 而被排除==

# ==🟡bacon 電腦分析工具==
- ==🟡檢查大量統計檢定結果的分布，有沒有整體偏移==
- 有 2 種可能
	- 
> [!flow|box] <span style="background:#f5e8de; color:#936749; padding:4px 10px; border-radius:12px; font-size:0.95em;">問題 A：Bias（偏差）</span>
> **體重計每次都多顯示 5 公斤。**
>
> - 真實 50 → 顯示 55
> - 真實 60 → 顯示 65
> - 真實 70 → 顯示 75
>
> 所有測量值都往同一個方向偏移。
>
> ---
>
> <span style="background:#f5e8de; color:#936749; padding:4px 10px; border-radius:12px; font-size:0.95em;">問題 B：Inflation（統計量膨脹）</span>
>
> **體重計顯示的數字波動過大。**
>
> 例如同一個人反覆量測，結果遠比預期更分散。
>
> 對 EWAS 而言，可以把它想成：統計檢定的 Z 值整體比預期更極端。
		1. Bias（偏差）
			- Bias ≈ 0： 沒有觀察到明顯的整體統計量偏移
		2. Inflation（統計量膨脹）
			- Inflation ≈ 1： 統計量的分散程度沒有觀察到明顯膨脹
- ==🟡假設某個 Cohort 的統計分析存在系統性問題，可能導致很多 CpG 的統計結果一起偏移，或產生過多極端的 Z 值，導致原本沒有關聯的 CpG，也可能更容易得到很小的 p value，所以用bacon檢查這批統計結果是否存在整體偏差或膨脹==

---

# Summary

> [!flow] Step 1 | 各個 Cohort 進行 EWAS
> 每個 CpG 得到 effect size、SE、p value
<br>

> [!flow] Step 2 | 資料品質篩選
> 排除部分問題探針、樣本數不足等結果

> [!flow] Step 3 | bacon
> 校正統計結果的偏差與膨脹

> [!flow] Step 4 | METAL
> 使用 fixed-effects meta-analysis 整合 Cohorts

> [!flow] Step 5 | 檢查 I²
> 評估研究間異質性

> [!flow|blue|end] Step 6 | FDR 與敏感度分析
> 篩選具有統計證據且對額外調整相對穩定的 CpG
