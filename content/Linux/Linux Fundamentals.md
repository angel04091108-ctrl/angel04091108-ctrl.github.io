---
Tags: " "
tags: Linux
---
# **Linux **
- ## 名詞解釋
  
	> [!table-both]
> | 名稱 | 說明 |
> |:---:|:---:|
> | UNIX | 支援多使用者、多工處理的作業系統家族 |
> | Linux | 開放原始碼的類 UNIX 系統核心，常用於科研伺服器 |
> | macOS | 具有 UNIX 基礎的作業系統 |
> | Windows | 另一個作業系統家族 |
> | Bash | 常見的 UNIX Shell |
> | Terminal | 提供文字指令操作的終端機介面 |
- ## 生物資訊學需要 UNIX的原因
	- 隨著定序技術發展，生物研究產生的資料越來越多，例如 RNA-seq、DNA sequencing、Single-cell RNA-seq 等研究，可能需要對大量樣本執行相同的操作
	- 很多研究分析的單一步驟並不複雜，真正困難的地方是同一個步驟可能需要重複成千上萬次
	  <br>
	  > [!flow|box] 
>
> <div style="display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:10px; text-align:center;">
>   <div><div style="background:#f3f4f6; border:2px solid #94a3b8; border-radius:12px; padding:12px 2px; font-size:32px;">⚗️</div><div style="margin-top:6px;">Sample 1</div></div>
>   <div><div style="background:#f3f4f6; border:2px solid #94a3b8; border-radius:12px; padding:12px 2px; font-size:32px;">⚗️</div><div style="margin-top:6px;">Sample 2</div></div>
>   <div><div style="background:#f3f4f6; border:2px solid #94a3b8; border-radius:12px; padding:12px 2px; font-size:32px;">⚗️</div><div style="margin-top:6px;">Sample 3</div></div>
>   <div><div style="background:#f3f4f6; border:2px solid #94a3b8; border-radius:12px; padding:12px 2px; font-size:32px;">⚗️</div><div style="margin-top:6px;">Sample 4</div></div>
>   <div><div style="background:#f3f4f6; border:2px solid #94a3b8; border-radius:12px; padding:12px 2px; font-size:32px;">⚗️</div><div style="margin-top:6px;">Sample 5</div></div>
> </div>
>
> <div style="display:grid; grid-template-columns:repeat(5,1fr); margin:12px 0 0;">
>   <div style="height:25px; border-left:2px solid #94a3b8; margin-left:50%;"></div>
>   <div style="height:25px; border-left:2px solid #94a3b8; margin-left:50%;"></div>
>   <div style="height:25px; border-left:2px solid #94a3b8; margin-left:50%;"></div>
>   <div style="height:25px; border-left:2px solid #94a3b8; margin-left:50%;"></div>
>   <div style="height:25px; border-left:2px solid #94a3b8; margin-left:50%;"></div>
> </div>
> <div style="border-top:2px solid #94a3b8; margin:0 10%;"></div>
> <div style="width:2px; height:25px; background:#94a3b8; margin:auto;"></div>
> <div style="text-align:center; font-size:27px; color:#94a3b8; margin-bottom:12px;">↓</div>
>
> > [!flow|green] UNIX / Shell Script
> > 自動重複執行分析
>
> > [!flow|red |end] Analysis Results
> > 所有樣本的分析結果
- ## GUI vs CLI
	- > [!flow-row]
