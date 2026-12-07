---
相關文獻:
  - "[[Lab/Paper/DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease.md]]"
tags: dnamethylation
---
# EWAS Enrichment Analysis, EWAS 富集分析
- 以此篇文獻為例 [[DNA methylation of genes involved in lipid metabolism drives adiponectin levels and metabolic disease]]
	- 目的 :
		- 因為 Adiponectin 本身與許多代謝性狀有關，如 BMI、第 2 型糖尿病、三酸甘油酯、HDL cholesterol 和胰島素阻抗相關指標等，因此想確認如果這些 CpG 真的與 Adiponectin 的代謝功能有關，那麼它們是不是也經常出現在其他代謝疾病的 EWAS 研究中？
	- 分析 EWAS 研究結果的資料庫，確定某個 CpG 是否曾被其他研究報告與特定性狀相關
		- EWAS Catalog
		- EWAS Atlas
		- 資料庫中結果的篩選條件，有助於改善資料的可比性，並統一了性狀名稱
		  
		  |排除條件|原因|
|:--:|:--:|
|沒有 PubMed ID|不容易追溯正式研究來源|
|研究樣本少於 500 人|小樣本研究可能具有較大的統計不確定性|
|資料庫中報告少於 100 個 CpG|研究結果的涵蓋範圍可能有限|
|缺少 nominal p value|無法取得必要的關聯檢定資訊|
|不是成年人的研究|避免不同年齡族群造成太大的可比性問題|
|不是全血或白血球研究|與本篇使用的血液甲基化資料較不一致|
			- 作者最終整理出 57 種 traits，進行 enrichment analysis
		- 並進行 Logistic Regression 和 FDR 校正
	- 作者發現 Adiponectin 相關 CpG 顯著富集於 BMI、血脂、胰島素及第 2 型糖尿病等代謝性狀

---

# Summary
> [!flow] Step 1｜取得 Adiponectin 相關 CpG
> 73 個顯著 CpG

> [!flow] Step 2｜查詢既有 EWAS 資料庫
> EWAS Catalog、EWAS Atlas

> [!flow] Step 3｜篩選及統一研究資料
> 最後整理出 57 種 traits

> [!flow] Step 4｜Logistic Regression
> 計算 OR、95% CI、p value

> [!flow] Step 5｜FDR 校正
> 確認哪些性狀具有顯著富集

> [!flow|red end] 研究結果
> Adiponectin 相關 CpG 顯著富集於 BMI、血脂、胰島素及第 2 型糖尿病等代謝性狀