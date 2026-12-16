# Flowchart Drawing Tool 流程圖繪製工具

A bilingual (English / 中文) flowchart assignment for junior-high students: draw a BMI flowchart, get step-by-step hints, check your own work, and hand in a file the teacher can grade automatically.

雙語（英文／中文）的國中流程圖作業：學生畫出 BMI 流程圖，小幫手一步步提示，學生可以自己提交批改，再繳交作業檔讓老師自動批改。

## Pages 頁面

| Page 頁面 | Path 路徑 | For 使用者 |
|---|---|---|
| Home 首頁 | `index.html` | Everyone 所有人 |
| Dog Talk 小狗對話（Classwork L2-1） | `dog/` | Students 學生 |
| Free Draw 自由繪製 | `free/` | Anyone 任何人 |
| BMI Drawing Tool BMI 繪製工具 | `bmi/` | Students 學生 |
| Pass or Fail Tool 成績及格判斷工具 | `score/` | Students 學生 |
| Scratch Lab: Pass or Fail 積木程式 | `scratch/` | Students 學生 |
| Scratch Lab: BMI 積木程式 | `scratch-bmi/` | Students 學生 |
| Grading Desk 批改台 | `grader/` | Teachers 教師 |
| Gradebook 成績登錄 | `teach/` | Teachers, signed in with 新北市 OpenID + teacher password 教師 |
| My Scores 我的成績 | `me/` | Students, signed in with 新北市 OpenID 學生（新北市 OpenID 登入） |
| Winter Homework: English Typing 115學年度七年級寒假作業：英文打字 | `typing/` | Students: 新北市 OpenID, or class + seat + name checked against the 名單 Roster tab 學生 |

Live site 網址：https://taksito.github.io/flowchart-work/

All pages are single, self-contained HTML files. No build step and no server are needed.
每個頁面都是單一 HTML 檔，不需要編譯或伺服器。

## The BMI task BMI 題目

Input height and weight, compute `BMI = weight ÷ height²` (height in metres), then output:
輸入身高與體重，計算 BMI（身高用公尺），再輸出：

| BMI | Output 輸出 |
|---|---|
| BMI < 18.5 | thin |
| 18.5 ≤ BMI < 24 | normal |
| 24 ≤ BMI < 27 | overweight |
| BMI ≥ 27 | obesity |

## Dog Talk 小狗對話（Classwork L2-1）

- `dog/`: two scripts in one chart. CAT: START CAT → go to (-160, 0) → repeat 10 { move 10 steps } → say "eat together?" → broadcast "eat". DOG: START DOG receive "eat" → says "sure!". 貓走 10 步、說話並廣播 eat，狗收到後說 sure!。
- say / says may be a PROCESS or an OUTPUT (the helper suggests OUTPUT); broadcast may be the last rounded shape, or a PROCESS followed by END. say／says 用處理或輸出都算對。
- Scoring in three steps: Shapes 60 (rounded × 3, LOOP × 1, PROCESS/OUTPUT × 4) → Text 30 (8 labels) → Lines 10 (connections 4 + run 6). The run follows the chart: the cat goes to (-160, 0) and moves 10 times, then says and broadcasts; the dog hears "eat" and says "sure!". All three runs right = full marks.

## Free Draw 自由繪製

The same board without the BMI helper or Check button. Drawings are saved separately from the BMI task. 和 BMI 畫板相同，但沒有小幫手與提交批改；作品和 BMI 作業分開儲存。

## BMI Drawing Tool BMI 繪製工具

- Shapes: START, END, INPUT, OUTPUT, PROCESS, DECISION, LOOP, DOCUMENT, CONNECTOR.
- INPUT / OUTPUT add the prefix automatically (type `height` → `input height`). INPUT／OUTPUT 會自動加上前綴。
- Helper 小幫手: rule-based hints from START to the last line, highlighting the shape to fix. 依規則一步步提示，並框出要修改的圖形（不使用 AI，不耗額度）。
- Select 框選: drag on empty space to select; Copy / Paste / Duplicate / Delete; Ctrl+C, Ctrl+V, Ctrl+A, arrow keys. Hold Space or switch to Pan to move the canvas.
- Check 提交批改: shows the score, bilingual feedback and the 8 BMI tests. A fully correct chart unlocks a PNG certificate (完成圖), with a Bilingual Star badge for all-English charts.
- Files 檔案: download / open `.json` work files; “我的作品” keeps several drawings in the browser.

