# MyOwnEngine

![MyOwnEngine: chơi cờ, giải câu đố, học khai cuộc và phân tích ván](web/icons/share.jpg)

**Chơi ngay:** https://my-own-engine-jp6e.vercel.app

Trang web chơi cờ, giải câu đố, học và phân tích ván, miễn phí, không cần tài khoản. Bên trong có một engine cờ vua tự viết bằng Node.js thuần (≥ 18),
không cần cài thư viện nào, nói chuyện qua giao thức UCI nên dùng được với Cute Chess, Arena, Lichess-bot, v.v.

| Trang chủ | Đấu với máy |
| --- | --- |
| ![Trang chủ](docs/trang-chu.webp) | ![Đấu với máy, huấn luyện viên chấm từng nước](docs/choi.webp) |
| **Phân tích ván** | **Học cờ** |
| ![Phân tích từng nước với Stockfish](docs/phan-tich.webp) | ![Trang học](docs/hoc.webp) |

## Trang web

Dùng ngay ở link trên, hoặc chạy `npm run web` (nhấp đúp `web.cmd`) rồi mở http://localhost:3000. Không cần tài khoản; mọi dữ liệu chỉ nằm
trong trình duyệt, sao lưu và khôi phục ở trang Hồ sơ.

- **Chơi:** 15 đối thủ máy từ khoảng 400 Elo tới Stockfish tối đa, đấu với bạn qua link mời, hoặc hai người cùng máy. Có đồng hồ, đặt nước trước,
  đi lại, gợi ý, cầu hòa, huấn luyện viên chấm từng nước. Bảy bạn đầu dùng engine của dự án, Elo là ước lượng.
- **Câu đố:** 7.850 câu từ kho mở của Lichess, 29 chủ đề, điểm xếp hạng, câu mỗi ngày, đua 3 phút, sinh tồn.
- **Học:** luật cơ bản, khai cuộc, gambit, bẫy, tàn cuộc (đấu với máy từ thế mẫu), chiến lược, ván mẫu. Mỗi biến có chế độ xem lời giảng và chế độ tự đi lại.
- **Phân tích:** lấy ván theo tài khoản Chess.com hoặc Lichess, link ván, PGN, tệp PGN, FEN, hoặc tự xếp thế cờ. Có tổng kết, độ chính xác, Elo ước tính
  của ván, điểm nhấn, thử lại nước sai, các biến của máy, biểu đồ. Số liệu tính theo công thức riêng nên khác Game Review của Chess.com.
- **Chia sẻ:** link chứa sẵn cả ván, PGN, FEN, ảnh thế cờ.
- **Giao diện:** nền tối, nền sáng hoặc theo máy, ba bộ quân, tám màu bàn cờ; dùng được trên điện thoại và cài thành ứng dụng.
- Phím tắt: mũi tên tua ván, phím cách tự chạy, F lật bàn, T hiện đòn chiến thuật. Chuột phải để tô ô và vẽ mũi tên.

### Đấu với bạn hoạt động thế nào

Hai trình duyệt gửi nước đi cho nhau qua các máy chủ chuyển tin MQTT công cộng (EMQX, HiveMQ, Mosquitto), dùng cùng lúc cả ba để phòng một nơi hỏng.
Tin được mã hóa AES-GCM bằng khóa nằm trong link mời. Đây là dịch vụ miễn phí không cam kết hoạt động; muốn chắc chắn hơn thì đổi danh sách trong `web/relay.js`
sang máy chủ riêng. Không có trọng tài: luật và đồng hồ do hai máy tự kiểm tra.

### Stockfish và nguồn dữ liệu

- Chạy trên máy: tải Stockfish từ https://stockfishchess.org/download/ rồi giải nén vào `engines/stockfish/`, hoặc đặt `STOCKFISH_PATH`. Không có thì trang dùng
  engine của dự án. Bản web dùng Stockfish 19 lite (WASM). Stockfish theo giấy phép GPLv3.