> > [!flow|outline end] GUI
> > <div style="height:265px; box-sizing:border-box; background:#f4f5f7; border:1px solid #cbd5e1; border-radius:10px; overflow:hidden; margin:10px 0;">
> >   <div style="height:38px; box-sizing:border-box; background:#e5e7eb; padding:8px 10px; text-align:left; display:flex; align-items:center; gap:5px;">
> >     <span style="color:#ef6a62;">●</span>
> >     <span style="color:#e9b44c;">●</span>
> >     <span style="color:#57bb75;">●</span>
> >     <span style="margin-left:10px; color:#555; font-size:14px;">Finder</span>
> >   </div>
> >   <div style="display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:26px 2px; padding:22px 6px; text-align:center; color:#333;">
> >     <div style="min-width:0;">
> >       <div style="height:34px; display:flex; align-items:center; justify-content:center; font-size:27px;">📁</div>
> >       <div style="font-size:11px; white-space:nowrap; margin-top:7px;">Documents</div>
> >     </div>
> >     <div style="min-width:0;">
> >       <div style="height:34px; display:flex; align-items:center; justify-content:center; font-size:27px;">📁</div>
> >       <div style="font-size:11px; white-space:nowrap; margin-top:7px;">Desktop</div>
> >     </div>
> >     <div style="min-width:0;">
> >       <div style="height:34px; display:flex; align-items:center; justify-content:center; font-size:27px;">📁</div>
> >       <div style="font-size:11px; white-space:nowrap; margin-top:7px;">Downloads</div>
> >     </div>
> >     <div style="min-width:0;">
> >       <div style="height:34px; display:flex; align-items:center; justify-content:center; font-size:27px;">📄</div>
> >       <div style="font-size:11px; white-space:nowrap; margin-top:7px;">File 1</div>
> >     </div>
> >     <div style="min-width:0;">
> >       <div style="height:34px; display:flex; align-items:center; justify-content:center; font-size:27px;">🖼️</div>
> >       <div style="font-size:11px; white-space:nowrap; margin-top:7px;">Image</div>
> >     </div>
> >     <div style="min-width:0;">
> >       <div style="height:34px; display:flex; align-items:center; justify-content:center; font-size:27px;">📄</div>
> >       <div style="font-size:11px; white-space:nowrap; margin-top:7px;">File 2</div>
> >     </div>
> >   </div>
> > </div>
> > <div style="text-align:center; padding:12px 0;">
> >   <div style="font-weight:700; font-size:clamp(12px,1.5vw,17px); color:var(--text-normal); white-space:nowrap;">Graphical User Interface</div>
> >   <div style="margin-top:12px; font-size:15px; color:var(--text-normal); white-space:nowrap;">圖形使用者介面</div>
> >   <div style="margin-top:12px; font-size:12px; color:var(--text-muted); white-space:nowrap;">透過滑鼠、圖示及視窗進行操作</div>
> > </div>
>
> > [!flow|outline end] CLI
> > <div style="height:265px; box-sizing:border-box; background:#242424; border:1px solid #555; border-radius:10px; overflow:hidden; margin:10px 0;">
> >   <div style="height:38px; box-sizing:border-box; background:#dddddd; padding:8px 10px; color:#333; display:flex; align-items:center; gap:5px; text-align:left;">
> >     <span style="color:#ef6a62;">●</span>
> >     <span style="color:#e9b44c;">●</span>
> >     <span style="color:#57bb75;">●</span>
> >     <span style="margin-left:10px; font-size:14px; white-space:nowrap;">Terminal — bash</span>
> >   </div>
> >   <div style="height:227px; box-sizing:border-box; padding:14px 12px; color:#f1c34c; font-family:monospace; font-size:12px; line-height:1.7; text-align:left; overflow-x:auto; white-space:nowrap;">
> >     $ pwd<br>
> >     /Users/student<br>
> >     $ ls<br>
> >     Desktop&nbsp;&nbsp; Documents<br>
> >     Downloads&nbsp;&nbsp; Pictures<br>
> >     $ cd Desktop<br>
> >     $ ls<br>
> >     file1.txt&nbsp;&nbsp; image.png<br>
> >     $ _
> >   </div>
> > </div>
> > <div style="text-align:center; padding:12px 0;">
> >   <div style="font-weight:700; font-size:clamp(12px,1.5vw,17px); color:var(--text-normal); white-space:nowrap;">Command Line Interface</div>
> >   <div style="margin-top:12px; font-size:15px; color:var(--text-normal); white-space:nowrap;">命令列介面</div>
> >   <div style="margin-top:12px; font-size:12px; color:var(--text-muted); white-space:nowrap;">透過輸入文字指令操作電腦</div>
> > </div>

		> [!table-both]
