---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# SGBS Adipocyte Analysis
- SGBS (Simpson–Golabi–Behmel syndrome)
	- SGBS pre-adipocytes 是一種人類脂肪前驅細胞模型，在適當條件下，細胞可以逐漸分化，並表現脂肪細胞的相關特徵
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- 作者從血液 EWAS 發現cg02235049 的 DNA 甲基化程度，與血液中 Adiponectin 濃度呈負向關聯，並想知道這個 CpG 的甲基化程度，是否可能與製造 Adiponectin 的基因 ADIPOQ 表現有關，但卻有組織特異性（tissue specificity）的問題
	  
	  > [!table-both]
> | 比較項目 | 血液免疫細胞 | 脂肪細胞 |
> |:---:|:---:|:---:|
> | 可以測到 cg02235049 甲基化嗎？ | 可以 | 可以 |
> | ADIPOQ 是否有明顯表現？ | 幾乎沒有 | 有 |
> | 是否適合研究 ADIPOQ 的表現調控？ | 不理想 | 更合適 |
> | cg02235049 的染色質狀態 | 相對受抑制 | 位於 enhancer 區域 |
		- 同一段 DNA 序列，在不同細胞中可能處於不同的染色質狀態，因此功能也可能不同
	- 因此作者下載其他研究已公開的資料，重新分析
	  
	  > [!table-both]
> | 項目 | 原文方法 |
> |:---:|:---:|
> | 資料庫 | GEO（Gene Expression Omnibus） |
> | R 工具 | GEOquery |
> | DNA 甲基化 | Illumina HumanMethylation450 BeadChip |
> | RNA 表現 | Illumina HumanHT-12 V4.0 expression BeadChip |
> | 具有完整配對資料的樣本 | 38 |
> | 分化日期 | Day 0、1、2、4、8、16 |
		- X 軸 : cg02235049 DNA methylation
			- M：甲基化訊號
			- U : 未甲基化訊號
			- α：用來穩定計算的偏移量
			  $$
			  \beta_{\text{methylation}}\approx\frac{M}{M+U+\alpha}
			  $$
	  - Y 軸 : ADIPOQ RNA expression，測量 ADIPOQ RNA 表現的探針 ID 是 ILMN_1775045
		  - 標準化 RNA 表現數據，在 log₂ 轉換的情況下，原始表現量加倍，log₂ 數值增加 1
			$$
			\log_2 CPM\\\\
			\log_2(100)\approx6.64\\\\
			\log_2(200)\approx7.64\\\\
			7.64-6.64=1
			$$
	- SGBS 分析沒有再進行 RIN transformation
		- Pearson Correlation


# Pearson Correlation
- 目的是想知道相關性的程度高低
- Pearson r 的範圍
	- 正負號 : 描述方向
	- 絕對值 : 描述線性相關強度
	- r = 0 : 表示沒有線性相關，不表示完全沒有其他形式的關係
	  $$
	  -1\le r\le1
	  $$
	  
	  > [!flow-row|3col]
> > [!flow|outline end] 正相關
> > <div style="position:relative; height:150px; margin:12px 8px 16px; border-left:2px solid #333; border-bottom:2px solid #333;">
> >   <div style="position:absolute; left:10%; bottom:12%; width:12px; height:12px; border-radius:50%; background:#5285ba;"></div>
> >   <div style="position:absolute; left:24%; bottom:27%; width:12px; height:12px; border-radius:50%; background:#5285ba;"></div>
> >   <div style="position:absolute; left:39%; bottom:42%; width:12px; height:12px; border-radius:50%; background:#5285ba;"></div>
> >   <div style="position:absolute; left:54%; bottom:58%; width:12px; height:12px; border-radius:50%; background:#5285ba;"></div>
> >   <div style="position:absolute; left:69%; bottom:73%; width:12px; height:12px; border-radius:50%; background:#5285ba;"></div>
> >   <div style="position:absolute; left:84%; bottom:89%; width:12px; height:12px; border-radius:50%; background:#5285ba;"></div>
> > </div>
> > <span style="color:#777; font-size:0.9em;">r 趨近 +1</span>
>
> > [!flow|outline end] 無明顯線性相關
> > <div style="position:relative; height:150px; margin:12px 8px 16px; border-left:2px solid #333; border-bottom:2px solid #333;">
> >   <div style="position:absolute; left:8%; bottom:88%; width:12px; height:12px; border-radius:50%; background:#858a94;"></div>
> >   <div style="position:absolute; left:20%; bottom:20%; width:12px; height:12px; border-radius:50%; background:#858a94;"></div>
> >   <div style="position:absolute; left:38%; bottom:59%; width:12px; height:12px; border-radius:50%; background:#858a94;"></div>
> >   <div style="position:absolute; left:54%; bottom:11%; width:12px; height:12px; border-radius:50%; background:#858a94;"></div>
> >   <div style="position:absolute; left:69%; bottom:80%; width:12px; height:12px; border-radius:50%; background:#858a94;"></div>
> >   <div style="position:absolute; left:88%; bottom:43%; width:12px; height:12px; border-radius:50%; background:#858a94;"></div>
> > </div>
> > <span style="color:#777; font-size:0.9em;">r 接近 0</span>
>
> > [!flow|outline end] 負相關
> > <div style="position:relative; height:150px; margin:12px 8px 16px; border-left:2px solid #333; border-bottom:2px solid #333;">
> >   <div style="position:absolute; left:10%; bottom:89%; width:12px; height:12px; border-radius:50%; background:#b6645c;"></div>
> >   <div style="position:absolute; left:24%; bottom:73%; width:12px; height:12px; border-radius:50%; background:#b6645c;"></div>
> >   <div style="position:absolute; left:39%; bottom:59%; width:12px; height:12px; border-radius:50%; background:#b6645c;"></div>
> >   <div style="position:absolute; left:54%; bottom:43%; width:12px; height:12px; border-radius:50%; background:#b6645c;"></div>
> >   <div style="position:absolute; left:69%; bottom:28%; width:12px; height:12px; border-radius:50%; background:#b6645c;"></div>
> >   <div style="position:absolute; left:84%; bottom:13%; width:12px; height:12px; border-radius:50%; background:#b6645c;"></div>
> > </div>
> > <span style="color:#777; font-size:0.9em;">r 趨近 −1</span>
- 假設以下資料
  
  > [!table-both]
