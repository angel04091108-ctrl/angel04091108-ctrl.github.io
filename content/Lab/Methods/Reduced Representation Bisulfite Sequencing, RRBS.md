---
相關文獻:
  - "[[Lab/Paper/Preparation of reduced representation bisulfite sequencing libraries for genome-scale DNA methylation profiling.md]]"
tags: dnamethylation
---
[[Preparation of reduced representation bisulfite sequencing libraries for genome-scale DNA methylation profiling]]
# Methylation-Insensitive Restriction Enzyme, Mspl
- 它可以辨識特定 DNA 序列並切割
	- > [!flow|blue] DNA 辨識序列
> <span style="font-family: SF pro text; font-size: 1.6em; font-weight: 700; letter-spacing: 0.12em;">5′-CCGG-3′</span>
> 
> 辨識特定的 DNA 序列

		> [!flow|green end] DNA 切割位置
> <span style="font-family: SF pro text; font-size: 1.6em; font-weight: 700; letter-spacing: 0.12em;">5′-C<span style="color: #dc2626;">↓</span>CGG-3′</span>
>
> 切割發生在第一個 C 與第二個 C 之間
- 最特別的是它的切割通常不會受到辨識序列中 CpG 甲基化狀態的影響，且本身辨識的 CCGG 序列本身就包含 CpG，因此，MspI 切出的 DNA 片段，兩端與 CpG 位點具有直接關聯


# Bisulfite conversion 亞硫酸氫鹽轉換
- 為了知道哪個C帶有甲基，使用Bisulfite conversion 亞硫酸氫鹽轉換，讓有甲基化和沒有甲基化的 C 出現不同反應
	- 標準的 bisulfite treatment 中 :
	  
	  | **DNA 原本的狀態** | **經過 Bisulfite treatment** |
		| :---: | :---: |
		| 沒有甲基化的 C |轉換為 U（Uracil） |
		| 有甲基化的 C (5mC) | 主要保留為 C |
		> [!flow|box] <span style="font-size: 1.3em; font-weight: 700; color: var(--text-normal);">Bisulfite conversion 的判讀原理</span>
> > [!flow-row]
> > > [!flow|end] <span style="background: #dceee1; color: #287a49; padding: 3px 10px; border-radius: 12px; font-size: 0.85em;">未甲基化</span>
> > > <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;">
> > >   <div style="font-size: 1.8em; font-weight: 700; color: #222222;">C</div>
> > >   <div style="color: #777777;">↓</div>
> > >   <div style="font-size: 0.8em; color: #777777;">Bisulfite</div>
> > >   <div style="font-size: 1.8em; font-weight: 700; color: #222222;">U</div>
> > >   <div style="color: #777777;">↓</div>
> > >   <div style="font-size: 0.8em; color: #777777;">PCR</div>
> > >   <div style="font-size: 1.8em; font-weight: 700; color: #287a49;">T</div>
> > >   <div style="font-size: 0.85em; color: #333333;">定序讀到 T</div>
> > > </div>
> >
> > > [!flow|end] <span style="background: #dce4ff; color: #3c59b5; padding: 3px 10px; border-radius: 12px; font-size: 0.85em;">已甲基化</span>
> > > <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;">
> > >   <div style="font-size: 1.8em; font-weight: 700; color: #222222;">5mC</div>
> > >   <div style="color: #777777;">↓</div>
> > >   <div style="font-size: 0.8em; color: #777777;">Bisulfite</div>
> > >   <div style="font-size: 1.8em; font-weight: 700; color: #222222;">5mC</div>
> > >   <div style="color: #777777;">↓</div>
> > >   <div style="font-size: 0.8em; color: #777777;">PCR</div>
> > >   <div style="font-size: 1.8em; font-weight: 700; color: #3c59b5;">C</div>
> > >   <div style="font-size: 0.85em; color: #333333;">定序讀到 C</div>
> > > </div>
>
> 這是針對參考序列中原本為 C 的位置，且假設定序方向與轉換品質都已正確處理的簡化示意。
	- 限制 :
		- 標準 bisulfite 技術通常無法直接區分 5mC 與 5hmC，因此晶片讀到的「甲基化訊號」不一定全部是 5mC，這是方法本身的限制
	- 當定序結果與參考基因組比對後，研究人員就可以利用相對應位置的 C 或 T，推估原始 DNA 的甲基化狀態
	- Example
		- 假設在某個 CpG 位點，共有 10 條定序 reads 成功比對到特定的 CpG 基因位置，其中8 條 reads 顯示 C，2 條 reads 顯示 T，那麼這個 CpG 位點的甲基化比例可以估計為
		  $$
		  \text{Methylation level} =\frac{\text{C reads}}{\text{C reads}+\text{T reads}}\times100\% =\frac{8}{8+2}\times100\%=80\% 
		  $$
	  - 代表在該位點被成功定序並納入分析的 DNA 分子中，約 80% 呈現甲基化訊號