> | 比較 | GUI | CLI |
> |:---:|:---:|:---:|
> | 操作方式 | 滑鼠點擊 | 鍵盤輸入指令 |
> | 初學難度 | 較低 | 較高 |
> | 大量檔案操作 | 較不方便 | 容易批次處理 |
> | 自動化 | 視軟體而定 | 容易撰寫腳本 |
> | 可重現性 | 需另外記錄步驟 | 可保留完整指令 |
> | 遠端科研伺服器 | 視環境而定 | 非常常見 |


---

# **High Performance Computing, HPC **
- ## Computing Cluster
	- 將多台電腦連接在一起，提供大量運算資源的系統
	  <br>
	  > [!flow|box] HPC 伺服器連線架構
>
> <!-- 你的電腦 -->
> <div style="display:flex; flex-direction:column; align-items:center; margin-top:10px;">
>   <div style="width:38%; max-width:250px; min-width:150px; height:125px; box-sizing:border-box; border:3px solid #94a3b8; border-radius:13px 13px 8px 8px; background:#f2f3f5; display:flex; align-items:center; justify-content:center;">
>     <div style="width:81%; height:78%; background:#d5dade; border:2px solid #94a3b8; border-radius:6px;"></div>
>   </div>
>   <div style="width:48%; max-width:310px; height:13px; background:#94a3b8; clip-path:polygon(7% 0,93% 0,100% 100%,0 100%);"></div>
>   <div style="font-size:1.3em; font-weight:600; margin-top:12px; color:var(--text-normal);">你的電腦</div>
> </div>
>
> <!-- SSH 連線 -->
> <div style="height:75px; display:flex; justify-content:center; position:relative; margin-top:10px;">
>   <div style="height:60px; border-left:2px solid #94a3b8;"></div>
>   <div style="position:absolute; top:49px; width:14px; height:14px; border-right:2px solid #94a3b8; border-bottom:2px solid #94a3b8; transform:rotate(45deg);"></div>
>   <div style="position:absolute; top:17px; left:calc(50% + 22px); font-size:1.1em; color:var(--text-normal);">SSH</div>
> </div>
>
> <!-- Login Node -->
> <div style="width:68%; margin:0 auto; border:2px solid #94a3b8; border-radius:14px; background:#e8eaed; padding:18px 8px; text-align:center; box-sizing:border-box;">
>   <div style="font-size:1.5em; font-weight:700; color:#222;">Login Node</div>
>   <div style="font-size:0.95em; margin-top:6px; color:#444;">登入、管理檔案、提交工作</div>
> </div>
>
> <!-- 三個節點的分支線 -->
> <div style="position:relative; width:100%; height:70px; margin:0 auto;">
>   <div style="position:absolute; top:0; left:50%; height:30px; border-left:2px solid #94a3b8;"></div>
>   <div style="position:absolute; top:29px; left:16.67%; width:66.66%; border-top:2px solid #94a3b8;"></div>
>   <div style="position:absolute; top:29px; left:16.67%; height:41px; border-left:2px solid #94a3b8;"></div>
>   <div style="position:absolute; top:29px; left:50%; height:41px; border-left:2px solid #94a3b8;"></div>
>   <div style="position:absolute; top:29px; left:83.33%; height:41px; border-left:2px solid #94a3b8;"></div>
> </div>
>
> <!-- Compute Nodes -->
> <div style="display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; width:100%;">
>
>   <div style="min-width:0; border:2px solid #159a91; border-radius:12px; background:#e1f2ef; padding:18px 5px; text-align:center; box-sizing:border-box;">
>     <div style="display:flex; justify-content:center; gap:5px; margin-bottom:14px;">
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>     </div>
>     <div style="font-size:clamp(10px,1.5vw,19px); font-weight:600; color:#222; white-space:nowrap;">Compute Node</div>
>   </div>
>
>   <div style="min-width:0; border:2px solid #159a91; border-radius:12px; background:#e1f2ef; padding:18px 5px; text-align:center; box-sizing:border-box;">
>     <div style="display:flex; justify-content:center; gap:5px; margin-bottom:14px;">
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>     </div>
>     <div style="font-size:clamp(10px,1.5vw,19px); font-weight:600; color:#222; white-space:nowrap;">Compute Node</div>
>   </div>
>
>   <div style="min-width:0; border:2px solid #159a91; border-radius:12px; background:#e1f2ef; padding:18px 5px; text-align:center; box-sizing:border-box;">
>     <div style="display:flex; justify-content:center; gap:5px; margin-bottom:14px;">
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>       <span style="width:17%; height:26px; background:#83c9c2; border-radius:5px;"></span>
>     </div>
>     <div style="font-size:clamp(10px,1.5vw,19px); font-weight:600; color:#222; white-space:nowrap;">Compute Node</div>
>   </div>
>
> </div>
- ## HPC 的基本名詞
	- 
	  > [!table-both]
