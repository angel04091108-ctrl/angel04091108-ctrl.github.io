---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# Linear Regression 線性迴歸
- ### 作者拿到每個人的甲基化數據後，到底怎麼知道這個 CpG 與 adiponectin 有沒有關係？
	- 假設研究者幫五個人測量了兩種數據：
		- Adiponectin concentration： 血液中的 adiponectin 濃度
		- DNA methylation β value： 某個 CpG 的甲基化程度
		  
		  |受試者|Adiponectin|CpG A methylation|
		  |:--:|:--:|:--:|
		  |A|2|0.80|
		  |B|4|0.69|
		  |C|6|0.62|
		  |D|8|0.49|
		  |E|10|0.41|
		  
		- 以這張數據來說，Adiponectin 從 2 增加到 10，而 DNA methylation 從 0.80 降到 0.41，看起來Adiponectin 越高，CpG A 的甲基化程度似乎越低，但需要一個方法來描述這種關係，於是將數據畫成圖
		 

			```dataviewjs
			this.container.style.minHeight = '420px';
			
			const leaf = this.container.closest('.workspace-leaf-content') || document.body;
			const allDomTables = Array.from(leaf.querySelectorAll('table'));
			const precedingDomTables = allDomTables.filter(tbl => (tbl.compareDocumentPosition(this.container) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0);
			
			let xAxisTitle = 'X 軸';
			let yAxisTitle = 'Y 軸';
			let points = Array.of();
			
			if (precedingDomTables.length > 0) {
			    const targetTbl = precedingDomTables.at(-1);
			    const rows = Array.from(targetTbl.querySelectorAll('tr'));
			    if (rows.length >= 2) {
			        const headers = Array.from(rows.at(0).querySelectorAll('th, td')).map(c => c.innerText.trim());
			        xAxisTitle = headers.at(1) || 'X 軸';
			        yAxisTitle = headers.at(2) || 'Y 軸';
			        points = rows.slice(1).map(tr => {
			            const cells = Array.from(tr.querySelectorAll('td, th')).map(c => c.innerText.trim());
			            return {
			                label: cells.at(0),
			                x: parseFloat(cells.at(1)),
			                y: parseFloat(cells.at(2))
			            };
			        }).filter(p => !isNaN(p.x) && !isNaN(p.y));
			    }
			}
			
			if (points.length < 2) {
			    const content = await dv.io.load(dv.current().file.path);
			    const allLines = content.split('\n');
			    const tableBlocks = Array.of();
			    let currentTable = Array.of();
			
			    for (const line of allLines) {
			        if (line.trim().startsWith('|')) {
			            currentTable.push(line);
			        } else if (currentTable.length > 0) {
			            tableBlocks.push(currentTable);
			            currentTable = Array.of();
			        }
			    }
			    if (currentTable.length > 0) {
			        tableBlocks.push(currentTable);
			    }
			
			    const validTables = tableBlocks.map(lines => {
			        const headerCols = (lines.at(0) || '').split('|').map(c => c.trim()).filter(c => c !== '');
			        const pts = lines.slice(2).map(row => {
			            const cols = row.split('|').map(c => c.trim()).filter(c => c !== '');
			            return {
			                label: cols.at(0),
			                x: parseFloat(cols.at(1)),
			                y: parseFloat(cols.at(2))
			            };
			        }).filter(p => !isNaN(p.x) && !isNaN(p.y));
			        return {
			            xAxisTitle: headerCols.at(1) || 'X 軸',
			            yAxisTitle: headerCols.at(2) || 'Y 軸',
			            points: pts
			        };
			    }).filter(t => t.points.length >= 2);
			
			    const fallbackTable = validTables.at(0);
			    if (fallbackTable) {
			        xAxisTitle = fallbackTable.xAxisTitle;
			        yAxisTitle = fallbackTable.yAxisTitle;
			        points = fallbackTable.points;
			    }
			}
			
			const n = points.length;
			const sumX = points.reduce((acc, p) => acc + p.x, 0);
			const sumY = points.reduce((acc, p) => acc + p.y, 0);
			const sumXY = points.reduce((acc, p) => acc + p.x * p.y, 0);
			const sumXX = points.reduce((acc, p) => acc + p.x * p.x, 0);
			const sumYY = points.reduce((acc, p) => acc + p.y * p.y, 0);
			
			const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
			const intercept = (sumY - slope * sumX) / n;
			const rNum = (n * sumXY - sumX * sumY);
			const rDen = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY));
			const rSquared = Math.pow(rNum / rDen, 2);
			
			const minX = Math.min(...points.map(p => p.x));
			const maxX = Math.max(...points.map(p => p.x));
			const regLine = Array.of(
			    { x: minX, y: slope * minX + intercept },
			    { x: maxX, y: slope * maxX + intercept }
			);
			
			const wrapper = this.container.createEl('div', {
			    attr: { 
			        style: 'max-width: 600px; min-height: 400px; margin: 16px 0; padding: 22px 26px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.03);' 
			    }
			});
			
			const cleanFontFamily = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans TC", "Microsoft JhengHei", sans-serif';
			
			const chartData = {
			    type: 'scatter',
			    data: {
			        datasets: Array.of(
			            {
			                label: '實驗數據',
			                data: points,
			                backgroundColor: 'rgba(141, 166, 184, 0.92)',
			                borderColor: '#ffffff',
			                borderWidth: 1.5,
			                pointRadius: 4.8,
			                pointHoverRadius: 6.8,
			                pointStyle: 'circle'
			            },
			            {
			                label: `y = ${slope.toFixed(3)}x + ${intercept.toFixed(3)}  (R² = ${rSquared.toFixed(3)})`,
			                data: regLine,
			                type: 'line',
			                borderColor: '#e29ca3',
			                backgroundColor: 'transparent',
			                borderWidth: 2.3,
			                fill: false,
			                pointRadius: 0,
			                pointStyle: 'line'
			            }
			        )
			    },
			    options: {
			        animation: false,
			        aspectRatio: 1.4,
			        plugins: {
			            title: {
			                display: false
			            },
			            legend: {
			                position: 'top',
			                align: 'end',
			                labels: {
			                    color: '#334155',
			                    usePointStyle: true,
			                    boxWidth: 8,
			                    padding: 18,
			                    font: { size: 14, weight: 'normal', family: cleanFontFamily }
			                }
			            },
			            tooltip: {
			                backgroundColor: 'rgba(51, 65, 85, 0.92)',
			                titleColor: '#ffffff',
			                bodyColor: '#ffffff',
			                titleFont: { size: 14, weight: 'bold', family: cleanFontFamily },
			                bodyFont: { size: 13.5, family: cleanFontFamily },
			                padding: 12,
			                cornerRadius: 8,
			                callbacks: {
			                    label: (ctx) => {
			                        const raw = ctx.raw;
			                        return raw.label 
			                            ? `${raw.label}: (${raw.x}, ${raw.y})` 
			                            : `回歸預測: (${raw.x}, ${raw.y.toFixed(3)})`;
			                    }
			                }
			            }
			        },
			        scales: {
			            x: {
			                grace: '10%',
			                grid: { 
			                    display: true,
			                    color: 'rgba(148, 163, 184, 0.22)' 
			                },
			                border: { color: '#94a3b8', width: 1.3 },
			                ticks: { color: '#475569', padding: 8, font: { size: 13.5, family: cleanFontFamily } },
			                title: { 
			                    display: true, 
			                    text: xAxisTitle, 
			                    color: '#334155',
			                    font: { size: 18, weight: 'normal', family: cleanFontFamily },
			                    padding: { top: 10 }
			                }
			            },
			            y: {
			                grace: '12%',
			                grid: { 
			                    display: true,
			                    color: 'rgba(148, 163, 184, 0.22)' 
			                },
			                border: { color: '#94a3b8', width: 1.3 },
			                ticks: { color: '#475569', padding: 8, font: { size: 13.5, family: cleanFontFamily } },
			                title: { 
			                    display: true, 
			                    text: yAxisTitle, 
			                    color: '#334155',
			                    font: { size: 18, weight: 'normal', family: cleanFontFamily },
			                    padding: { bottom: 10 }
			                }
			            }
			        }
			    }
			};
			
			window.renderChart(chartData, wrapper);
			
			```
		

		 - 從圖來看，==🟡兩個數值具有負向關聯的趨勢，而Linear regression 就是利用一條直線，描述這些數據之間的關係==
		  - 這條線稱為 ==🟡Regression line（迴歸線）==
		- 公式
		  $$
		  Y=a+bX
		  $$
		  |符號|名稱|例子中的意思|
		  |:--:|:--:|:--:|
		  |X|Independent variable (自變項)|Adiponectin 濃度|
		  |Y|Dependent variable (依變項)|DNA methylation β value|
		  |a|Intercept (截距)|X = 0 時，直線預測的 Y|
		  |b|==🟡Slope (斜率)==|==🟡X 每增加 1 單位，預測的 Y 改變多少==|
		  - 真正重要的是 b，也就是斜率
		  - 在簡單線性迴歸中，==🟡Effect size 就是我們剛剛算出的斜率 b==
		  - 一般線性迴歸使用的方法稱為 Ordinary Least Squares（OLS, 普通最小平方法)
			  - 假設你畫了一條線，每個人的實際甲基化數值，和直線預測的數值可能有一點差異，這個差異叫 Residual（殘差）
			  - 電腦會嘗試找出一條直線，使所有殘差的平方加總最小
			  - 平方是為了正負殘差互相抵銷，也希望較大的誤差受到更多重視
			  - 例如 : 當 adiponectin = 6，CpG A 的 methylation β value 約為 0.602，而我們表格中的實際測量值是 0.62，兩者很接近，但不完全相同
			    $$
			    Y=0.896-0.049X\\\\
			    Y=0.896-0.049(6)=0.602
			    $$
