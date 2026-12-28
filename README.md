# TCNS Chess — engine cờ vua UCI bằng JavaScript

**Chơi ngay:** https://my-own-engine-jp6e.vercel.app

Engine cờ vua viết bằng Node.js thuần (≥ 18), không cần cài thư viện nào. Nói chuyện qua giao thức UCI nên dùng được với
Cute Chess, Arena, Lichess-bot, v.v.

## Đấu với máy

Chạy `npm run web` (hoặc nhấp đúp `web.cmd`), mở http://localhost:3000 rồi chọn tab "Chơi".

- 9 đối thủ máy, hoặc hai người cùng máy. Bốn bạn đầu dùng engine của dự án nhìn nông và cố ý sai số (Elo ước lượng);
  năm bạn sau dùng Stockfish (có giới hạn Elo, trừ bạn cuối), không có Stockfish thì dùng engine của dự án.
- Có đồng hồ, đi lại, gợi ý, đầu hàng, chọn quân phong cấp, âm thanh. Ván dở được lưu trong trình duyệt để chơi tiếp.
- Hết ván thì bấm "Xem lại ván" để phân tích, hoặc "Chép PGN".
- Chuột phải: bấm để tô ô, kéo để vẽ mũi tên. Nút bánh răng: đổi bộ quân, màu bàn cờ, âm thanh.
- Bộ quân mặc định trong `web/pieces/tcns/` là hình tự vẽ; sửa `tools/make-pieces.js` rồi chạy lại để đổi dáng quân.

## Học, câu đố và coach

- **Học:** khai cuộc và biến thể, gambit, bẫy, tàn cuộc (đấu với Stockfish từ thế mẫu), chiến lược, ván mẫu. Mỗi biến có hai chế độ:
  "Xem" với lời giảng từng nước, và "Luyện tập" tự đi lại, sai thì được sửa ngay.
- **Câu đố:** có điểm xếp hạng, theo chủ đề, câu mỗi ngày, đua 3 phút, sinh tồn. Câu đố do `tools/mine-puzzles.js` đào từ các ván
  máy tự chơi; Stockfish xác nhận mỗi câu chỉ có một lời giải. Độ khó là ước lượng.
- **Nhận diện đòn:** đòn đôi, ghim, xiên, tấn công mở, quân treo, dọa chiếu hết… hiện ngay trên bàn (nút tia chớp hoặc phím T).
- **Coach:** chấm từng nước ngay trong ván, giải thích vì sao sai, cảnh báo, gợi ý hai mức; sau ván thì cho thử lại nước sai và đề xuất bài nên luyện.
- Sau khi sửa bài trong `src/openings.js` hoặc `src/lessons.js`, chạy `node tools/check-lessons.js` để Stockfish rà lại.

## Giao diện phân tích ván Chess.com

Chạy `npm run web` (hoặc nhấp đúp `web.cmd`) rồi mở http://localhost:3000.

- Nhập ván theo tên tài khoản, theo link ván, hoặc dán PGN. Chỉ hỗ trợ cờ chuẩn.
- "Phân tích cả ván" dùng Stockfish (hoặc engine của dự án nếu không có Stockfish): thanh đánh giá, biểu đồ, nước gợi ý, độ chính xác.
- Bấm quân trên bàn cờ để đi thử nhánh khác. Nút bóng đèn hiện mũi tên gợi ý, phím cách tự chạy ván.
- Bộ quân "Cổ điển" trong `web/pieces/` là bộ "cburnett" của Colin M.L. Burnett (CC BY-SA 3.0 / GPL), lấy từ mã nguồn Lichess.
- Chế độ mặc định "Thông minh" chấm nhanh cả ván (0,5 giây/thế), rồi tính sâu (3 giây) tối đa 16 nước mất điểm nhiều nhất.
- Số liệu tính theo công thức riêng ở đây nên sẽ khác Game Review của Chess.com.
- Stockfish: tải bản cho máy bạn từ https://stockfishchess.org/download/ rồi giải nén vào `engines/stockfish/`,
  hoặc đặt biến môi trường `STOCKFISH_PATH`. Stockfish theo giấy phép GPLv3, không thuộc mã nguồn dự án này.