# MspI 與 bisulfite 的搭配
- 經過 bisulfite conversion 後， reads 常以以下序列開頭
  > [!table-both]
> | 原始 CpG 狀態 | 定序起始序列 |
> |:---:|:---:|
> | 甲基化 | CGG |
> | 未甲基化 | TGG |
- 因為每條有效的 DNA 片段都是由 MspI 切出來的，理論上定序讀到的前三個鹼基，一定只有 CGG 或 TGG 這兩種可能，如果定序結果出現其他開頭，就代表這條序列可能是實驗過程中斷裂的雜質、接頭污染或定序錯誤，生物資訊分析時可以直接把它剔除，達到定序品質檢查的目的


# RRBS 實驗流程
- Fig 1
	- 
	  > [!flow] Step 1｜Genomic DNA isolation

		> [!flow] Step 2｜MspI digestion

		> [!flow] Step 3｜Filling in and A-tailing

		> [!flow] Step 4｜Methylated Illumina adapter ligation

		> [!flow] Step 5｜Gel size selection

		> [!flow] Step 6｜Bisulfite conversion

		> [!flow] Step 7｜PCR amplification

		> [!flow|end] Step 8｜Final RRBS library QC
		
		> [!table-both]
> | Step | 操作 | 核心目的 |
> |:---:|:---:|:---:|
> | 1 | Genomic DNA extraction | 取得純化 DNA |
> | 2 | MspI digestion | 選擇性切割含 CCGG 的位置 |
> | 3 | End repair | 修整 DNA 片段末端 |
> | 4 | A-tailing | 使 DNA 能夠有效連接接頭 |
> | 5 | Adapter ligation | 建立能夠進行 PCR 與 Illumina 定序的 DNA 片段 |
> | 6 | Size selection | 富集目標 CpG 區域 |
> | 7 | Bisulfite conversion | 將甲基化差異轉換為序列差異 |
> | 8 | PCR amplification | 增加文庫 DNA 數量 |
> | 9 | Library QC | 確認文庫的長度、品質及濃度 |

---

# Step 1 | Genomic DNA extraction
- 從細胞或組織中萃取 genomic DNA，RRBS 所需的 DNA 起始量非常低
- 本篇 protocol 使用的 DNA input 約為 10–300 ng genomic DNA
- 但需要一定的DNA 純度，如果雜質太多可能造成
	- 限制酶切割效率下降
	- Adapter ligation 效率下降
	- DNA 定量不準確
	- Bisulfite conversion 效率受到影響
- 也要避免 DNA 過度降解，此階段使用 Qubit 測量 DNA 濃度，目的就是定量 DNA


# Step 2 | MspI digestion
- 使用 MspI 處理 genomic DNA，辨識 CCGG 序列並進行切割，把整條 genomic DNA 切成具有特定序列特徵且不同長度的 DNA fragments，實驗條件為
	- DNA：10–300 ng
	- MspI：10 U
	- 反應體積：20 μL
	- 溫度：37°C
	- 時間：2 小時
- 作者還會利用電泳觀察特徵性 satellite DNA bands，確認 MspI 是否充分切割
	- satellite DNA bands
		- 由同一段短序列頭尾相接、連續重複幾萬次組成的（就像一串由幾萬個相同長度節點組成的長香腸），且每個重複單位裡都有一個 MspI 切位
		- MspI 活性很好（完全切割)
			- 酵素會把每一個連接點都切斷。最終所有的重複單位都會變成單一單位的最小長度（例如小鼠的 Major satellite 單一單位是 234 bp，Minor satellite 是 120 bp）。此時電泳膠上會在 234 bp 的位置出現一條非常銳利、明亮的單一條帶（Band）
		- MspI 沒切乾淨（部分切割，Partial digestion
			- 酵素漏掉了一些切位，就會留下「2 個單位連在一起（468 bp）」、「3 個單位連在一起（702 bp）」甚至更長的片段。此時電泳膠上除了 234 bp 之外，上方還會出現 468 bp、702 bp 等階梯狀的多重條帶（Ladder-like bands），或者大分子量的區域還留著一團沒切開的 DNA