> | 樣本 | X：甲基化 | Y：RNA 表現 |
> |:---:|:---:|:---:|
> | A | 0.20 | 9 |
> | B | 0.30 | 6 |
> | C | 0.40 | 8 |
> | D | 0.50 | 5 |
> | E | 0.60 | 7 |
	1. 計算 X 和 Y 的平均
	   $$
	   \bar X=\frac{0.2+0.3+0.4+0.5+0.6}{5}=0.4\\\\
	\bar Y=\frac{9+6+8+5+7}{5}=7
	   $$
   1. 計算每個數值和平均的差距
      
      > [!table-both]
> | 樣本 | $X_i-\bar{X}$ | $Y_i-\bar{Y}$ | 相乘 |
> |:---:|:---:|:---:|:---:|
> | A | −0.2 | +2 | −0.4 |
> | B | −0.1 | −1 | +0.1 |
> | C | 0 | +1 | 0 |
> | D | +0.1 | −2 | −0.2 |
> | E | +0.2 | 0 | 0 |
> | **總和** | | | **−0.5** |
		- 為了看 X 和 Y 是否往相同方向移動，將 XY 相乘，如果負的乘積占比較多，就可能產生負相關
			- X 高於平均、Y 也高於平均：乘積為正
			- X 低於平均、Y 也低於平均：乘積為正
			- X 高於平均、Y 低於平均：乘積為負
	1. 計算平方偏差
	   $$
	   \sum(X_i-\bar X)^2 =0.04+0.01+0+0.01+0.04=0.10\\\\
	   \sum(Y_i-\bar Y)^2 =4+1+1+4+0=10
	   $$
   1. 代入 Pearson 公式
      $$
      r=\frac{\sum(X_i-\bar X)(Y_i-\bar Y)}{\sqrt{\sum(X_i-\bar X)^2\sum(Y_i-\bar Y)^2}}\\\\
      r=\frac{-0.5}{\sqrt{0.10\times10}}=\frac{-0.5}{1}=-0.5\\\\
      得到中等程度的負向線性相關
      $$
- Pearson r 和 Linear Regression 的 不同
  
  > [!table-both]
> | | Pearson correlation | Linear regression |
> |:---:|:---:|:---:|
> | 核心問題 | X 與 Y 的線性關係有多強？ | X 改變時，Y 的預測值如何改變？ |
> | 主要數字 | r | 斜率 $b$ |
> | 是否有單位 | 沒有 | 有，取決於 X 和 Y 的單位 |
> | 是否指定 X 與 Y | 數學上對稱 | 必須指定自變數 X 與應變數 Y |
- 以上述數值為例
	- Linear regression 公式
		- a : 截距
		- b : 斜率
		- ε : 誤差
		  $$
		  Y=a+bX+\varepsilon\\\\
		  b= \frac{\sum(X_i-\bar X)(Y_i-\bar Y)} {\sum(X_i-\bar X)^2}=\frac{-0.5}{0.10}=-5\\\\
		  a=\bar Y-b\bar X =7-(-5)(0.4)=9\\\\
		  Y=9-5X
		  $$
		- 斜率 −5 代表如果甲基化 β value 增加 0.1，RNA 表現的預測值平均下降 0.5 單位