> | 名稱 | 中文 | 功能 |
> |:---:|:---:|:---:|
> | Cluster | 運算叢集 | 多台電腦組成的運算系統 |
> | Node | 節點 | 叢集中的一台運算電腦 |
> | CPU | 中央處理器 | 執行運算指令 |
> | Core | 核心 | CPU 內的運算單元 |
> | Thread | 執行緒 | 程式中的執行流程 |
> | RAM | 記憶體 | 暫時儲存運算中的資料 |
> | Storage | 儲存空間 | 儲存原始資料、程式及結果 |
- ## Login Node vs Compute Node
	- | Login Node |  Compute Node  |
| :--------: | :------------: |
|    登入節點    |      運算節點      |
|    管理檔案    |      執行分析      |
|  撰寫及準備腳本   |     執行大型程式     |
|    提交工作    | 使用分配到的 CPU、RAM |
|  不應執行大量運算  |    適合執行研究分析    |


	- 不要在 Login Node 執行大型生物資訊學分析，因為 Login Node 是多人共同使用的登入入口，如果一個使用者占用太多運算資源，可能會影響其他使用者
	- ls、cd、mkdir 等簡單指令，可以在登入節點操作

---

# **Secure Shell, SSH**
- ## 基本語法
	- ### 登入
	  ```
	  ssh username@hostname
	  ```
	  
	  |            部分            |    意思     |
| :----------------------: | :-------: |
|          `ssh`           |  啟動遠端連線   |
|        `username`        |   你的帳號    |
|           `@`            | 分隔帳號及主機位置 |
| `hostname` |  遠端伺服器名稱  |
		- Example
		  ```
		  ssh username@hoffman2.idre.ucla.edu
		  ```
		- 登入時輸入密碼，畫面可能完全沒有顯示任何字元，連星號都沒有，這是正常的
	- ### 登出
	  ```
	  exit
	  ```
	- ### Terminal Prompt 終端機提示符號
	  ```
	  (base) user@login4:~$
	  ```
	  
	  |    部分    |         意思          |
| :------: | :-----------------: |
| `(base)` | 目前的 Conda 環境（如果有顯示） |
|  `user`  |        使用者名稱        |
| `login4` |       所在的遠端主機       |
|   `~`    | 目前位於 Home Directory |
|   `$`    |      等待使用者輸入指令      |

---

# **UNIX File System 檔案系統**
- ## Directory Structure 目錄結構
	- UNIX 的檔案系統是樹狀結構
	  
	  | 符號 | 意思 |
|:---:|:---:|
| `/` | Root Directory，根目錄 |
| `~` | Home Directory，個人家目錄 |
| `.` | Current Directory，目前目錄 |
| `..` | Parent Directory，上一層目錄 |
| `/`（路徑中間） | 以這資料夾為起點 |
	  
		> [!directory-tree]
