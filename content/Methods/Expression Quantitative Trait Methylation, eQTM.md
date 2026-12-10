---
tags: dnamethylation
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
---
# Gene Expression 基因表現
- 細胞將儲存在 DNA 中的遺傳訊息，透過轉錄與轉譯等步驟，合成具功能性的蛋白質或 RNA 分子，進而展現出各種生物性狀的過程
  
  > [!flow|box] &#8203;
> > [!flow] DNA（基因）
> > 儲存遺傳資訊
>
> > [!flow] mRNA
> > 基因被轉錄成 RNA
>
> > [!flow|end] Protein（蛋白質）
> > RNA 被翻譯成蛋白質
- 研究中常透過測量 mRNA 的量來評估基因表現
	- Gene A 的 mRNA 很多：表示這個基因的轉錄活動可能較高
	- Gene A 的 mRNA 很少：表示這個基因的轉錄活動可能較低
- mRNA 多不一定代表最後的蛋白質也一定多，因為中間還有其他調控過程


# Expression Quantitative Trait Methylation, eQTM
- 主要研究某個 CpG 的 DNA 甲基化程度，是否與某個基因的 RNA 表現量存在統計關聯
	- EWAS 和 eQTM 差異
	  
		> [!table-both]
> | | EWAS | eQTM |
> |---|---|---|
> | 主要目的 | 找出與 Adiponectin 有關的 CpG | 找出與基因 RNA 表現有關的 CpG |
> | 自變數 X | log 轉換後的 Adiponectin | CpG 甲基化程度 |
> | 應變數 Y | CpG 甲基化程度 | 經轉換的 RNA 表現量 |
> | 統計方法 | 線性迴歸 | 線性迴歸 |
- 假設研究者想知道 cgA 這個 CpG 的甲基化程度，是否與 Gene X 的 RNA 表現有關？並得到以下資料：
	- 
	  | 受試者 | cgA 甲基化程度	 | Gene X 的 RNA 表現量 |
|:---:|:---:|:---:|
| A | 20% | 9 |
| B | 30% | 8 |
| C | 40% | 6 |
| D | 50% | 4 |
| E | 60% | 3 |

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


	- 發現甲基化程度越高，RNA 表現量越低，這代表cgA 甲基化程度與 Gene X 的 RNA 表現量呈現負向關聯（negative association）
	- 如果用統計分析確認這個關聯顯著，就可以把它視為一個 eQTM 關聯
	- 但還不能說一定是甲基化增加，直接造成 RNA 下降