# ==🟡Standard Error==
- 用來==🟡描述「估計值的不確定性==」
	- 假設有2個研究的 effect size 相同，但估計精確度不同，研究B的SE較小，代表其effect size 的估計通常越精確
	  > [!table-left]
> |研究 A|數據很分散，迴歸斜率估計得不太精確|
> | :---: | :--- |
> |研究 B|數據更集中地呈現相同趨勢，迴歸斜率估計得比較精確|
	
		> [!flow|box] <span style="font-weight:700; color:var(--text-normal); font-size:1.1em;">研究 A</span>
> <div style="text-align:right; color:#888; font-size:0.85em;">SE = 0.10</div>
> <div style="position:relative; width:100%; height:155px; margin:8px 0;">
>   <div style="position:absolute; top:5px; left:50%; transform:translateX(-50%); font-size:1.4em; color:var(--text-normal);">−0.05</div>
>   <div style="position:absolute; top:35px; bottom:25px; left:60%; border-left:3px dashed #6c83a8;"></div>
>   <div style="position:absolute; top:70px; left:10.8%; width:78.4%; height:10px; background:#a9adb5; border-radius:6px;"></div>
>   <div style="position:absolute; top:64px; left:10.8%; height:22px; border-left:4px solid #a9adb5;"></div>
>   <div style="position:absolute; top:64px; left:89.2%; height:22px; border-left:4px solid #a9adb5;"></div>
>   <div style="position:absolute; top:61px; left:50%; transform:translateX(-50%); width:27px; height:27px; border-radius:50%; background:#6c83a8;"></div>
>   <div style="position:absolute; bottom:0; left:3%; width:94%; border-top:2px solid #aaaaaa;"></div>
> </div>
>
> SE 大 → 估計較不精確，真正的關聯斜率可能落在比較廣的範圍。

		> [!flow|box] <span style="font-weight:700; color:var(--text-normal); font-size:1.1em;">研究 B</span>