> > [!dir-node|r1] /
>
> > [!dir-node|r2c1] bin
>
> > [!dir-node|r2c2] etc
>
> > [!dir-node|r2c3] usr
>
> > [!dir-node|r2c4 personal] home
>
> > [!dir-node|r3c3 personal s-left] user (~)
>
> > [!dir-node|r4c2 personal s-left] unix_ws
>
> > [!dir-node|r5c2 personal up-full] assignments




	
		|   符號    |   在圖中的實際位置    |        說明        |
| :-----: | :-----------: | :--------------: |
|   `.`   | `assignments` |     你目前所在的位置     |
|  `..`   |   `unix_ws`   |     往上一層的父目錄     |
| `../..` |  `user (~)`   | 往上兩層，剛好回到你的個人家目錄 |
|   `~`   | `/home/user`  | 無論你在哪，直接代表你的家目錄  |
|   `/`   |   最頂端的 `/`    |   整棵樹的起點（根目錄）    |
- ## Absolute Path 與 Relative Path
	- 假設有以下結構
	  ```
	  /home/user/
    └── unix_ws/
        └── assignments/
            └── assignment.1.txt
	  ```
	  - ### Absolute Path
	    ```
	    /home/user/unix_ws/assignments/assignment.1.txt
	    ```
			- 從根目錄 `/` 開始描述完整位置，不受目前工作目錄影響
		- ### Relative Path
		  ```
		  assignments/assignment.1.txt
		  ```
		  - 以目前所在位置作為起點。這個例子假設你目前位於 `unix_ws`

---

# **UNIX Commands**
- ## Fundamental Commands
	- ### pwd
		- 確認目前位置，輸出結果如下
		  ```
		  /home/user
		  ```
	- ### ls
		- 查看目錄內容，輸出結果如下
		  ```
		  Documents
Downloads
unix_ws
		  ```
	  - 進階用法
	    
	    > [!table-both]
> | 指令 | 功能 |
> |:---:|:---:|
> | `ls` | 列出目前目錄內容 |
> | `ls -l` | 顯示詳細資訊 |
> | `ls -a` | 顯示包含隱藏檔案的所有內容 |
> | `ls -t` | 按最後修改時間排序 |
> | `ls -lt` | 顯示詳細資訊並按修改時間排序 |
> | `ls -la` | 顯示所有檔案及詳細資訊 |
> | `ls assignments` | 查看指定目錄的內容 |
	- ### cd
		- 切換目錄
		
		  > [!table-both]
> | 指令 | 功能 |
> |:---:|:---:|
> | `cd 目錄名稱` | 進入指定目錄 |
> | `cd ..` | 回到上一層目錄 |
> | `cd ../..` | 回到上兩層目錄 |
> | `cd ~` | 回到 Home Directory |
> | `cd` | 回到 Home Directory |
> | `cd /` | 前往 Root Directory |
> | `cd -` | 回到上一次所在的目錄 |
	- ### mkdir
		- 建立目錄
		  ```
		  cd unix_ws
mkdir assignments
		  ```
	  - 輸出結果
    
    > 📁 **Home Directory**
> > ↳ 📁 unix_ws
> > > ↳ 📁 assignments
	- ### touch
		- 建立空白檔案
		  ```
		  touch sample.txt
		  ```
			- 如果 `sample.txt` 不存在，就建立一個空白檔案；如果已存在，則更新檔案的時間戳記，不會清除原本內容
	- ### rm
		- 刪除檔案
		  ```
		  rm sample.txt
		  ```
		- 進階用法
		  
		  > [!table-both]