- Tên khai cuộc và câu đố: kho mở của Lichess (CC0). Cập nhật bằng `tools/import-openings.js` và `tools/import-puzzles.js`.
- Tranh minh họa, chân dung và hai bộ quân "Ngà", "Gỗ" là hình 3D tự dựng bằng mã trong `tools/art/`. Sửa mô hình xong thì chạy `node tools/art/bake.js <tên hình>`
  để dựng lại (cần Edge hoặc Chrome và card đồ họa hỗ trợ WebGL2). Bộ "Cổ điển" là "cburnett" của Colin M.L. Burnett (CC BY-SA 3.0 / GPL).
- Phông chữ Nunito (SIL OFL 1.1) và biểu tượng Phosphor Icons (MIT); giấy phép ở `web/fonts/LICENSES.txt`.
- Mở ván theo link Chess.com dựa vào một endpoint không công bố, có thể ngừng hoạt động; khi đó dùng tên tài khoản hoặc PGN.
- Sửa bài trong `src/openings.js` hoặc `src/lessons.js` xong, chạy `node tools/check-lessons.js` để Stockfish rà lại.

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
| `src/tactics.js`, `src/coach.js` | Nhận diện đòn chiến thuật, lời giảng của coach |
| `src/review.js` | Chấm và tổng kết cả ván |
| `src/openings.js`, `src/lessons.js`, `src/puzzles.js`, `src/opening-names.js` | Nội dung học, câu đố, tên khai cuộc (hai tệp sau tạo tự động) |
| `web/app.js` | Nối các phần, điều hướng, vẽ trang |
| `web/state.js`, `web/store.js`, `web/prefs.js` | Trạng thái đang mở, dữ liệu người dùng, cài đặt |
| `web/play.js`, `web/online.js`, `web/relay.js` | Ván đang đấu, phòng đấu với bạn, đường chuyển tin |
| `web/drill.js`, `web/puzzles.js`, `web/learn.js` | Chế độ luyện, câu đố, trang học |
| `web/import.js`, `web/analyzer.js`, `web/review-view.js` | Lấy ván, phân tích cả ván, trang tổng kết |
| `web/style.css`, `web/art.js`, `web/icons.js` | Giao diện, tranh minh họa, biểu tượng |
| `tools/art/` | Mô hình 3D và bộ dò tia dựng ra các hình trong `web/art/`, `web/pieces/` |
| `web/sw.js` | Mở nhanh từ lần thứ hai, vẫn mở được khi mạng kém hoặc mất mạng (chỉ ở bản đăng web) |
| `src/play.js` | Chơi thử trong terminal |
| `test/engine.test.js` | Perft 5 thế chuẩn, kiểm tra hash, chiếu hết, ăn quân, hòa, UCI |
| `test/game.test.js` | Luật kết thúc ván, xuất PGN, hàm đánh giá, SEE, cấp máy |

## Ghi chú

- Perft đã khớp số liệu chuẩn (thế bắt đầu độ sâu 5 = 4.865.609 nút), nên bộ sinh nước đi đúng cả nhập thành, ăn tốt qua đường và phong cấp.
- Tốc độ khoảng 0,5–1 triệu nút/giây, tìm được độ sâu ~11 trong 2 giây ở thế bắt đầu.
- Bản 28/12/2026 thắng bản trước đó 65, hòa 8, thua 23 trong 96 ván (60 ms/nước), khoảng +163 Elo (khoảng tin cậy 95%: 95–245).
- Hướng cải thiện tiếp: sách khai cuộc, tinh chỉnh hệ số đánh giá, ghép cặp với người lạ (cần máy chủ).

## Đăng web

`npm run build` gom trang tĩnh vào `dist/`; `npx vercel deploy --prod` đăng lên Vercel theo `vercel.json`.
Ở bản web, Stockfish 19 lite (WASM, trong `web/vendor/stockfish/`, GPLv3) chạy ngay trong trình duyệt, còn `api/` gọi Chess.com hộ.
