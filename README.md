# 大學舞蹈社 靜態網頁原型

快速說明：

- 開啟本專案資料夾後，直接以瀏覽器開啟 `index.html` 即可預覽原型頁面。
- 若要啟動本機靜態伺服器（例如要避免某些瀏覽器的本地檔案限制），在資料夾執行：

```bash
python3 -m http.server 8000
# 或
# npx serve .
```

- `index.html`：主頁與各區塊
- `styles.css`：樣式（內含深色/淺色主題變數）
- `script.js`：互動：週課表、曲風探索器與主題切換

下一步建議：
- 替換 Hero 背景影片或圖像資源（將 `index.html` 內 video source 加上檔案路徑）
- 將照片牆與影片嵌入換成社團真實素材
- 若要儲存報名表單，串接 Google Forms 或後端 API