> | 指令 | 功能 |
> |:---:|:---:|
> | `rm sample.txt` | 刪除檔案 |
> | `rm -i sample.txt` | 刪除前詢問確認 |
> | `rm -r folder` | 遞迴刪除目錄及其內容 |
> | `rm -ri folder` | 遞迴刪除並詢問確認 |
> | `rm -f sample.txt` | 強制刪除，不詢問確認 |
			- UNIX 的 `rm` 通常不會將檔案移入垃圾桶。初學時建議使用 `rm -i`，不要隨意使用強制刪除及遞迴刪除的組合
			- 為了避免誤刪，可以將自己的 `rm` 設定為
			  ```
		  alias rm='rm -i'
			  ```
	- ### echo
		- 輸出文字
		  ```
		  echo "Hello World"
		  ```
		- 輸出結果
		  ```
		  Hello World
		  ```
	- ### >
		- 重新導向輸出
		  ```
		  echo "Hello World" > assignment.1.txt
		  ```
		  <br>
		  
			 > [!flow-row|arrow]
> > [!flow|end] `echo "Hello World"`
>
> > [!flow|end] Terminal
> > `Hello World`

			---

			> [!flow-row|arrow]
> > [!flow|end] `echo "Hello World" > assignment1.txt`
>
> > [!flow|green end] assignment1.txt
> > ---
> > `Hello World`

			<div align="center">改變輸出的目的地</div>
		- Overwriting 檔案覆寫
			- 假設執行
			  ```
			  echo "Hello World" > result.txt
			  echo "Goodbye" > result.txt
			  ```
			- 輸出結果如下
			  ```
			  Goodbye
			  ```
				- 前一次的內容會被覆寫，如果想保留原本內容並追加文字，可以使用`>>`
	- ### mv
		- 移動
		  ```
		  mv source destination
		  mv assignment.1.txt assignments/
		  ```
		- 重新命名檔案
		  ```
		  mv source destination
		  mv old.txt new.txt
		  ```
		- 某些情況下也會覆寫已存在的目的地檔案
	- ### cp
		- 複製檔案
		  ```
		  cp assignment.3.txt assignment.4.txt
		  ```
		- 某些情況下也會覆寫已存在的目的地檔案
	- ### more & less
		- 閱讀文字
		  ```
		  more assignment.1.txt
		  or
		  less assignment.1.txt
		  ```
		  
		  > [!table-both]
> | 比較 | more | less |
> |:---:|:---:|:---:|
> | 功能 | 分頁閱讀文字 | 互動式閱讀文字 |
> | 向前閱讀 | 可以 | 可以 |
> | 向後閱讀 | 較受限制 | 可以 |
> | 適合長檔案 | 可以 | 更方便 |
> | 離開方式 | `q` | `q` |
		- `less` 常用按鍵
		  
		  > [!table-both]
> | 按鍵 | 功能 |
> |:---:|:---:|
> | ↑ | 向上移動 |
> | ↓ | 向下移動 |
> | Space | 下一頁 |
> | `q` | 離開閱讀模式 |


---

# File Permissions
- ## 查看權限
  ```
  ls -l
  ```
	- 範例輸出結果
	  ```
	  -rw-r--r-- 1 user group 120 Jan 6 sample.txt
	  ```
	  <br>
	  
	    > [!flow|box] Linux 檔案權限結構
>
> > [!flow-row]
> > > [!flow|outline end] `-`
> > > Type
> >
> > > [!flow|green end] `rw-`
> > > Owner
>
> > [!flow-row]
> > > [!flow|blue end] `r--`
> > > Group
> >
> > > [!flow|yellow end] `r--`
> > > Others

		---

		> [!table-both]
> | 部分 | 說明 |
> |:---:|:---:|
> | Type | 檔案類型 |
> | Owner | 檔案擁有者 |
> | Group | 所屬群組，例如研究團隊 |
> | Others | 其他使用者 |
> 
> > [!table-both]
> | 符號 | 英文 | 功能 | 數值 |
> |:---:|:---:|:---:|:---:|
> | `r` | Read | 讀取 | 4 |
> | `w` | Write | 寫入、修改 | 2 |
> | `x` | Execute | 執行 | 1 |
> | `-` | No permission | 沒有該項權限 | 0 |
		- 數值可以相加
		  
		  > [!table-both]