- Pearson r 的 p value
	- t 檢定公式
	  $$
	  t=r\sqrt{\frac{n-2}{1-r^2}}=-0.5\sqrt{\frac{5-2}{1-(-0.5)^2}}=-0.5\sqrt{\frac{3}{0.75}}=-0.5\times2=-1
	  $$
	- 自由度
	  $$
	  df=n-2=3
	  $$
	- 使用 t 分布進行雙尾檢定，得到
	  $$
	  p\approx  0.391
	  $$
	- 雖然 r = −0.5，但 p = 0.391，未達到一般的 0.05 顯著性標準
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- n = 38
	- r = - 0.355
	- 計算
		1. 計算 r²
		   $$
		   r^2=(-0.355)^2=0.126025
		   $$
		2. 計算 1-r²
		   $$
		   1-r^2=1-0.126025=0.873975
		   $$
		3. 計算自由度
		   $$
		   df=n-2=38-2=36
		   $$
		4. 代入 t 公式
		   $$
		   t=-0.355\sqrt{\frac{36}{0.873975}}=-0.355\times6.418\approx-2.278
		   $$
		5. 計算雙尾 p value
		   $$
		   p=2P(T_{36}\leq-2.278)\approx0.02874\approx0.029
		   $$
	- r 只有 −0.355，卻具有統計顯著 (p = 0.029)，因為相關強度和統計證據同時受到樣本數影響，因此絕對值更大的 r，不一定會對應更小的 p value
	- 計算決定係數 R²
		- 如果把「影響 RNA 表現量高低的總原因」當作100 %，那麼「甲基化程度」大概只能解釋其中的 12.6 %，剩下的 87.4 % 是由其他未知的因素影響
		  $$
		  R^2=(-0.355)^2=0.126=12.6\ \%
		  $$
	- 計算 95% CI 的信賴區間
		- 將 Pearson correlation 進行 Fisher z 轉換
		  $$
		  \begin{aligned} z &= \frac{1}{2} \times \ln\left(\frac{1+r}{1-r}\right) \\\\ &= \frac{1}{2} \times \ln\left(\frac{1+(-0.355)}{1-(-0.355)}\right) \\\\ &= \frac{1}{2} \times \ln\left(\frac{0.645}{1.355}\right) \\\\ &= \frac{1}{2} \times \ln\ (0.4760) \\\\ &= \frac{1}{2} \times (-0.7423) \approx -0.371 \end{aligned}
		  $$
		- 標準誤差
		  $$
		  SE_z=\frac{1}{\sqrt{n-3}}=\frac{1}{\sqrt{35}}\approx0.169
		  $$
		- 95% CI<sub>z</sub>
		  $$
		  95\%CI_z=-0.371\pm1.96(0.169)= \ [-0.702,-0.040]
		  $$
		- 將95% CI<sub>z</sub> 轉回 r 的尺度 (95% CI<sub>r</sub>)
			- 公式
			  $$
			  	  \begin{aligned} z &= \frac{1}{2} \times \ln\left(\frac{1+r}{1-r}\right) \\\\ 
			  	  2z&= \ln\left(\frac{1+r}{1-r}\right) \\\\ 
			  	  e^{2z} &= \frac{1+r}{1-r} \\\\ 
			  	  e^{2z} (1-r)&= (1+r)\\\\ 
			  	  e^{2z} -r\times e^{2z} &= 1+r\\\\
			  	  e^{2z}-1 &= r+r\times e^{2z}\\\\
			  	  e^{2z}-1 &= r(e^{2z}+1)\\\\
			  	  r &= \frac{e^{2z}-1}{e^{2z}+1} \\\\
			  	  \end{aligned}
			  $$
			- 計算
			  $$
			  \begin{aligned} 
			  r(z=-0.702) &= \frac{e^{2z}-1}{e^{2z}+1} \\\\
			  &=\frac{e^{-0.702\times2}-1}{e^{-0.702\times2}+1}\\\\
			  &= \frac{0.2456-1}{0.2456+1}\\\\
			  &= \frac{-0.7544}{1.2456}\\\\
			  &\approx -0.606\\\\
			   r(z=-0.040) &= -0.040
			  \end{aligned}
			  $$
			-  95% CI<sub>r</sub>
			  $$
			  95\ \%CI_r\approx[-0.606,-0.040]
			  $$

---

# Summary
> [!flow] Step 1｜從 GEO 取得公開資料
> 使用 R 的 GEOquery 工具

> [!flow] Step 2｜取得兩種晶片資料
> DNA methylation：450K BeadChip
>
> RNA expression：HumanHT-12 V4.0

> [!flow] Step 3｜標準化與配對資料
> 取得 log₂CPM RNA 表現值及甲基化 β value
>
> 保留 38 筆具有完整配對資料的樣本

> [!flow] Step 4｜進行統計分析
> Pearson correlation + Linear regression

> [!flow|red end] Step 5｜Figure 6a
> **R = −0.355，p = 0.029**
>
> cg02235049 甲基化與 ADIPOQ 表現呈負相關