---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
- # DNA
	- 由四種鹼基組成
		- A : Adenine
		- T : Thymine
		- C : Cytosine
		- G : Guanine


- # CpG 位點
	- 同一條 DNA 鏈上 5′-C-G-3′
> [!flow|box] 未甲基化 CpG
> <div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; margin-bottom: 12px;">
>   <div style="background: #eeeeee; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600;">A</div>
>   <div style="background: #eeeeee; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600;">T</div>
>   <div style="background: #dceee1; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600; color: #287a49;">C</div>
>   <div style="background: #eeeeee; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600;">G</div>
>   <div style="background: #eeeeee; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600;">A</div>
> </div>
>
> 甲基化 CpG
>
> <div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px;">
>   <div style="background: #eeeeee; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600;">A</div>
>   <div style="background: #eeeeee; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600;">T</div>
>   <div style="background: #dce4ff; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600; color: #3c59b5;">5mC</div>
>   <div style="background: #eeeeee; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600;">G</div>
>   <div style="background: #eeeeee; border-radius: 6px; padding: 12px 4px; text-align: center; font-size: 20px; font-weight: 600;">A</div>
> </div>


# CpG island
- 定義 : 是基因組中 CpG 相對密集的區域
- [[Preparation of reduced representation bisulfite sequencing libraries for genome-scale DNA methylation profiling]] 此文獻中提及
	- 基因組大部分區域的 CpG 密度較低，只有相對少數的區域具有較高 CpG 密度
	- 許多 CpG 島在正常細胞中保持低甲基化狀態
	- RRBS 正是利用 CpG 在基因組中分布不均的特性，設計出的選擇性定序方法 [[Reduced Representation Bisulfite Sequencing, RRBS]]


# DNA methylation
- DNA methylation是一種表觀遺傳修飾（epigenetic modification)
- 在人體 DNA 中，某些 CpG 的 C 可以帶上一個甲基（–CH₃），在哺乳類細胞中，最常見的形式是DNA 中的 cytosine（胞嘧啶，C）在第 5 位碳上增加一個甲基（–CH₃），形成 5-methylcytosine（5mC）
	![[Pasted image 20261112133051.png]]
- DNA 甲基化不一定代表基因表現下降，而是取決於甲基化發生的位置
  > [!table-both]
- 這種修飾通常不會改變原本的 DNA 序列，但可能影響基因表現與染色質狀態，可能影響基因是否容易被轉錄，尤其當甲基化發生在某些基因啟動子時，常與基因轉錄受到抑制有關
> | DNA 位置 | 常見的甲基化意義 |
> |---|---|
> | Promoter | 甲基化可能與轉錄抑制有關 |
> | CpG island | 許多正常細胞中的啟動子 CpG 島維持低甲基化 |
> | Gene body | 甲基化有時與活躍轉錄相關 |
> | Enhancer | 甲基化可能影響增強子的調控活性 |
> | CpG island shore | 可能呈現組織或細胞類型特異性的甲基化變化 |
	  
- 有甲基化的 C 和沒有甲基化的 C，基本 DNA 序列仍然都是 C，如果只是一般讀取 DNA 序列，兩者不容易被區分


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