- 以這篇文獻為例
	- [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	1. 作者在 EWAS 中找到了 73 個與 Adiponectin 相關的 CpG，並且想知道這些 CpG 是否與附近基因的表現量有關，因此使用了一個名為 BIOS consortium 的資料集
	  > [!flow|box] BIOS Consortium
> <div style="font-size: 1.8em; font-weight: 600; color: var(--text-normal); margin-bottom: 10px;">3,152 人</div>
>
> **同一批受試者具有：**
>
> - 血液 DNA 甲基化資料。
> - 血液基因 RNA 表現資料。
		- 這個 BIOS 資料集是用來進行後續整合分析的資料來源，不代表前面 EWAS 的 2,791 位受試者全部都是同一群人
	1. 把RNA 資料進行 Normalization
		1. Counts Per Million, CPM
			- 每一百萬個測序讀數中，有多少讀數對應到特定基因，並讓不同樣本的讀數具有可比較性
			- 假設研究者使用 RNA 定序來測量基因表現，只看 Gene X 的原始讀數的話，B 的 Gene X 表現量是 A 的兩倍，但其實 B 的總測序讀數也是 A 的兩倍，所以不能直接比較，要用 CPM 將其標準化
				  > [!table-both]
> | 受試者 | 總讀數 | Gene X 原始讀數 |
> |:---:|:---:|:---:|
> | A | 1,000,000 | 100 |
> | B | 2,000,000 | 200 |
			- 簡化的公式
 			  $$
 			 CPM= \frac{\text{某基因的讀數}}{\text{總讀數}} \times1,000,000 \\\\
 			 CPM_A=\frac{100}{1,000,000}\times1,000,000=100\\\\
 			 CPM_B=\frac{200}{2,000,000}\times1,000,000=100 
 			  $$
	 			  
	 			  > [!table-both]
> | 受試者 | 總讀數 | Gene X 原始讀數 | CPM |
> |:---:|:---:|:---:|:---:|
> | A | 1,000,000 |100 | 100 |
> | B | 2,000,000 |200 | 100 |
			- 標準化後，兩人的相對基因表現量其實相同，但實際的 RNA 定序標準化還可能考慮其他因素
		1. log₂ transformation
			- 假設不同基因的 CPM如下表，數值差異非常大
				  
				  > [!table-both]
> | 基因 | CPM |
> |:---:|:---:|
> | Gene A | 1 |
> | Gene B | 10 |
> | Gene C | 100 |
> | Gene D | 1,000 |
> | Gene E | 10,000 |
			- 如果直接拿這種數據進行分析，極大數值可能對結果產生很大的影響，因此研究者常使用 log transformation，將其轉成較小的數值
			  $$
			  \log_2(1)=0\\\\
			  \log_2(10)\approx3.32\\\\
			  \log_2(100)\approx6.64\\\\
			  \log_2(1000)\approx9.97
			  $$
				  > [!table-both]
> | CPM | log₂(CPM) |
> |:---:|:---:|
> | 1 | 0 |
> | 10 | 3.32 |
> | 100 | 6.64 |
> | 1,000 | 9.97 |
> | 10,000 | 13.29 |
			- log₂ 還有一個特點就是「原始數值增加兩倍，log₂ 值就增加 1」
			  $$
			  \log_2(200)-\log_2(100)=1
			  $$
	  1. Rank inverse normal（RIN）transformation, RIN transformation
		  - 把數據依照大小排序，再轉換成比較接近常態分布的數值
		  - 假設原本某個基因的 RNA 表現量如下表，但如果直接使用原始數值，這個 E 的極端值可能對統計模型產生很大的影響
				
				> [!table-both]
> | 受試者 | RNA 表現量 |
> |:---:|:---:|
> | A | 2 |
> | B | 3 |
> | C | 4 |
> | D | 5 |
> | E | 100 |
				- 所以 RIN 先進行排名，並根據排名，轉換成標準常態分布上的數值
					1. 把「名次」變成「贏過全班的百分比」（累積機率）
						- 公式
						  $$
						  (名次 - 0.5) ÷ 總人數
						  $$
					   > [!table-both]
> | 名次（受試者） | 計算方式 | 百分位 | 說明 |
> |:---:|:---:|:---:|:---:|
> | 第 1 名（A） | $(1 - 0.5) \div 5$ | **10%** | 站在整隊最前面 10% 的位置 |
> | 第 2 名（B） | $(2 - 0.5) \div 5$ | **30%** | — |
> | 第 3 名（C） | $(3 - 0.5) \div 5$ | **50%** | 剛好站在正中間 |
> | 第 4 名（D） | $(4 - 0.5) \div 5$ | **70%** | — |
> | 第 5 名（E） | $(5 - 0.5) \div 5$ | **90%** | 代表他贏過了 90% 的人 |
					2. 拿著「百分比」，去查「鐘形山丘」的座標，這就是 Inverse normal
						- 想像有一座標準的「鐘形山丘」（標準常態分布），山頂的正中央座標是 **0**，往左邊走是負數（-1, -2...），往右邊走是正數（+1, +2...）
						- 從山丘的最左邊開始塗顏色，塗滿「上面算出的百分比」面積後，停下來的那個地面座標，就是轉換後的數字
							  ![[Pasted image 20261118144424.png]]
					  > [!table-both]
> | 受試者 | RNA 表現量 | 排名 | RIN 轉換後的數值 |
> |:---:|:---:|:---:|:---:|
> | A | 2 | 1 | -1.28 |
> | B | 3 | 2 | -0.52 |
> | C | 4 | 3 | 0 |
> | D | 5 | 4 | +0.52 |
> | E | 100 | 5 | +1.28 |
				- RIN 的目的為
					- 減少極端值對分析的影響
					- 改善基因表現數據的分布
					- 讓後續統計分析更穩定
	1. 選擇 CpG 和基因
		- 作者先找出距離每個 CpG 位置前後 100 kb 範圍內的基因，因為DNA 甲基化主要透過影響鄰近啟動子或增強子來調控基因轉錄，且不是每個 CpG 都只會與最近的基因有關
			- kb = kilobase
			- 100 kb = 100,000 個 DNA 鹼基的長度
			- 假設某個 CpG 附近有 Gene A、Gene B、Gene C，就檢查以下3者關係，然後透過線性迴歸分析兩者的關係，並調整年齡、性別、技術因素及血液細胞組成等變數
				- CpG 甲基化 ↔ Gene A 表現
				- CpG 甲基化 ↔ Gene B 表現
				- CpG 甲基化 ↔ Gene C 表現
		- 作者利用 Ensembl 的基因位置資料建立這些候選配對
	2. 用 Multiple linear regression 進行eQTM 統計，並用 FDR 校正
		- 得到結果
		  <br>
			  > [!flow|box] eQTM：CpG–Gene 配對分析
> > [!flow-row]
> > > [!flow|stat] 總共檢定
> > > 1,069 組
> >
> > > [!flow|green stat] 達 FDR 顯著標準
> > > <span style="color: #2e6f36;">227 組</span>
>
> 約有 21.2% 的受檢定 CpG–Gene 配對達到統計顯著性。
		- 研究結果另外指出
			- 71.5% 的顯著 CpG–Gene 配對為負向關聯
			- 在 Adiponectin 的 73 個 CpG 中，有 35 個與 46 個基因的表現顯著相關
			- 因為 1 個 CpG 不一定只與一個基因的表現有關，所以 35 個 CpG 可以對應 46 個基因
				<br>
				> [!flow-row]
> > [!flow|stat] EWAS 找到的 Adiponectin CpG
> > 73 個
>
> > [!flow|green stat] 與基因表現量相關的 CpG
> > <span style="color: #2e6f36;">35 個</span>
	-  作者發現 cg11851174 的甲基化程度與 SREBF1 的表現量呈負向關聯
	  $$
	  \beta=-0.004\\\\
	  p_{\mathrm{FDR}}=8.3\times10^{-5} 
	  $$
		  - Effect size 為負，表示負向關聯
		  - FDR 校正後的 p value 很小
	  - 因此，有統計證據支持 cg11851174 甲基化與 SREBF1 表現之間存在關聯

---

# Summary
> [!flow] Step 1｜BIOS 資料
> 3,152 人的 DNA 甲基化與 RNA 資料

> [!flow] Step 2｜RNA 標準化
> CPM → log₂ CPM → RIN

> [!flow] Step 3｜建立配對
> CpG 與前後 100 kb 的基因

> [!flow] Step 4｜多元線性迴歸
> Y：RNA 表現；X：甲基化

> [!flow] Step 5｜調整其他因素
> 年齡、性別、技術因素、細胞組成

> [!flow|green] Step 6｜統計檢定
> Effect size、SE、t value、p value

> [!flow|green] Step 7｜FDR 校正
> 篩選顯著 CpG–Gene 配對

> [!flow|red end] Step 8｜解讀結果
> 35 個 Adiponectin CpG 與 46 個基因相關