> <div style="text-align:right; color:#888; font-size:0.85em;">SE = 0.01</div>
> <div style="position:relative; width:100%; height:155px; margin:8px 0;">
>   <div style="position:absolute; top:5px; left:50%; transform:translateX(-50%); font-size:1.4em; color:var(--text-normal);">−0.05</div>
>   <div style="position:absolute; top:35px; bottom:25px; left:60%; border-left:3px dashed #6c83a8;"></div>
>   <div style="position:absolute; top:70px; left:46.1%; width:7.8%; height:10px; background:#6c83a8; border-radius:6px;"></div>
>   <div style="position:absolute; top:64px; left:46.1%; height:22px; border-left:4px solid #6c83a8;"></div>
>   <div style="position:absolute; top:64px; left:53.9%; height:22px; border-left:4px solid #6c83a8;"></div>
>   <div style="position:absolute; top:61px; left:50%; transform:translateX(-50%); width:27px; height:27px; border-radius:50%; background:#6c83a8;"></div>
>   <div style="position:absolute; bottom:0; left:3%; width:94%; border-top:2px solid #aaaaaa;"></div>
> </div>
>
> SE 小 → 估計較精確，對斜率有比較大的把握。
- SE 和 Standard Deviation (SD, 標準差) 的不同
  
	|SD（標準差）|SE（標準誤）|
	|:--:|:--:|
	|個別數據的分散程度|研究估計值的不確定性|
	<br>