# Step 3 | End repair 與 A-tailing
1. End repair
	- 限制酶切割後的 DNA 片段，可能具有突出末端（overhang）
	  > [!flow] Step 1｜MspI 辨識 DNA 序列
> <div style="font-family: SF pro text; white-space: pre; font-size: 1.15em; text-align: center;">5′ ··· C C G G ··· 3′<br>3′ ··· G G C C ··· 5′</div>
> 辨識特定序列 5′-CCGG-3′

		> [!flow] Step 2｜MspI 錯位切割雙股 DNA
> <div style="font-family: SF pro text; white-space: pre; font-size: 1.15em; text-align: center;">5′ ··· C <span style="color: #dc2626; font-weight: bold;">│</span> C G G ··· 3′<br>3′ ··· G G C <span style="color: #dc2626; font-weight: bold;">│</span> C ··· 5′</div>
> <span style="color: #777777;">紅色標記為切割位置，兩股切點相差 2 個核苷酸</span>

		> [!flow|end] Step 3｜形成兩個 DNA 片段
> > [!flow-row]
> > > [!flow|red end] 左半段
> > > <div style="font-family: SF pro text; white-space: pre; font-size: 1.05em;">5′ ··· C<br>3′ ··· G G C</div>
> >
> > > [!flow|blue end] 右半段
> > > <div style="font-family: SF pro text; white-space: pre; font-size: 1.05em;">5′ C G G ··· 3′<br>3′     C ··· 5′</div>
>
> 切割後形成 **2 個核苷酸的 5′-CG 黏性末端（sticky ends）**
1. A-tailing
	- 在 DNA 片段的 3′ 端加入額外的 adenine（A）
		- 作者使用 Klenow fragment（3′→5′ exo−）酵素處理 DNA，它具備 5′→3′ 聚合酶活性，會順著模板把凹進去的 3' 端補齊（補上 GC）使原本參差不齊的黏性末端變成整齊的平末端（Blunt end）並在在平末端的 3' 端額外多加一個無配對的腺嘌呤（A）
			- exo− 代表不具備外切酶活性（Exonuclease minus），只會把 A 加上去，而不會又把 A 移除
			- 正常的 DNA 聚合酶具有 3′→5′ 外切酶活性，如果它看到末端多出一個沒有配對的「A」，會以為自己寫錯字，立刻把這個剛加上去的「A」剪掉
	- 現代定序如 Illumina使用的接頭（Y-shaped adapter），末端通常設計成帶有一個突出的 T 鹼基（3'-T overhang），可以和Klenow fragment（3′→5′ exo−）酵素處理 DNA結合
- 反應溫度和條件
	- 30°C，20 分鐘：主要促進 end repair
	- 37°C，20 分鐘：主要促進 A-tailing
	- dATP 的濃度高於其他反應所需的 dNTP，提升加入 A 的效率


# Step 4 | Methylated adapter ligation
- 一般 Adapters
	- 提供 PCR primer 結合位置
	- 提供 Illumina sequencing 所需的接頭序列
	- 讓 DNA fragments 能夠進行後續定序。
- methylated Illumina adapters
	- 因為後續要進行 bisulfite conversion，需要將 adapter 中的 C 先甲基化修飾，讓 adapter 中的 C 在 bisulfite 處理後仍能保持所需的序列特性
- 反應溫度和條件
	- T4 DNA ligase
	- 16°C
	- Overnight，約 16–20 小時
		- 使用較長的反應時間以提高 ligation efficiency


# Step 5 | Size selection
- 作者選擇的 DNA insert 長度為 40–220 bp
	- 因為作者透過基因組序列的模擬限制酶切割（in silico digestion）發現 MspI 產生的 40–220 bp DNA fragments，能夠有效富集許多 promoters 和 CpG islands
- 為什麼電泳切下來的不是 40–220 bp？
	- 因為作者在 size selection 之前，已經把 Illumina adapters 接到 DNA 上了，因此，電泳中的 DNA 不只是原始 insert，還包含兩端的 adapters
	- adapter 具有特殊的 forked structure，會影響電泳時的遷移行為
	  
	  > [!table-both]