> | 數值 | 計算 | 權限 |
> |:---:|:---:|:---:|
> | 0 | 0 | `---` |
> | 1 | 1 | `--x` |
> | 2 | 2 | `-w-` |
> | 3 | 2 + 1 | `-wx` |
> | 4 | 4 | `r--` |
> | 5 | 4 + 1 | `r-x` |
> | 6 | 4 + 2 | `rw-` |
> | 7 | 4 + 2 + 1 | `rwx` |
- ## chmod
	- 變更檔案權限
	  ```
	  chmod 744 sample.txt
	  ```
		- 代表
			- Owner：7，可以讀取、寫入、執行
			- Group：4，只能讀取
			- Others：4，只能讀取
		- 常見的權限設定
		  
		  > [!table-both]
> | 權限 | 常見用途 |
> |:---:|:---:|
> | `644` | 一般文字檔案 |
> | `755` | 可執行腳本、可進入的共享目錄 |
> | `744` | 擁有者可執行，其他人只能讀取的檔案 |
> | `600` | 個人私密檔案 |
> | `700` | 僅擁有者具有完整權限 |
> | `777` | 所有人皆有完整權限，通常應避免 |
	- 也可以使用字母設定
		  ```
		  chmod u+x script.sh
		  ```
		- 代表為檔案擁有者增加 Execute 權限

---

# 查詢不會的指令
- ## --help
	```
ls --help
mkdir --help
rm --help
	```
- ## man
	- Manual 使用手冊
	  ```
	  man ls
	  man chmod
	  ```
- 查詢完按 q 離開

---

# 輔助按鍵


> [!table-both]
> | 操作 | 功能 |
> |:---:|:---:|
> | Tab | 自動補全檔名、目錄名 |
> | ↑ | 取得上一個指令 |
> | ↓ | 取得較新的指令 |
> | `clear` | 清除目前畫面 |
> | `exit` | 離開目前 Shell 或遠端連線 |

---

# 指令總整理


> [!table-both]
> | 指令 | 英文含義 | 中文功能 |
> |:---:|:---:|:---:|
> | `pwd` | Print Working Directory | 查看目前位置 |
> | `ls` | List | 列出檔案 |
> | `cd` | Change Directory | 切換目錄 |
> | `mkdir` | Make Directory | 建立目錄 |
> | `touch` | Touch | 建立空白檔案、更新時間 |
> | `rm` | Remove | 刪除 |
> | `mv` | Move | 移動、重新命名 |
> | `cp` | Copy | 複製 |
> | `echo` | Echo | 輸出文字 |
> | `>` | Output Redirection | 將輸出寫入檔案 |
> | `more` | More | 閱讀文字檔 |
> | `less` | Less | 互動式閱讀文字檔 |
> | `vi` | Visual Editor | 編輯文字檔 |
> | `chmod` | Change Mode | 修改檔案權限 |
> | `man` | Manual | 查閱使用手冊 |
> | `alias` | Alias | 設定指令別名 |
> | `clear` | Clear | 清除畫面 |
> | `ssh` | Secure Shell | 遠端登入 |
> | `exit` | Exit | 離開 |


---

# Vim 文字編輯器
- Vim 與一般文字編輯器不同，具有不同的操作模式，進入 Vim 之後，操作規則與外部 Bash 指令不同
- 未來撰寫長篇 Python、R 或 Shell Script 時，可以使用 Visual Studio Code 等編輯器，不需要所有程式碼都透過 Vim 編輯 
	- ## 開啟檔案
	  ```
	  vi assignment.2.txt
	  ```
	- ## 常見 Vim 指令
	  
	  > [!table-both]
> | 指令 | 全名或意思 |
> |:---:|:---:|
> | `i` | Insert |
> | `Esc` | 回到 Normal Mode |
> | `:w` | Write，儲存 |
> | `:q` | Quit，離開 |
> | `:wq` | Write and Quit |
> | `:q!` | 不儲存，強制離開 |