# Probability Value (p value, 機率值)
- 定義為在虛無假設（H₀）為真的前提下，觀測到與實際樣本相同、或比實際樣本更極端結果的機率
	1. 先建立虛無假設
	   $$
	   H_0:\text{真正的迴歸斜率}=0 \
	   $$
	2. 假設 p value = 0.03
		- 如果真正的斜率是 0，而且統計模型的假設成立，那麼得到目前這麼極端或更極端結果的機率約為 3%
		- p ≤ 0.05：代表這種極端結果發生的機率非常低，因此拒絕虛無假設（H₀），認為結果具有「統計顯著性」（Statistically Significant）
		- p > 0.05：代表觀測到的差異可能是由隨機巧合造成，因此無法拒絕虛無假設，結果不具顯著性
- 計算
	- 先算出 Z，並用 Z 表（標準常態分布表）或統計軟體查出
  $$
  P\ (Z\leq-3.13)\approx0.00087
  $$
	- 意思是假設真正沒有關聯，Z 掉到 −3.13 以下的機率，只有約 0.087%
	- 0.00087來自一條叫做「標準常態分布」的鐘形曲線
		- ![[Pasted image 20261116105358.png]]
		- 在這條曲線下：
			- 整條曲線下方的總面積 = 1，也就是 100%
			- Z = −3.13 左邊的面積 ≈ 0.00087
			- Z = +3.13 右邊的面積 ≈ 0.00087
- 為了計算兩種極端情況正向或負向，需做雙尾檢定（two-tailed test），因此要乘以 2
  
  > [!table-both]
> ||Z 的範圍|機率|
> | :---: | :---: | :---: |
> |極端負向|Z ≤ −3.13|0.00087|
> |極端正向|Z ≥ +3.13|0.00087|
- 因為標準常態分布左右對稱，所以兩邊的機率一樣，把兩邊加起來
  $$
p=0.00087+0.00087 \approx0.00174\approx0.0017 = 0.017 \ \%
  $$
- 假設這個 CpG 和 Adiponectin 真的完全沒有關聯，在統計模型成立的情況下，得到像這次一樣極端、或更極端結果的機率，大約只有 0.17%，因此，這個結果對「沒有關聯」的假設提供了反對證據

# Z 檢定（標準常態分配)
- 研究估計的效果，距離「完全沒有效果」有幾個標準誤？
  $$
  Z=\frac{\text{Effect size}}{\text{SE}}
  $$
- 利用剛剛的例子，算出我們觀察到的估計值 −0.028，距離沒有關聯的 0，大約有 3.13 個標準誤那麼遠，且關聯方向為負向
   $$
  Z=\frac{\text{Effect size}}{\text{SE}}=\frac{-0.028}{0.00894} = -3.13
  $$
- 假設現實中，這個 CpG 的甲基化跟 Adiponectin 根本沒有關聯，也就是說，真正的 effect size = 0，但因為我們只抽取部分人做研究，所以就算真實關聯是 0，研究還是可能算出-0.005、+0.01、-0.015等數值，這些偏離 0 的結果，可能只是抽樣造成的
- 如果統計模型的假設成立，Z 會依照下圖的標準常態分布變動 :
	  ![[Pasted image 20261116102922.png]]
	- 看圖後發現
		- Z = 0：正中間，最常見
		- Z = ±1：仍然很常見
		- Z = ±2：比較少見
		- Z = ±3.13：已經在很外面的尾端，相當罕見
			- 代表假設真的完全沒有關聯，抽樣結果卻偏離 0 這麼遠，並不常見，接下來以 P value 表示不常見的程度
- Z檢定和T檢定差異
	- 
	  > [!table-both]