> | Adapter 類型 | 希望取得的 insert | 對照 DNA ladder 的切膠位置 |
> |:---:|:---:|:---:|
> | Standard adapter | 40–220 bp | 約 160–340 bp |
> | Paired-end adapter | 40–220 bp | 約 170–350 bp |
		- 160–340 bp 是對照 DNA ladder 的電泳遷移位置
- 為什麼不能直接定序所有 MspI fragments？
	- 因為只使用 MspI 仍會產生大量不同長度的 DNA fragments，加入 40–220 bp 的 size selection 後，才能進一步提高目標片段的富集程度
	- 但會帶來一項限制，如果沒有合適的 MspI 位點，或切割後片段不在選定長度範圍內，就無法被這套 RRBS protocol 有效覆蓋，因此，RRBS 的 coverage 從一開始就具有選擇性
- 低 DNA input
	- 當 genomic DNA input 低於 200 ng 時，可以加入約 50 ng 的 carrier DNA
	- 作者使用經過剪切與去磷酸化處理的 _E. coli_ DNA，目的為
		- 減少少量 DNA 在操作及純化過程中的損失
		- 使後續 bisulfite conversion 反應更穩定
	- 因為 carrier DNA 已經去磷酸化，理論上不容易連接 Illumina adapter，因此不應大量出現在最終定序資料中，但未直接將 reads 比對到 _E. coli_ genome 來驗證這一點


# Step 6 | Bisulfite conversion
- 作者使用 QIAGEN EpiTect Bisulfite Kit
	- 這篇研究連續進行兩次 bisulfite conversion，因為作者希望讓未甲基化 C 的轉換更加完全
	- 論文指出，兩次處理有助於達到超過 99% 的 C-to-U conversion efficiency
	- Bisulfite 處理會造成 DNA 損傷與降解，因此，增加轉換處理的強度或次數，通常需要在 conversion efficiency 與 DNA recovery 之間取得平衡


# Step 7 | PCR amplification
- 經過前面這麼多步驟，尤其是 bisulfite conversion，剩下的 DNA 量可能相當少，因此，需要透過 PCR 增加 DNA 數量
- 作者選用 PfuTurbo Cx Hotstart DNA polymerase
	- 因為經過 bisulfite conversion 後，DNA template 中會含有 U，部分 DNA polymerase 對含 U 的 DNA template 並不適合，可能降低 PCR 效率
	- PfuTurbo Cx 能夠有效擴增含 uracil 的 DNA template
- 使用能夠產生足夠 DNA 的最低 PCR cycle number
	- 如果進行過多 PCR cycles，某些片段可能被過度放大，造成文庫中的相對比例改變
	- 作者會先測試不同 PCR cycles，再根據電泳結果，決定適合的 PCR cycle number


# Step 8 | Final library purification & QC
- PCR 完成後，還不能直接進行 sequencing，因為反應中可能殘留
	- PCR primers
	- Adapter dimers
		- 是 adapter 彼此連接，卻沒有真正接上目標 DNA insert 所形成的產物
		- 如果最終文庫含有過多 adapter dimers，它們可能消耗定序資源，卻無法提供有用的 genomic DNA methylation 資訊
		- 作者指出，若 final library 出現明顯的 adapter-dimer band，就可能需要進行額外的 size selection 或 purification
	- 不符合目標長度的 DNA
	- 其他反應成分
- 作者使用 AMPure magnetic beads 進行 DNA purification，接著以 Qubit 定量，並使用凝膠電泳檢查 library size distribution


# Step 9 | Sequencing
- 作者當時使用
	- Illumina Genome Analyzer
	- 36-bp single-end sequencing
		- 也可以使用較長 reads 或 paired-end sequencing 來擴大 CpG coverage。
- 作者指出，使用約 10–20 million aligned reads，通常能對許多重要基因組區域取得不錯的 coverage，在 human samples 中，當時的設定預期可以覆蓋約 400 萬個 CpG 位點


# Step 10 | Alignment
- 一般 DNA sequencing 是將定序 reads 與 reference genome 比對，但 RRBS 的 bisulfite 已經使大量未甲基化 C 轉換成 T，所以定序得到的序列，可能與原始 reference genome 有很多 C/T 差異
- RRBS 能處理 bisulfite-converted DNA 的比對方法
	- BS Seeker
	- Bismark
	- BSMAP


