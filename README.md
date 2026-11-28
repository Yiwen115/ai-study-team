# 共學小隊 v4｜課程平台 + AI 共學夥伴

- `index.html`：課程平台（單元一～三、情境、檢核、工作區、作業中心），「AI 共學夥伴」頁內嵌完整 AI 工作空間。
- `chat.html` + `app.js` + `style.css` + `config.js`：原 v3 AI 機器人（語音輸入／朗讀、班級通行碼、檔案上傳、對話紀錄、專注計時、工具箱）。
- `theme.css`：韓系奶油／鼠尾草綠主題。
- `worker/index.js`：貼到 Cloudflare Worker `study-team-api`（Workers AI binding 名稱 `AI`；`ALLOWED_ORIGINS` 含 https://yiwen115.github.io；通行碼用 `CLASSROOM_CODE`）。新版同時相容舊平台的 `{message}` 格式，並支援協助模式與課程情境。
- 全部前端檔案放在 GitHub Pages 同一層；訪談影片請命名 `interview.mp4` 放根目錄。
- 保留原 `assets/` 資料夾即可，新版不再需要字型檔。