> ||Z檢定|t檢定|
> | :---: | :---: | :---: |
> |計算公式|β/SE|β/SE|
> |曲線形狀|固定不變的標準鐘形曲線|隨自由度（與樣本數有關）改變。樣本越少，尾巴越厚（胖）|
> |不確定性考量|假設母體變異數已知，或樣本數大到估計誤差可忽略|因為真實變異數未知、只能用樣本推估，刻意把尾巴加厚來懲罰小樣本的不確定性|
> |相同數字下的 p-value|較小（較容易顯著）。例如Z=2.0，雙尾p約等於0.0455|較大（較保守）。例如樣本數只有 10 人 (df=9)且t=2.0，雙尾p約等於0.0766（不顯著）|

# SE 和 p value 的關係
- 假設兩個研究都有相同的 effect size = −0.05
	- 研究 A 的 SE 很大，代表 −0.05 這個斜率估計很不精確，因此，即使真正的斜率是 0，也不難因為抽樣變動而觀察到 −0.05，所以 p value較大
	- 研究 B 的 SE 非常小，代表 −0.05 相對於估計的不確定性而言，是一個很明顯的偏離，所以研究 B 通常會得到更小的 p value。
		  
		> [!table-both]
> | | 研究 A | 研究 B |
> | :---: | :---: | :---: |
> | Effect size | -0.05 | -0.05 |
> | SE | 0.10 | 0.01 |
> | 統計證據 | 較弱 | 較強 |
- t-test for regression coefficients (一般迴歸係數的 t 檢定)
	- 用來檢驗模型中的個別解釋變數（自變數）對依變數是否具有顯著的線性影響
	  $$
	  t=\frac{\text{Effect size}}{SE}
	  $$
	- 代入剛才的假設數據
	  
	  > [!table-both]
> | | 研究 A | 研究 B |
> | :---: | :---: | :---: |
> | Effect size | -0.05 | -0.05 |
> | SE | 0.10 | 0.01 |
> | t 值 | -0.5 | -5 |
		- 研究 B 的 t 值絕對值比較大，代表估計的斜率相對於 SE，距離 0 更遠
	- Effect size 決定估計的方向和大小；SE 決定這個估計有多精確；p value 則幫助我們判斷數據對「沒有關聯」這個假設提供多少反對證據




# Multiple linear regression（多變項線性迴歸）
- 除了比較原本的原因外，還需要考慮別的因素，進行統計調整
- 公式 (其中每一個 X，代表一個需要納入分析的變數)
  $$
  Y=a+b_1X+b_2X+b_3X+...\\\\
  $$
	- 以此篇文獻為例
		- [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
		- 原文 Methods 第 129 頁，Equation 1$$
		  \begin{aligned} \mathrm{DNAm}_{\beta}={}&\beta_0+\beta_1\ln(\mathrm{Adipokine})\\ &+\beta_2\mathrm{Age}+\beta_3\mathrm{Sex}\\ &+\beta_4\mathrm{CD8T}+\beta_5\mathrm{CD4T}\\ &+\beta_6\mathrm{NK}+\beta_7\mathrm{Mono}\\ &+\beta_8\mathrm{Technical\ factors} \end{aligned}
		  $$
		- ==🟣每個 CpG 要各自做一次多元線性迴歸，每次迴歸會同時估計 Adiponectin β、Age β、Sex β 等係數。但 Figure 1 主要取出 Adiponectin β，並比較不同模型調整前後的變化==
		- 此公式希望比較不同 adiponectin 濃度的人，但同時考慮年齡、性別及血球組成，也就是在其他已納入模型的因素相同時，adiponectin 的差異與 DNA methylation 有多大關聯
		- ==🟣β$_1$是我們真正想要的關聯係數==
		- ### 為什麼作者要對 Adiponectin 取 ln？
			- 因為 adipokine 的血液濃度可能呈現右偏分布，少部分人濃度特別高
			- 對數轉換可以減少分布偏斜，並讓模型以比例變化的尺度描述關聯
			- β1的意思是當 ln(adiponectin) 增加 1 單位時，在其他模型變數保持相同的條件下，DNA methylation β value 的預測改變量

---
# Summary

> [!flow|next] CpG 1
> 線性迴歸 → effect size、SE、p value

> [!flow|dots] CpG 2
> 線性迴歸 → effect size、SE、p value

> [!flow] 超過 40 萬個 CpG
> 逐一分析與 adiponectin 或 leptin 的關聯

> [!flow|blue|end] Meta-analysis + FDR correction + Sensitivity analyses
> 整合五組研究、控制大量比較的錯誤發現，並確認關聯的穩定性