- Mở theo link dựa vào một endpoint không công bố của Chess.com, có thể ngừng hoạt động; khi đó dùng tên tài khoản hoặc PGN.

## Chạy

```
node src/uci.js          # chế độ UCI (hoặc chạy uci.cmd để nạp vào GUI)
node src/play.js         # chơi thử trong terminal: gõ nước đi dạng e2e4, phong cấp e7e8q
node src/play.js --black --ms=3000   # bạn cầm đen, máy nghĩ 3 giây mỗi nước
npm test                 # perft + tìm nước + UCI + PGN + máy chủ web
```

Nạp vào GUI: chọn "Add engine / UCI engine", trỏ tới `uci.cmd` (Windows).

Lệnh UCI hỗ trợ: `uci`, `isready`, `ucinewgame`, `position [startpos|fen …] moves …`, `go` (`depth`, `movetime`, `wtime/btime/winc/binc`,
`movestogo`, `nodes`, `infinite`), `stop`, `setoption name Hash value N`, `quit`. Thêm `go perft N` để kiểm tra bộ sinh nước đi.

## Cấu trúc

| File | Nội dung |
| --- | --- |
| `src/board.js` | Bàn cờ 0x88, sinh nước đi, make/unmake, Zobrist, FEN, perft |
| `src/eval.js` | Vật chất + bảng giá trị ô, cấu trúc tốt, cột mở, độ linh hoạt, an toàn vua, nội suy trung cuộc/tàn cuộc, cặp tượng, hòa do thiếu quân |
| `src/engine.js` | Lặp sâu dần, alpha-beta + PVS, aspiration window, bảng băm, nước null, LMR, futility, killer/history, quiescence + SEE, quản lý thời gian |
| `src/worker.js`, `src/uci.js` | Giao thức UCI; tìm kiếm chạy ở luồng riêng để `stop` có tác dụng ngay |
| `src/server.js`, `src/chesscom.js`, `web/` | Giao diện web và lấy ván từ Chess.com |
| `src/stockfish.js` | Chạy Stockfish qua UCI cho giao diện web |
| `src/pgn.js`, `src/analysis.js` | Đọc PGN/SAN, phân loại nước đi |
| `src/game.js` | Luật kết thúc ván: chiếu hết, hòa, hết giờ |
| `web/play.js`, `web/sound.js` | Ván đấu với máy, âm thanh |
| `src/tactics.js`, `src/coach.js` | Nhận diện đòn chiến thuật, lời giảng của coach |
| `src/openings.js`, `src/lessons.js`, `src/puzzles.js` | Nội dung học và câu đố |
| `web/drill.js`, `web/learn.js`, `web/coach-view.js`, `web/store.js` | Chế độ luyện, trang học, khung coach, dữ liệu người dùng |
| `src/play.js` | Chơi thử trong terminal |
| `test/engine.test.js` | Perft 5 thế chuẩn, kiểm tra hash, chiếu hết, ăn quân, hòa, UCI |
| `test/game.test.js` | Luật kết thúc ván, xuất PGN, hàm đánh giá, SEE, cấp máy |

## Ghi chú

- Perft đã khớp số liệu chuẩn (thế bắt đầu độ sâu 5 = 4.865.609 nút), nên bộ sinh nước đi đúng cả nhập thành, ăn tốt qua đường và phong cấp.
- Tốc độ khoảng 0,5–1 triệu nút/giây, tìm được độ sâu ~11 trong 2 giây ở thế bắt đầu.
- Bản 28/12/2026 thắng bản trước đó 65, hòa 8, thua 23 trong 96 ván (60 ms/nước), khoảng +163 Elo (khoảng tin cậy 95%: 95–245).
- Hướng cải thiện tiếp: sách khai cuộc, tinh chỉnh hệ số đánh giá, chơi trực tuyến giữa hai máy (cần máy chủ).

## Đăng web (MyOwnEngine)

`npm run build` gom trang tĩnh vào `dist/`; `npx vercel deploy --prod` đăng lên Vercel theo `vercel.json`.
Ở bản web, Stockfish 19 lite (WASM, trong `web/vendor/stockfish/`, GPLv3) chạy ngay trong trình duyệt, còn `api/` gọi Chess.com hộ.
