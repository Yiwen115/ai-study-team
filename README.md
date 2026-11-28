# 共學小隊 v4｜課程平台 + AI 共學夥伴

- 知識庫已內嵌在 `index.html`，不需要 JSON 檔。PDF 為直接下載（html2canvas + jsPDF，由 cdnjs 載入）。
- `index.html`：課程平台（單元一～三、情境、檢核、工作區、作業中心），「AI 共學夥伴」頁內嵌完整 AI 工作空間。
- `chat.html` + `app.js` + `style.css` + `config.js`：原 v3 AI 機器人（語音輸入／朗讀、班級通行碼、檔案上傳、對話紀錄、專注計時、工具箱）。
- `theme.css`：韓系奶油／鼠尾草綠主題。
- `worker/index.js`：貼到 Cloudflare Worker `study-team-api`（Workers AI binding 名稱 `AI`；`ALLOWED_ORIGINS` 含 https://yiwen115.github.io；通行碼用 `CLASSROOM_CODE`）。新版同時相容舊平台的 `{message}` 格式，並支援協助模式與課程情境。
- 全部前端檔案放在 GitHub Pages 同一層；訪談影片請命名 `interview.mp4` 放根目錄。
- 保留原 `assets/` 資料夾即可，新版不再需要字型檔。

## v4.3 補充
- 平台定位：Google Classroom 為主，平台為輔助。`0 課程導覽` 列出 Classroom 12 個任務順序並對照平台功能。
- 三大工具為預設腳本的「擬 AI」操作台（不需連線），每項有「請 AI 進一步優化」交給 AI 共學夥伴。
- 影片：在 `index.html` 搜尋 `VIDEO_URLS`，填入 YouTube 或 Google Drive 連結；或把 `interview.mp4`、`demo-task.mp4`、`demo-ideas.mp4`、`demo-tone.mp4` 放在根目錄。