## Pass or Fail Tool 成績及格判斷工具

Input four scores, compute the total and the average (total ÷ 4), then output `pass` if the average is 60 or more, otherwise `fail` (exactly 60 passes).
輸入四個成績，算出總分與平均（總分 ÷ 4），平均 ≥ 60 輸出 pass，否則輸出 fail（剛好 60 算 pass）。

- Any variable names work: s1–s4, a–d, score1–score4, or Chinese names. One INPUT per score, or `input s1, s2, s3, s4`. 變數名稱不限，可以一個 INPUT 一個成績，也可以寫在同一個 INPUT。
- The helper checks the inputs, the total, the average (÷ 4, not ÷ 3), the `>= 60` boundary and the Yes/No lines. 小幫手會檢查輸入、總分、平均、>= 60 的邊界和 Yes/No 接線。
- Rubric (100): Structure 20, Input 10, Process 20, Decision 15, Output 10, Test run 25 (8 sets of scores, including averages of exactly 60 and 59.75).

## Scratch Lab 積木程式

A Scratch-style block editor built with [Blockly](https://developers.google.com/blockly) (loaded from unpkg). 用 Blockly 做的 Scratch 風格積木編輯器。

- Blocks 積木：when ⚑ clicked, ask and wait / answer, say, variables (set, change), + − × ÷, > < =, and / or / not, join, round, if then (else), repeat, wait.
- Stage 舞台：press **Run 執行** to run the program; the robot asks questions and says the result. Tick ☐ next to a variable or **answer** in the palette to watch its value on the stage.
- Click to try 點積木試試看：like Scratch, click any block in the code area to run its whole stack right away, without the green flag — e.g. click `change sum by 1` and the sum on the stage goes up by 1. Values stay on the stage between clicks (Run ⚑ starts again from 0). Click (or double-click) a loose reporter such as `(sum + 2)`, `<i = n>`, `answer` or a variable to see its value in a small bubble right above that block (true is green, false is red). Only say and ask talk on the stage. 像 Scratch 一樣，直接點程式區的積木就會執行那一整疊；數值會保留，按 Run 才從 0 開始。
- Duplicate 複製：right-click → Duplicate copies the block together with every block attached below it, like Scratch.
- Tasks 題目：**BMI** (`scratch-bmi/`) — ask height and weight, set bmi to weight / (height * height), and say thin / normal / overweight / obesity; tests answer height 1.5 m (or 150 cm) with 8 weights. Rubric: Structure 15, Input 15, Process 20, Decision 20, Output 10, Test run 20.
- **Pass or Fail** — ask four scores, store them in variables, compute total and average, then say `pass` (average ≥ 60) or `fail`.
- Helper 小幫手 walks through Flag → Ask → Save → Total → Average → If → Say → Test. Check runs the program with 8 sets of scores and unlocks the certificate.
- Rubric (100): Structure 15, Input 15, Process 20, Decision 15, Output 10, Test run 25.
- Submit 繳交 uses unit `scratch` in the Apps Script (see GOOGLE-DRIVE.md; update the script if it was deployed before this unit existed).

## Summation 1 加到 n

- Flowchart (`sum/`), built like the Scratch version: input n, sum = 0, i = 0, a **LOOP 重複** shape with `repeat n`, inside it i = i + 1 (Scratch: change i by 1) and sum = sum + i (Scratch: change sum by i), a line back to the LOOP, then output sum. A DECISION `i <= n` loop also works. 流程圖和 Scratch 一樣用「repeat n」：i = i + 1 就是 change i by 1，sum = sum + i 就是 change sum by i；用判斷 i <= n 也可以。
- The LOOP shape has two lines out: the one that comes back around is the loop body, the other one runs after the loop finishes (labels are optional). LOOP 拉兩條線：會繞回來的是重複的內容，另一條是做完以後。
- Scratch (`scratch-sum/`): ask n, set n to answer, set sum and i to 0, repeat (n) { change i by 1, change sum by (i) }, say (sum). A **repeat until** block was added for this unit. 積木：新增「repeat until 重複直到」積木。
- Tests 測試：n = 1, 2, 3, 4, 5, 10, 20, 100 → 1, 3, 6, 10, 15, 55, 210, 5050.
- Rubric (flowchart): Structure 20, Input 10, Process 25 (start values 5, add 10, count 10), Loop 15, Output 5, Test run 25. Scratch: Structure 10, Input 15, Process 20, Loop 20, Output 10, Test run 25.
- Any correct approach gets full marks: sum += i, i++, counting down, i > n with Yes/No swapped, or the formula sum = n × (n + 1) / 2. 不同的正確寫法都給滿分，直接用公式也算對。
- The INPUT / OUTPUT / PROCESS / DECISION boxes show n, sum, sum = sum + i and i <= n as hints. 圖形的提示文字是 n、sum、sum = sum + i、i <= n。
- Common mistakes get a direct hint: i < n misses the last number, outputting i instead of sum, a loop with no i = i + 1 never stops. 常見錯誤會直接提示。
- In this unit a loop through a decision is correct, so red lines only mark loops with no decision (they never stop). 這個單元的迴圈是正確的，只有沒有判斷、停不下來的迴圈才標紅線。

## Password Check 密碼檢查 (Scratch)

- `scratch-pw/`: password 137 (or any password the student sets), ask, `repeat until <(answer = password) or (count = 3)>` { say 密碼錯誤, change count by 1, ask again }, then if answer = password say 歡迎使用本系統, else say 輸入密碼錯誤3次，帳號已被鎖定. A **stop all 停止全部** block was added.
- Six test runs feed answers in order (137 / 1,137 / 1,2,137 / 1,2,3 / 999,0,1378 / 1,2,3,137) and check the final message (welcome or locked, by keyword) and how many times the program asked.
- Rubric: Structure 10, Input 15, Process 15, Decision 30, Output 5, Test run 25. All six tests right = full marks, whatever the method.

## Sheet Lab 試算表練習

- `sheet/`: a simulated spreadsheet (columns A–L, rows 1–40) with the 漫動國中 first-term score sheet. Students fill I4:L26 with formulas: Total `=SUM(D4:H4)`, Average `=AVERAGE(D4:H4)` (blank = absent, skipped), Passed or not `=IF(J4>=60,"及格","不及格")`, Rank `=RANK(I4,$I$4:$I$26)`.
- Works like a real sheet: formula bar, click or drag cells while typing a formula, F4 adds $, fill handle, Ctrl+C / Ctrl+V / Ctrl+D with relative references, undo, saved in the browser, download / open `.json`.
- Functions: SUM, AVERAGE, MAX, MIN, COUNT, COUNTA, COUNTIF, ROUND, ABS, IF, AND, OR, NOT, RANK / RANK.EQ. Errors: #DIV/0!, #NAME?, #N/A, #REF!, #VALUE!.
- Two sheets (tabs at the bottom, `sheet/#2` opens the second): **1 · Scores 成績計算** as above; **2 · Counts 人數統計（含複習）** repeats I–L as review and adds rows 31–37 for each subject D–H: Participant counts `=COUNT(D4:D26)`, 100 `=COUNTIF(D4:D26,100)`, 99-90 … 69-60 `=COUNTIFS(D4:D26,">=90",D4:D26,"<=99")` (or COUNTIF differences), <60 `=COUNTIF(D4:D26,"<60")`. Each sheet is saved separately.
- Scoring rule: only formulas that point at cells count (typed numbers or `=93+98` get nothing). The first cell (I4 / D31 / D32:D37) is typed; every other cell must be filled by **dragging the fill handle** — cells typed, pasted or filled with Ctrl+D get no points. The page records how each cell got its content (`how`: type / fill / paste / filld), saved with the work. Dragging uses pointer capture, so it keeps going outside the grid; holding near or past an edge scrolls up, down, left or right.
- Sheet 1 (100): each of I–L 25 = first row 10 (6 for the right answer, the other 4 for using the function) + dragged rows 15. Sheet 2 (100): review I–L 20 in all, 5 each (first row 2 + dragged 3), participant counts 10 (D31 4 + dragged E–H 6), score bands 70 (D32:D37 28 + dragged E–H 42). Band labels: 100, 90-99, 80-89, 70-79, 60-69, < 60.
- Check 提交批改 shows each part's points, what is missing, and can outline the cells that did not score. Rank by Total or by Average both count; ROUND to 1 decimal is accepted. Engine and grader: `src/sheet-engine.js` (inlined into the page).

## Scratch Exam 考試：補救教學成績

- `exam-flow/`: the flowchart board for planning before the exam (not graded). Signed in with 新北市 OpenID, students save drafts to the cloud (`draft_save`, latest 10 kept in the folder 考試流程圖暫存 Exam Drafts) and open any of them again (`draft_get`). 考前畫流程圖，不計分；登入後可以暫存到雲端（保留最近 10 次）並讀回。
- `exam/`: the Scratch Lab in exam mode — no helper, no Check, no score shown. Students sign in (or type class, number and name) and enter **today's 4-digit code**; the code changes every day and is worked out in the Apps Script from a secret kept in Script Properties (`EXAM_SECRET`), so it is never in this repository. A right code gives a signed ticket for `EXAM_HOURS` (3) hours, the same day only. Eight wrong codes for one student in 10 minutes are blocked for 10 minutes.
- Hand in 交卷: `exam_submit` saves the program to the folder Scratch 考試 Exam (one file per student, the last one counts) and a row in the tab 考試成績 Exam.
- Teacher 老師: on the exam page press **Teacher 老師**, sign in with 新北市 OpenID (an account in `TEACHERS`) and type the Gradebook teacher password (`TEACHER_KEY`). **Today's code 顯示今日密碼** shows the code; **Load 載入成績** loads a class, grades every program again on the page, lists missing students, and **Open 開啟** shows a student's blocks; **Write to sheet 寫入試算表** writes the scores to 考試成績 Exam. The exam is not one of the eight assignments in the Gradebook.
- Scores 成績: after handing in, the student sees **only the score** (no fixes, no test details) and can look it up again on My Scores 我的成績. The exam is unit `exam` (UNITS, folder 「Scratch 考試 Exam」): each hand-in also writes a row to 成績 Scores (no fixes or comment) and the submission log, so it shows in the Gradebook 成績簿 as a column, where the teacher can type a changed score like any unit. Teacher regrades (Write to sheet) update both tabs.
- Try it 試用: on the gate, **Try it 試用（不存檔）** needs only today's code (no name). It shows the score and how many tests passed, and saves nothing — for the teacher to test the exam.
- Answer 標準答案 (the teacher's flowchart): ask, `set score to answer`, `repeat until <(score > 60) or (score = 60)>` { say 進行教學, ask, set score to answer }, `if <score < 80>` say 剛好及格 else say 很棒. 60 passes and 80 is 很棒. (No last sentence: 您的成績是…恭喜你完成測驗 was dropped; it is allowed but earns nothing.)
- Timer 計時: 25 minutes from the student's first block (kept on the server, tab 考試狀態 Exam Status, so another computer cannot restart it); after time up the exam stays locked until the teacher presses Unlock 解鎖 in the teacher panel; handed in automatically with 1 minute left and at time up (then the page locks). Students may also hand in themselves, as often as they like; the **highest** score is kept (Apps Script examSubmit_).
- Each class's own question 每班題目不同: everyone in a class gets the same question, other classes differ (the same every time, so regrading matches); the pass line is 55–65, the great line 75–85, the pass word 剛好及格／剛好過關／剛好通過 and the great word 很棒／優秀／厲害. The exam page shows the class's numbers and words; a try-out gets a random set.
- Strict 嚴格: each say line with a typo (close to 進行教學／剛好及格／很棒 but not exact, e.g. 進行教的) costs **10 points** per line; spaces, commas and a final 。！ are ignored. Words that are not close at all fail the tests. The variable must be called `score`.
- Tests 測試 (8, 7.5 each = 60): 90, 70, 80, 79, 60, 59→75, 30→45→95, 10→60 — how many times it asks, how many times it says 進行教學, 很棒 or 剛好及格 after the loop, no other sentences.
- Blocks 積木 (40 at most, so dragging the blocks out without a working program is 40 or less): structure 5, variable score 5, input 8, decision 14 (repeat until 4 + condition with score and 60 3, if…else 4 + condition with score and 80 3), output 8 (進行教學 4, 剛好及格 + 很棒 4).

## Flowchart scoring in three steps 流程圖三階段計分

BMI, Pass or Fail and Summation flowcharts are scored as **1. Shapes 圖形 60** (the right kinds and number of shapes) → **2. Text 文字 30** (the right inputs, formulas, conditions and outputs) → **3. Lines 線段 10** (connections 4 + test runs 6). Dragging out every shape gives 60, correct text brings it to 90, and correct lines (all tests pass) make it 100. 拉完圖形 60 分、文字打對 90 分、線段接對 100 分。

The Scratch units use the same three steps: **1. Blocks 積木 60** (the right kinds and number of blocks, attached or not) → **2. Text 文字 30** (typed text, numbers and variables, checked even before the blocks are snapped together) → **3. Snapped 接對 10** (everything under the green flag in the right order and nesting, plus test runs). 積木拉齊 60 分、文字打對 90 分、接對 100 分。

## Helper robot 小幫手機器人

- Hints are hidden until a student clicks the robot. Hovering says 「你真的需要提示嗎？點我一下。」; clicking opens the hint card; the small red ✕ at the robot's bottom-left closes it and the robot says 「如果有需要，再點我喔！」. 提示預設收起，點機器人才會出現；紅色小按鈕關閉提示。
- While students work it now and then cheers 「加油，好好解題！」; after a minute with no activity it quietly reminds 「請專心聽課喔。」 (at most every few minutes). 操作時偶爾說加油；一段時間沒操作會輕輕提醒專心聽課。
- Scratch Lab: a small robot walks back and forth above the hint card. Flowcharts: only the robot's head sits in the bottom-left corner; its eyes blink and follow the mouse. Motion stops for users who turn on “reduce motion”. Scratch 版機器人會走來走去；流程圖只放機器人的頭，眼睛會眨、會看滑鼠。

## Grading Desk 批改台

- Units 單元：switch between **BMI**, **Pass or Fail**, **Scratch**, **Scratch BMI**, **Summation** and **Scratch Sum** at the top. Uploaded files go to the right unit automatically. 上方切換單元，上傳的檔案會自動分到對應單元。

- **Load all 讀取全部作業**: loads every unit and class from Google Drive in small batches, with a progress bar showing how many works there are and how many have loaded (Stop is available). 一次讀取雲端上全部單元、全部班級的作業，有進度條顯示總共幾份、已讀取幾份。
- **Delete 刪除作品**: press the red Delete button three times to remove a work (e.g. a wrong name). A work loaded from Google Drive is also moved to the Drive trash, so it will not come back on the next load (it can still be restored from the trash). 按三次才會刪除；從雲端載入的作業會移到雲端硬碟的垃圾桶。
- **其他 Other**: works with no class, or a class outside this course, are grouped under 其他 Other in the Class menus (both on the desk and in Google Drive loading). Fix them with Edit name; for works from Drive the file in Drive is renamed too. 不知道班級座號的作業放在「其他」，用「修改班級座號姓名」更正，雲端檔名也會一起改。
- **Seventh grade only 只用七年級**: `classPrefix: '7'` in `config.js` and `CLASS_PREFIX: '7'` in `Code.gs` keep only 7xx classes from the roster. Leave them empty to use every class. 名單只取七年級的班級。
- **Computer code 電腦代號**: each browser gets a random code such as `PC-7F3K` the first time it opens the site, and it is sent with every submission (new column 電腦代號 Device in 繳交紀錄 Submissions, also in the CSV). The desk shows it on each work and lists **Same computer 同一台電腦交了多人的作業** when one computer submitted for different students. Clearing browser data or switching browsers makes a new code. 每台電腦的瀏覽器有一組代號，繳交時一起送出；同一台電腦交了不同學生的作業會列出來。
- **Class 班級**: Google Drive → choose a class (701, 702, …) to load just that class, which is much faster. The Class menu at the top filters the list; with the 名單 Roster tab in the score sheet, the desk lists who has **not submitted 未繳交** yet (matched by class and seat number). 可以一次只載入一個班；選了班級會列出還沒繳交的學生（依名單的班級座號比對）。
- Upload many `.json` files at once (or drag them in). 一次上傳多份作業檔。
- Rubric (100 points): Structure 20, Input 10, Process 10, Decision 20, Output 10, Test run 30.
- The test run actually executes each chart with BMI 16, 18.4, 18.5, 22, 24, 25.5, 27, 32, so different correct layouts (small → large, large → small, ranges, cm or m) all score full marks. 實際執行學生的流程圖，各種正確寫法都能拿滿分。
- English is encouraged, not scored: the desk shows each student's English usage and suggests English words. 英文只鼓勵、不計分。
- Bilingual comments are generated by rules; you can also copy a prompt into any free AI and paste the replies back for the whole class. 評語預設由規則產生，也可以複製提示詞給免費 AI，再整班貼回。
- Export a CSV score sheet. 可匯出 CSV 成績表。
- **Re-check 重新審核**: re-grade every work in the current unit (or one work from its detail page) with the latest rules, and see which scores changed. 用最新規則重新批改整個單元或單份作業，顯示哪些分數有變。
- **Red lines 紅色線**: in the flowchart preview, a line drawn the wrong way (into START, out of END, a loop, or a line whose start can't be reached from START) or a Yes/No line that leads to the wrong output is drawn as a red dashed line and listed under the picture. 方向拉反、形成迴圈或接到錯的方塊的線，會用紅色虛線標出並列在圖下方。
- **Edit name 修改班級座號姓名**: fix a student's class, seat number or name when they typed it wrong. The fix is remembered in this browser, so re-loading the same file keeps the corrected name; saving to the Sheet updates the old row instead of adding a new one (needs the latest `apps-script/Code.gs`). The file in Drive keeps its original name. 修正學生打錯的班級座號姓名；同一台電腦會記住，寫回試算表時會更新原本那一列。
- **Adjust 調整分數**: the teacher can set a final score with a note; the roster marks it with *, and the CSV and Google Sheet use the adjusted score. 老師可以手動調整分數並寫原因，成績表與試算表會用調整後的分數。
- Pass or Fail (flowchart and Scratch): any correct approach gets full marks — an extra variable, no avg variable, or comparing total with 240 all count, as long as all 8 tests pass. 只要八組測試全對，不同寫法都給滿分。

> Note 注意：the Grading Desk opens empty (no sample work). The repository is public, so the grading rules in the source code can still be read by anyone. 批改台打開是空的，不含範例作業；不過本專案公開，原始碼裡的評分規則任何人都看得到。

## Google Drive 雲端繳交與成績登記

Optional. Students press **Submit 繳交** to send their work to the teacher's Google Drive, and the Grading Desk can load the whole class from Drive and write scores back to a Google Sheet. It runs on a free Google Apps Script that the teacher deploys once.
選用功能：學生按「Submit 繳交」，作業直接存進老師的 Google Drive；批改台可以從雲端一次載入全班作業，再把成績寫回 Google 試算表。

Students can be asked to sign in first, with either their school Google account or their 新北市 OpenID (校務行政帳號). 可以要求學生先登入再繳交：學校 Google 帳號，或新北市 OpenID（校務行政帳號）。

Setup 設定步驟：[GOOGLE-DRIVE.md](GOOGLE-DRIVE.md) · Script：[`apps-script/Code.gs`](apps-script/Code.gs) · Settings：[`config.js`](config.js)

## Privacy 隱私

Everything runs in the browser. Unless the teacher sets up Google Drive, drawings and uploaded work stay in that browser's local storage. With Google Drive, submitted work goes only to the teacher's own Drive. With 新北市 OpenID sign-in, only the name, class, seat number and account name are kept with the work; the password never reaches this site. 使用新北市 OpenID 登入時，只保留姓名、班級座號和帳號名稱，密碼不會經過本網站。
所有功能都在瀏覽器裡執行。沒有設定 Google Drive 時，作品只存在該瀏覽器；設定後，繳交的作業只會送到老師自己的 Google Drive。