# Step 11 | Methylation calling
- 比對後，針對各個 CpG 位點統計以下
	- C reads 的數量
	- T reads 的數量
	- 總覆蓋深度
	- 估計甲基化比例
	  
	  > [!table-both]
> | CpG 位置 | C reads | T reads | Coverage | Methylation |
> |:---:|:---:|:---:|:---:|:---:|
> | CpG A | 18 | 2 | 20× | 90% |
> | CpG B | 10 | 10 | 20× | 50% |
> | CpG C | 1 | 19 | 20× | 5% |
> | CpG D | 0 | 0 | 0× | 無法判定 |
		- CpG D 雖然沒有測到 reads，但不代表這個位點沒有甲基化，而是代表該位點沒有足夠的資料可供判斷


# Step 12 | Differentially methylated regions, DMRs
- 當不同樣本的 CpG methylation levels 計算完成後，就可以進一步比較
	- 正常組與疾病組
	- 不同細胞類型
	- 不同分化階段
	- 不同實驗處理條件
- 如果一個基因組區域包含多個 CpG，而且這些 CpG 在兩組之間呈現一致的甲基化差異，就可能被辨識為 differentially methylated region（DMR），但仍需考慮以下
	- 生物複本數量
	- CpG coverage
	- 組間甲基化差異大小
	- 甲基化比例的統計變異
	- 多重比較校正

---

# Fig 2 | RRBS 覆蓋的基因組區域
![[Pasted image 20261119132013.png]]
> [!table-both]
> | Genomic region | 定義或特徵 | RRBS 的覆蓋情況 |
> |:---:|:---:|:---:|
> | Gene promoters | 本文定義為 TSS 上下游各 1 kb | 相對良好 |
> | CpG islands | CpG 密集區域 | 相對良好 |
> | CpG island shores | CpG island 兩側各 2 kb | 部分覆蓋 |
> | H3K4me2 enhancers | 以 H3K4me2 標記推定的增強子 | 部分覆蓋 |
> | Whole-genome 5-kb tiling | 把基因組劃分成連續的 5-kb 區塊 | 覆蓋不均 |

- 結果
	- Promoters 和 CpG islands 大多具有良好的 CpG coverage
	- CpG island shores 和 enhancers 的 coverage 相對較低
	- Whole-genome tiling 顯示 RRBS 並沒有均勻覆蓋整個基因組


# Fig 3 | RRBS library 成功與否
![[Pasted image 20261119132349.png]]
![[Pasted image 20261119132403.png]]

> [!table-both]
> | 圖 | 代表的實驗 | 判讀重點 |
> |:---:|:---:|:---:|
> | 3a | MspI digestion | 觀察 DNA 切割後的片段分布 |
> | 3b | Size selection | 確認 adapter-ligated DNA 的選取範圍 |
> | 3c | Bisulfite 前的 PCR 測試 | 檢查接頭連接與文庫建構效率 |
> | 3d | Bisulfite 後的 PCR 測試 | 決定最終 PCR 擴增所需的 cycles |
> | 3e | Final RRBS libraries | 檢查最終文庫的大小分布及品質 |
- 結果
	- 從 Figure 3c 和 Figure 3d 可以知道，經過 bisulfite conversion 後，若要得到相近的 PCR product 量，通常需要增加約 3 個 PCR cycles，代表 bisulfite conversion 過程中有一部分可擴增 DNA 損失
	- Figure 3e 中，最終文庫使用 15 cycles 的 PCR 擴增，但 15 cycles 並不是所有樣本都必須使用的固定數值


# Fig 4 | 特殊的 Illumina adapter
![[Pasted image 20261119132800.png]]
![[Pasted image 20261119132810.png]]

- 結果
	- Adapter 中的 C 經過甲基化修飾，以便後續 bisulfite conversion
	- Adapter 具有特殊的forked structure
	- Adapter 在電泳中的遷移位置不能直接當成一般雙股 DNA 的實際鹼基長度


# Fig 5 | DNA size selection
![[Pasted image 20261119133123.png]]
![[Pasted image 20261119133132.png]]

- 結果
	- 凝膠切膠操作示意圖
	- 作者先將 DNA ladder 所在的膠條切下來染色，利用 ladder 確認特定長度的位置，再將這些位置對回未染色的樣本膠條，切出目標片段
		- 這樣可以減少樣本暴露在染劑與觀察光源下的機會
	- 作者也建議不同樣本之間保留足夠的空白泳道，避免 DNA 樣本互相污染