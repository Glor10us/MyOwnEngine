// Kho khai cuộc, gambit và bẫy. Mỗi biến: [tên, "nước SAN {lời giảng cho nước ngay trước}"].
// Mọi biến được kiểm tra bằng Stockfish trong tools/check-lessons.js.
import { Position } from './board.js';
import { parseSan } from './pgn.js';

export const OPENINGS = [
  // ---------- Khai cuộc mở: 1.e4 e5 ----------
  { id: 'italian', cat: 'opening', group: '1.e4 e5', name: 'Khai cuộc Ý (Italian Game)', side: 'w', level: 1,
    idea: 'Tượng c4 nhắm thẳng vào f7, ô yếu nhất của Đen vì chỉ có vua bảo vệ. Trắng phát triển nhanh, nhập thành sớm rồi đánh trung tâm bằng c3 và d4.',
    lines: [
      ['Giuoco Piano: c3 và d4', '1. e4 {Chiếm trung tâm, mở đường cho tượng và hậu.} e5 2. Nf3 {Phát triển và tấn công ngay tốt e5.} Nc6 3. Bc4 {Tượng nhìn vào f7.} Bc5 4. c3 {Chuẩn bị d4 để có hai tốt trung tâm.} Nf6 {Phản công vào e4.} 5. d4 exd4 6. cxd4 Bb4+ {Nước chiếu quan trọng: nếu tượng lùi, trung tâm của Trắng sẽ rất mạnh.} 7. Bd2 Bxd2+ 8. Nbxd2 d5 {Phá trung tâm ngay. Đây là cách Đen cân bằng.} 9. exd5 Nxd5 10. Qb3 {Dọa mã d5 và nhìn vào f7.} Nce7 11. O-O O-O'],
      ['Giuoco Pianissimo: chơi chậm d3', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 {Giữ chắc e4, chơi dài hơi. Đây là kiểu phổ biến nhất ở đỉnh cao hiện nay.} Nf6 5. c3 {Để dành d4 và mở ô lùi c2 cho tượng.} d6 6. O-O O-O 7. Re1 a6 8. Bb3 {Lùi trước để tránh bị đổi bằng Na5.} Ba7 9. h3 {Ngăn Bg4 ghim mã.} h6 10. Nbd2 {Mã sẽ đi f1 rồi g3, một đường vòng kinh điển.}'],
      ['Phòng thủ hai mã: 4.Ng5', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 {Tấn công f7 lần thứ hai.} d5 {Cách chặn duy nhất hợp lý.} 5. exd5 Na5 {Đừng ăn lại ngay bằng mã. Đuổi tượng trước.} 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 {Đen bỏ một tốt để phát triển nhanh và đuổi quân Trắng.} 9. Nf3 e4 10. Ne5'],
      ['Phòng thủ hai mã: 4.d3', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O O-O 6. Re1 d6 7. a4 {Giành không gian cánh hậu, chừa ô a2 cho tượng.}'],
    ] },
  { id: 'ruy-lopez', cat: 'opening', group: '1.e4 e5', name: 'Tây Ban Nha (Ruy Lopez)', side: 'w', level: 2,
    idea: 'Tượng b5 gây sức ép lên mã c6, quân đang bảo vệ e5. Trắng giữ sức ép lâu dài thay vì tấn công ngay.',
    lines: [
      ['Biến đóng (Closed)', '1. e4 e5 2. Nf3 Nc6 3. Bb5 {Ép vào quân bảo vệ e5.} a6 {Hỏi tượng: đổi hay lùi?} 4. Ba4 Nf6 5. O-O Be7 6. Re1 {Bảo vệ e4, từ giờ mới thật sự dọa ăn e5.} b5 7. Bb3 d6 8. c3 {Chuẩn bị d4 và giữ tượng khỏi bị đổi.} O-O 9. h3 {Ngăn Bg4 trước khi đẩy d4.} Na5 10. Bc2 c5 11. d4 {Trắng đã dựng được trung tâm như ý.} Qc7'],
      ['Biến đổi quân (Exchange)', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 {Đổi để làm Đen có tốt chồng.} dxc6 5. O-O {Đừng ăn e5: Đen có Qd4 lấy lại tốt.} f6 6. d4 exd4 7. Nxd4 c5 8. Nb3 Qxd1 9. Rxd1 {Tàn cuộc: Trắng có đa số tốt lành mạnh ở cánh vua, Đen có cặp tượng.}'],
      ['Phòng thủ Berlin', '1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 {Bức tường Berlin, cực kỳ chắc.} 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ Kxd8 {Đen mất quyền nhập thành nhưng hậu đã đổi và có cặp tượng.} 9. Nc3'],
      ['Biến mở (Open)', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Nxe4 {Đen ăn tốt để có quân hoạt động.} 6. d4 b5 7. Bb3 d5 8. dxe5 Be6 9. c3 Bc5 10. Nbd2 O-O 11. Bc2'],
      ['Tấn công Marshall', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. c3 d5 {Đen thí tốt e5 để tấn công vua.} 9. exd5 Nxd5 10. Nxe5 Nxe5 11. Rxe5 c6 {Chuẩn bị Bd6 và Qh4.} 12. d4 Bd6 13. Re1 Qh4 14. g3 Qh3 {Đen có sức ép lâu dài đổi lấy một tốt.}'],
    ] },
  { id: 'scotch', cat: 'opening', group: '1.e4 e5', name: 'Khai cuộc Scotland (Scotch Game)', side: 'w', level: 1,
    idea: 'Mở trung tâm ngay bằng d4. Trắng có không gian và đường mở cho quân, tránh được nhiều lý thuyết.',
    lines: [
      ['Biến cổ điển', '1. e4 e5 2. Nf3 Nc6 3. d4 {Mở trung tâm ngay.} exd4 4. Nxd4 Bc5 {Tấn công mã d4.} 5. Be3 Qf6 {Tăng sức ép lên d4.} 6. c3 Nge7 7. Bc4 O-O 8. O-O'],
      ['Biến Mieses', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 {Đuổi mã, giành không gian.} Qe7 {Ghim tốt e5 để mã chưa phải chạy.} 7. Qe2 Nd5 8. c4 Ba6 9. b3'],
      ['Bốn mã Scotland', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 {Ghim mã, dọa e4.} 6. Nxc6 bxc6 7. Bd3 d5 8. exd5 cxd5 9. O-O O-O 10. Bg5'],
    ] },
  { id: 'four-knights', cat: 'opening', group: '1.e4 e5', name: 'Bốn mã và Vienna', side: 'w', level: 1,
    idea: 'Phát triển mã hậu sớm để giữ e4 thật chắc, rồi chọn chơi chậm hoặc đẩy f4 tấn công.',
    lines: [
      ['Bốn mã, biến Tây Ban Nha', '1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bb5 Bb4 5. O-O O-O 6. d3 d6 7. Bg5 {Ghim mã, thế đối xứng nhưng Trắng đi trước.} Bxc3 8. bxc3 Qe7'],
      ['Vienna: 3.f4', '1. e4 e5 2. Nc3 Nf6 3. f4 {Như King\'s Gambit nhưng e4 đã được giữ.} d5 {Cách đáp tốt nhất. Ăn f4 sẽ bị e5 đuổi mã.} 4. fxe5 Nxe4 5. Nf3 Be7 6. d4 O-O 7. Bd3 f5'],
    ] },
  { id: 'petrov', cat: 'opening', group: '1.e4 e5', name: 'Phòng thủ Petrov (Nga)', side: 'b', level: 2,
    idea: 'Thay vì bảo vệ e5, Đen phản công e4. Thế cờ đối xứng, chắc và ít rủi ro.',
    lines: [
      ['Biến chính 5.d4', '1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 {Phải đuổi mã trước! Ăn e4 ngay sẽ gặp Qe2 nguy hiểm.} 4. Nf3 Nxe4 5. d4 d5 6. Bd3 Nc6 7. O-O Be7 8. c4 {Trắng đánh vào chỗ đứng của mã e4.} Nb4 9. Be2 O-O'],
      ['Biến Nimzowitsch 5.Nc3', '1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. Nc3 Nxc3 6. dxc3 {Tốt chồng nhưng quân ra rất nhanh.} Be7 7. Be3 O-O 8. Qd2 {Chuẩn bị nhập thành xa và tấn công cánh vua.}'],
    ] },
  { id: 'philidor', cat: 'opening', group: '1.e4 e5', name: 'Phòng thủ Philidor', side: 'b', level: 1,
    idea: 'Giữ e5 bằng tốt d6. Chắc chắn nhưng hơi chật chội.',
    lines: [
      ['Biến Hanham', '1. e4 e5 2. Nf3 d6 3. d4 Nf6 4. Nc3 Nbd7 5. Bc4 Be7 6. O-O O-O 7. Re1 c6 {Mở đường cho hậu và chuẩn bị b5.} 8. a4 {Chặn b5.}'],
      ['Biến đổi tốt', '1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7 6. Bf4 O-O 7. Qd2 {Trắng có không gian và sẽ nhập thành xa.}'],
    ] },
  // ---------- Khai cuộc nửa mở ----------
  { id: 'sicilian', cat: 'opening', group: '1.e4 nước khác', name: 'Phòng thủ Sicilian', side: 'b', level: 2,
    idea: 'Đen dùng tốt c đổi tốt d của Trắng để có hai tốt trung tâm và cột c nửa mở. Đây là cách chơi thắng phổ biến nhất chống 1.e4.',
    lines: [
      ['Najdorf', '1. e4 c5 {Tranh trung tâm bằng tốt cánh, tạo thế bất đối xứng.} 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 {Nước Najdorf: giữ b5, chuẩn bị e5 hoặc b5.} 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O {Nhập thành ngược nhau: hai bên đua nhau đẩy tốt tấn công vua.}'],
      ['Rồng (Dragon)', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 {Tượng g7 sẽ quét cả đường chéo dài.} 6. Be3 Bg7 7. f3 {Chống Ng4 và giữ e4.} O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O {Tấn công Nam Tư: Trắng đẩy h4-h5 và đổi tượng g7.}'],
      ['Cổ điển Sveshnikov', '1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5 {Đuổi mã, chấp nhận ô d5 yếu.} 6. Ndb5 d6 7. Bg5 a6 8. Na3 b5 9. Nd5 {Mã vào ô mạnh nhất.} Be7 10. Bxf6 Bxf6 11. c3'],
      ['Taimanov', '1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nc6 5. Nc3 Qc7 {Linh hoạt, kiểm soát e5.} 6. Be3 a6 7. Qd2 Nf6 8. O-O-O Bb4'],
      ['Alapin 2.c3 (cho Trắng)', '1. e4 c5 2. c3 {Chuẩn bị d4 với hai tốt trung tâm, né lý thuyết.} Nf6 {Tấn công e4 vì mã trắng không còn ra c3 được.} 3. e5 Nd5 4. d4 cxd4 5. Nf3 Nc6 6. cxd4 d6 7. Bc4 Nb6 8. Bb5'],
      ['Sicilian đóng', '1. e4 c5 2. Nc3 Nc6 3. g3 {Chơi chậm, để dành tấn công cánh vua.} g6 4. Bg2 Bg7 5. d3 d6 6. f4 e6 7. Nf3 Nge7 8. O-O O-O'],
    ] },
  { id: 'french', cat: 'opening', group: '1.e4 nước khác', name: 'Phòng thủ Pháp (French)', side: 'b', level: 2,
    idea: 'Đen dựng d5 có e6 chống lưng rồi đánh chân trung tâm Trắng bằng c5. Điểm yếu: tượng c8 bị nhốt.',
    lines: [
      ['Biến tiến (Advance)', '1. e4 e6 2. d4 d5 3. e5 c5 {Đánh vào chân chuỗi tốt, luôn là kế hoạch của Đen.} 4. c3 Nc6 5. Nf3 Qb6 {Dồn sức vào d4 và b2.} 6. a3 Nh6 7. b4 cxd4 8. cxd4 Nf5 {Mã tới f5 cùng ép d4.}'],
      ['Winawer', '1. e4 e6 2. d4 d5 3. Nc3 Bb4 {Ghim mã, dọa e4.} 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Qg4 {Nhắm g7 khi tượng ô đen đã mất.} O-O 8. Bd3'],
      ['Cổ điển', '1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Be7 5. e5 Nfd7 6. Bxe7 Qxe7 7. f4 O-O 8. Nf3 c5 {Kế hoạch quen thuộc: phá d4.}'],
      ['Tarrasch 3.Nd2 (cho Trắng)', '1. e4 e6 2. d4 d5 3. Nd2 {Tránh ghim Bb4.} c5 4. exd5 exd5 5. Ngf3 Nc6 6. Bb5 Bd6 7. dxc5 Bxc5 8. O-O Nge7 9. Nb3 {Trắng chơi chống tốt cô lập d5.}'],
      ['Biến đổi tốt', '1. e4 e6 2. d4 d5 3. exd5 exd5 {Tượng c8 được giải phóng, thế cờ cân bằng.} 4. Nf3 Nf6 5. Bd3 Bd6 6. O-O O-O'],
    ] },
  { id: 'caro-kann', cat: 'opening', group: '1.e4 nước khác', name: 'Phòng thủ Caro-Kann', side: 'b', level: 1,
    idea: 'Giống Pháp nhưng tượng c8 ra được trước khi đẩy e6. Cấu trúc tốt rất chắc, hợp người thích chơi an toàn.',
    lines: [
      ['Cổ điển 4...Bf5', '1. e4 c6 {Chuẩn bị d5.} 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 {Tượng ra ngoài trước khi khóa bằng e6.} 5. Ng3 Bg6 6. h4 {Dọa h5 bắt tượng.} h6 7. Nf3 Nd7 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3 e6'],
      ['Biến tiến', '1. e4 c6 2. d4 d5 3. e5 Bf5 {Khác với Pháp: tượng xấu đã ra ngoài.} 4. Nf3 e6 5. Be2 Nd7 6. O-O Ne7 7. Nbd2 h6 {Chừa ô lùi cho tượng.}'],
      ['Panov (cho Trắng)', '1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 {Trắng nhận tốt cô lập để có quân hoạt động.} Nf6 5. Nc3 e6 6. Nf3 Be7 7. cxd5 Nxd5 8. Bd3 Nc6 9. O-O O-O'],
      ['Biến đổi tốt', '1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Qb3 Qd7'],
    ] },
  { id: 'scandinavian', cat: 'opening', group: '1.e4 nước khác', name: 'Phòng thủ Scandinavia', side: 'b', level: 1,
    idea: 'Thách thức e4 ngay nước đầu. Dễ học vì ít biến, đổi lại hậu phải di chuyển sớm.',
    lines: [
      ['3...Qa5', '1. e4 d5 2. exd5 Qxd5 3. Nc3 {Vừa phát triển vừa đuổi hậu.} Qa5 4. d4 Nf6 5. Nf3 c6 {Mở đường lùi cho hậu.} 6. Bc4 Bf5 7. Bd2 e6 8. Qe2 Bb4'],
      ['3...Qd6', '1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd6 4. d4 Nf6 5. Nf3 a6 {Ngăn Nb5 đuổi hậu.} 6. g3 Bg4 7. Bg2 Nc6'],
      ['2...Nf6 hiện đại', '1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. Nf3 g6 5. c4 Nb6 6. Nc3 Bg7'],
    ] },
  { id: 'pirc', cat: 'opening', group: '1.e4 nước khác', name: 'Pirc và Hiện đại', side: 'b', level: 3,
    idea: 'Để Trắng chiếm trung tâm rồi dùng tượng g7 và các nước c5, e5 phá từ xa.',
    lines: [
      ['Tấn công Áo', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 {Dựng ba tốt trung tâm, hung hăng nhất.} Bg7 5. Nf3 O-O 6. Bd3 Nc6 7. O-O Bg4'],
      ['Biến cổ điển', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O c6 7. a4 Nbd7'],
    ] },
  { id: 'alekhine', cat: 'opening', group: '1.e4 nước khác', name: 'Phòng thủ Alekhine', side: 'b', level: 3,
    idea: 'Dụ tốt Trắng tiến lên quá xa rồi biến chúng thành mục tiêu.',
    lines: [
      ['Biến hiện đại', '1. e4 Nf6 {Mời Trắng đẩy tốt đuổi mã.} 2. e5 Nd5 3. d4 d6 {Bắt đầu gặm trung tâm.} 4. Nf3 Bg4 5. Be2 e6 6. O-O Be7 7. c4 Nb6 8. Nc3 O-O'],
      ['Bốn tốt', '1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. c4 Nb6 5. f4 {Trung tâm rất rộng nhưng cũng dễ vỡ.} dxe5 6. fxe5 Nc6 7. Be3 Bf5 8. Nc3 e6 9. Nf3 Be7'],
    ] },
  // ---------- Khai cuộc đóng ----------
  { id: 'qgd', cat: 'opening', group: '1.d4 d5', name: 'Gambit hậu từ chối (QGD)', side: 'b', level: 2,
    idea: 'Đen giữ d5 bằng e6. Thế rất vững; nhiệm vụ chính là giải phóng tượng c8 và đẩy được c5 hoặc e5.',
    lines: [
      ['Chính thống', '1. d4 d5 2. c4 {Mời Đen bỏ trung tâm.} e6 3. Nc3 Nf6 4. Bg5 {Ghim, gián tiếp ép d5.} Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 {Tartakower: đưa tượng xấu ra b7.} 8. cxd5 Nxd5 9. Bxe7 Qxe7 10. Nxd5 exd5'],
      ['Biến đổi tốt (Carlsbad)', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 c6 7. Bd3 Nbd7 8. Qc2 O-O 9. Nf3 Re8 10. O-O {Trắng sẽ tấn công thiểu số b4-b5 để tạo tốt yếu c6.}'],
      ['Tarrasch', '1. d4 d5 2. c4 e6 3. Nc3 c5 {Đen nhận tốt cô lập, đổi lấy quân tự do.} 4. cxd5 exd5 5. Nf3 Nc6 6. g3 Nf6 7. Bg2 Be7 8. O-O O-O'],
    ] },
  { id: 'qga', cat: 'opening', group: '1.d4 d5', name: 'Gambit hậu tiếp nhận (QGA)', side: 'b', level: 2,
    idea: 'Đen ăn c4 nhưng không cố giữ, mà dùng thời gian Trắng lấy lại tốt để phát triển và đẩy c5.',
    lines: [
      ['Biến cổ điển', '1. d4 d5 2. c4 dxc4 3. Nf3 {Ngăn e5.} Nf6 4. e3 e6 5. Bxc4 c5 {Phá trung tâm ngay.} 6. O-O a6 7. Bb3 {Lùi trước khi bị b5.} Nc6 8. Nc3'],
      ['Trung tâm 3.e4', '1. d4 d5 2. c4 dxc4 3. e4 e5 {Phản công ngay.} 4. Nf3 exd4 5. Bxc4 Nc6 6. O-O Be6 7. Bxe6 fxe6'],
    ] },
  { id: 'slav', cat: 'opening', group: '1.d4 d5', name: 'Phòng thủ Slav', side: 'b', level: 2,
    idea: 'Giữ d5 bằng c6 để tượng c8 không bị nhốt như QGD.',
    lines: [
      ['Biến chính', '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 {Dọa b5 giữ tốt.} 5. a4 {Ngăn b5.} Bf5 6. e3 e6 7. Bxc4 Bb4 8. O-O O-O'],
      ['Bán Slav (Meran)', '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Bd3 dxc4 7. Bxc4 b5 {Đuổi tượng để tranh thủ thời gian.} 8. Bd3 Bb7 9. O-O a6'],
      ['Biến đổi tốt', '1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4 Nc6 6. e3 Bf5 7. Nf3 e6 {Đối xứng, rất chắc.}'],
    ] },
  { id: 'london', cat: 'opening', group: '1.d4 d5', name: 'Hệ thống London', side: 'w', level: 1,
    idea: 'Dựng tượng f4, e3, c3 gần như trước mọi cách chơi của Đen. Ít phải nhớ, hợp người mới chơi 1.d4.',
    lines: [
      ['Dựng quân tiêu chuẩn', '1. d4 d5 2. Bf4 {Tượng ra trước rồi mới e3, để không bị nhốt.} Nf6 3. e3 e6 4. Nf3 c5 5. c3 {Tam giác tốt chắc chắn.} Nc6 6. Nbd2 Bd6 7. Bg3 O-O 8. Bd3 {Nhắm vào h7.} b6 9. Ne5 {Mã vào ô tiền đồn, kế hoạch tấn công cánh vua.}'],
      ['Đen đánh b2 sớm', '1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. c3 Qb6 5. Qb3 {Bảo vệ b2 và mời đổi hậu.} c4 6. Qc2 Nf6 {Đừng vội Bf5: Trắng ăn Qxf5 rồi Qxd5 và lời quân.} 7. Nd2 Bg4 8. Ngf3 e6'],
      ['Chống dàn Ấn Độ', '1. d4 Nf6 2. Bf4 g6 3. e3 Bg7 4. Nf3 O-O 5. Be2 d6 6. h3 {Ô lùi h2 cho tượng.} c5 7. c3 b6 8. O-O'],
    ] },
  { id: 'nimzo', cat: 'opening', group: '1.d4 Nf6', name: 'Nimzo-Ấn', side: 'b', level: 3,
    idea: 'Ghim mã c3 để kiểm soát e4 bằng quân thay vì bằng tốt. Sẵn sàng đổi tượng lấy mã để làm hỏng tốt Trắng.',
    lines: [
      ['Rubinstein 4.e3', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 {Ghim mã, ngăn e4.} 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O Nc6 8. a3 Bxc3 9. bxc3 {Trắng có cặp tượng, Đen có cấu trúc tốt hơn.} dxc4 10. Bxc4'],
      ['Cổ điển 4.Qc2', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 {Để ăn lại bằng hậu, tránh tốt chồng.} O-O 5. a3 Bxc3+ 6. Qxc3 b6 7. Bg5 Bb7'],
    ] },
  { id: 'qid', cat: 'opening', group: '1.d4 Nf6', name: 'Hậu-Ấn (Queen\'s Indian)', side: 'b', level: 3,
    idea: 'Tượng b7 cùng mã f6 khống chế ô e4.',
    lines: [
      ['Biến chính 4.g3', '1. d4 Nf6 2. c4 e6 3. Nf3 {Tránh Nimzo.} b6 4. g3 Ba6 {Ép vào c4.} 5. b3 Bb4+ 6. Bd2 Be7 {Tượng d2 đứng kém hơn, đó là mục đích của nước chiếu.} 7. Bg2 c6 8. Bc3 d5'],
    ] },
  { id: 'kid', cat: 'opening', group: '1.d4 Nf6', name: 'Cổ Ấn (King\'s Indian)', side: 'b', level: 3,
    idea: 'Nhường trung tâm, rồi đẩy e5 và tấn công cánh vua bằng f5-f4. Rất sắc.',
    lines: [
      ['Cổ điển Mar del Plata', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 {Đánh trung tâm.} 7. O-O Nc6 8. d5 Ne7 {Trung tâm đóng: Trắng chơi cánh hậu, Đen tấn công vua.} 9. Ne1 Nd7 10. f3 f5'],
      ['Sämisch', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 {Củng cố e4, chuẩn bị Be3 và Qd2.} O-O 6. Be3 e5 7. d5 Nh5 8. Qd2 f5'],
    ] },
  { id: 'grunfeld', cat: 'opening', group: '1.d4 Nf6', name: 'Phòng thủ Grünfeld', side: 'b', level: 3,
    idea: 'Cho Trắng một trung tâm lớn rồi dùng tượng g7 và c5 bắn phá.',
    lines: [
      ['Biến đổi quân', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 {Khác Cổ Ấn: tranh trung tâm ngay.} 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 {Đánh vào d4.} 8. Rb1 {Tránh đường chéo của tượng g7.} O-O 9. Be2'],
      ['Hệ thống Nga', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 {Ép vào d5.} dxc4 6. Qxc4 O-O 7. e4 a6 8. Be2 b5'],
    ] },
  { id: 'dutch', cat: 'opening', group: '1.d4 nước khác', name: 'Phòng thủ Hà Lan (Dutch)', side: 'b', level: 3,
    idea: 'Giành ô e4 và cánh vua bằng f5. Đổi lại, vua Đen hơi hở.',
    lines: [
      ['Leningrad', '1. d4 f5 2. g3 Nf6 3. Bg2 g6 4. Nf3 Bg7 5. O-O O-O 6. c4 d6 7. Nc3 Qe8 {Chuẩn bị e5.}'],
      ['Bức tường đá (Stonewall)', '1. d4 f5 2. g3 Nf6 3. Bg2 e6 4. Nf3 d5 5. O-O Bd6 6. c4 c6 {Bốn tốt tạo bức tường, ô e4 cho mã.} 7. b3 Qe7 {Ngăn Ba3 đổi tượng tốt.}'],
    ] },
  { id: 'benoni', cat: 'opening', group: '1.d4 nước khác', name: 'Benoni hiện đại', side: 'b', level: 3,
    idea: 'Cấu trúc bất cân xứng: Đen có đa số tốt cánh hậu và tượng g7 mạnh, Trắng có đa số ở trung tâm.',
    lines: [
      ['Biến cổ điển', '1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. Nf3 Bg7 8. Be2 O-O 9. O-O Re8 10. Nd2 {Mã tới c4 ép d6.} Nbd7'],
    ] },
  { id: 'catalan', cat: 'opening', group: '1.d4 nước khác', name: 'Khai cuộc Catalan', side: 'w', level: 3,
    idea: 'Kết hợp d4, c4 với tượng g2 tạo sức ép dài hạn lên cánh hậu Đen.',
    lines: [
      ['Biến đóng', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 {Tượng quét h1-a8.} Be7 5. Nf3 O-O 6. O-O c6 7. Qc2 b6 8. Nbd2 Bb7 9. e4'],
      ['Biến mở', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6 8. Qxc4 b5 9. Qc2 Bb7'],
    ] },
  { id: 'english', cat: 'opening', group: 'Khai cuộc cánh', name: 'Khai cuộc Anh (English)', side: 'w', level: 2,
    idea: 'Kiểm soát d5 từ cánh. Linh hoạt, thường giống Sicilian đảo màu.',
    lines: [
      ['Bốn mã', '1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 {Sicilian đảo màu.} 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. d3 O-O'],
      ['Đối xứng', '1. c4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. Nf3 Nf6 6. O-O O-O 7. d4 {Trắng mở trung tâm trước.} cxd4 8. Nxd4'],
    ] },
  { id: 'reti', cat: 'opening', group: 'Khai cuộc cánh', name: 'Réti và Tấn công Ấn Độ cánh vua', side: 'w', level: 2,
    idea: 'Phát triển trước, đánh trung tâm sau. KIA là một dàn quân dùng được với gần như mọi cách chơi.',
    lines: [
      ['Réti', '1. Nf3 d5 2. c4 {Đánh vào trung tâm từ cánh.} e6 3. g3 Nf6 4. Bg2 Be7 5. O-O O-O 6. b3 c5 7. Bb2 {Hai tượng cùng nhìn vào trung tâm.}'],
      ['Tấn công Ấn Độ (KIA)', '1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 {Kế hoạch: e5, Re1, Nf1 và tấn công cánh vua.} Nc6 8. Re1'],
    ] },

  // ---------- Gambit ----------
  { id: 'evans', cat: 'gambit', group: 'Cho Trắng', name: 'Gambit Evans', side: 'w', level: 2,
    idea: 'Thí tốt b4 để có thêm thời gian dựng trung tâm c3-d4 và tấn công f7.',
    lines: [
      ['Tiếp nhận 5...Ba5', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 {Thí tốt để đuổi tượng.} Bxb4 5. c3 {Lợi một nhịp, chuẩn bị d4.} Ba5 6. d4 exd4 7. O-O {Phát triển quan trọng hơn tốt.} Nge7 8. cxd4 d5 9. exd5 Nxd5'],
      ['Từ chối', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bb6 {Không ăn, giữ tượng.} 5. a4 a6 6. Nc3 Nf6 7. Nd5'],
    ] },
  { id: 'kings-gambit', cat: 'gambit', group: 'Cho Trắng', name: 'Gambit vua (King\'s Gambit)', side: 'w', level: 3,
    idea: 'Thí tốt f để mở cột f và chiếm trung tâm bằng d4. Cực sắc, vua Trắng cũng hở.',
    lines: [
      ['Tiếp nhận: Kieseritzky', '1. e4 e5 2. f4 exf4 3. Nf3 {Ngăn Qh4+.} g5 {Giữ tốt f4.} 4. h4 {Phá chuỗi tốt ngay.} g4 5. Ne5 Nf6 6. Bc4 d5 7. exd5 Bd6 8. d4 Nh5'],
      ['Phòng thủ hiện đại 3...d5', '1. e4 e5 2. f4 exf4 3. Nf3 d5 {Trả tốt để phát triển thoải mái.} 4. exd5 Nf6 5. Bc4 Nxd5 6. O-O Be7 7. Bxd5 Qxd5 8. Nc3'],
      ['Phản gambit Falkbeer', '1. e4 e5 2. f4 d5 {Không ăn mà phản công trung tâm.} 3. exd5 exf4 4. Nf3 Nf6 5. Bc4 Nxd5 6. Bxd5 Qxd5 7. Nc3'],
      ['Từ chối 2...Bc5', '1. e4 e5 2. f4 Bc5 {Ngăn Trắng nhập thành. Đừng fxe5 vì Qh4+!} 3. Nf3 d6 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+'],
    ] },
  { id: 'queens-gambit', cat: 'gambit', group: 'Cho Trắng', name: 'Gambit hậu (Queen\'s Gambit)', side: 'w', level: 1,
    idea: 'Mời Đen ăn c4 để đổi lấy trung tâm. Không phải thí thật vì Trắng luôn lấy lại được tốt.',
    lines: [
      ['Đen cố giữ tốt', '1. d4 d5 2. c4 dxc4 3. e3 {Mở đường cho tượng lấy lại c4.} b5 {Sai lầm quen thuộc: cố giữ tốt.} 4. a4 c6 5. axb5 cxb5 6. Qf3 {Tấn công xe a8, Đen mất quân.}'],
      ['Tiếp nhận đúng cách', '1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 c5 6. O-O a6 7. dxc5 Bxc5 8. Qxd8+ Kxd8'],
    ] },
  { id: 'smith-morra', cat: 'gambit', group: 'Cho Trắng', name: 'Gambit Smith-Morra', side: 'w', level: 2,
    idea: 'Chống Sicilian: thí một tốt để có cột c, d mở và phát triển nhanh.',
    lines: [
      ['Tiếp nhận', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 {Trắng hơn hẳn về phát triển.} Nc6 5. Nf3 d6 6. Bc4 {Nhắm f7 và chuẩn bị e5.} e6 7. O-O Nf6 8. Qe2 Be7 9. Rd1 {Xe đối mặt hậu.} e5 10. Be3 O-O'],
      ['Từ chối 3...Nf6', '1. e4 c5 2. d4 cxd4 3. c3 Nf6 4. e5 Nd5 5. Nf3 Nc6 6. cxd4 d6 7. Bc4'],
    ] },
  { id: 'danish', cat: 'gambit', group: 'Cho Trắng', name: 'Gambit Đan Mạch', side: 'w', level: 2,
    idea: 'Thí tới hai tốt để có cặp tượng quét thẳng vào cánh vua Đen.',
    lines: [
      ['Tiếp nhận cả hai tốt', '1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 {Hai tượng cực mạnh, đổi hai tốt.} d5 {Cách tốt nhất: trả lại tốt để phát triển.} 6. Bxd5 Nf6 7. Bxf7+ {Đổi hậu lấy lại quân.} Kxf7 8. Qxd8 Bb4+ 9. Qd2 Bxd2+ 10. Nxd2'],
      ['Từ chối 3...d5', '1. e4 e5 2. d4 exd4 3. c3 d5 4. exd5 Qxd5 5. cxd4 Nc6 6. Nf3 Bg4 7. Be2 Nf6 8. Nc3 Bb4'],
    ] },
  { id: 'scotch-gambit', cat: 'gambit', group: 'Cho Trắng', name: 'Gambit Scotland', side: 'w', level: 1,
    idea: 'Chưa ăn lại d4 mà phát triển tượng, nhắm f7. Dễ học và hiệu quả.',
    lines: [
      ['4...Nf6 5.e5', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 {Phát triển trước, lấy lại tốt sau.} Nf6 5. e5 d5 {Phản đòn chuẩn!} 6. Bb5 Ne4 7. Nxd4 Bd7 8. Bxc6 bxc6 9. O-O Bc5'],
      ['4...Bc5 5.c3', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bc5 5. c3 Nf6 6. cxd4 Bb4+ 7. Nc3 Nxe4 8. O-O Bxc3 9. d5 {Tấn công Möller: đẩy tốt đuổi mã.} Bf6 10. Re1'],
    ] },
  { id: 'vienna-gambit', cat: 'gambit', group: 'Cho Trắng', name: 'Gambit Vienna', side: 'w', level: 1,
    idea: 'Đẩy f4 sau khi đã có mã c3. Nếu Đen ăn f4, e5 đuổi mã về nhà.',
    lines: [
      ['Đen ăn f4', '1. e4 e5 2. Nc3 Nf6 3. f4 exf4 {Sai lầm hay gặp.} 4. e5 {Mã phải lùi.} Ng8 5. Nf3 d6 6. d4 dxe5 7. Qe2 {Trắng dẫn trước xa về phát triển.}'],
    ] },
  { id: 'blackmar', cat: 'gambit', group: 'Cho Trắng', name: 'Gambit Blackmar-Diemer', side: 'w', level: 2,
    idea: 'Thí tốt e4 trong cờ d4 để tấn công nhanh vào cánh vua. Vui và nguy hiểm ở cờ nhanh, nhưng về lý thuyết Đen ổn.',
    lines: [
      ['Euwe', '1. d4 d5 2. e4 dxe4 3. Nc3 Nf6 4. f3 exf3 5. Nxf3 {Cột f mở, quân ra nhanh.} e6 6. Bg5 Be7 7. Bd3 Nc6 {Đánh vào d4 trước khi nhập thành. Nhập thành sớm sẽ gặp Qe1-h4.} 8. O-O Nxd4 9. Kh1 {Trắng còn sức ép, nhưng về lý thuyết Đen ổn.}'],
    ] },
  { id: 'benko', cat: 'gambit', group: 'Cho Đen', name: 'Gambit Benko (Volga)', side: 'b', level: 3,
    idea: 'Đen thí tốt b5 để có sức ép lâu dài trên cột a và b. Một gambit vị trí, kéo dài tới tận tàn cuộc.',
    lines: [
      ['Tiếp nhận', '1. d4 Nf6 2. c4 c5 3. d5 b5 {Thí tốt mở cột a, b.} 4. cxb5 a6 5. bxa6 g6 6. Nc3 Bxa6 7. e4 {Đổi tượng làm vua mất nhập thành.} Bxf1 8. Kxf1 d6 9. Nf3 Bg7 10. g3 O-O 11. Kg2 Nbd7'],
    ] },
  { id: 'budapest', cat: 'gambit', group: 'Cho Đen', name: 'Gambit Budapest', side: 'b', level: 2,
    idea: 'Thí tốt e5 để kéo quân ra nhanh. Có nhiều bẫy, và Đen thường lấy lại được tốt.',
    lines: [
      ['4.Bf4', '1. d4 Nf6 2. c4 e5 3. dxe5 Ng4 {Dọa lấy lại e5.} 4. Bf4 Nc6 5. Nf3 Bb4+ 6. Nbd2 Qe7 {Dồn sức vào e5.} 7. e3 Ngxe5 8. Nxe5 Nxe5 9. Be2 O-O'],
    ] },
  { id: 'albin', cat: 'gambit', group: 'Cho Đen', name: 'Phản gambit Albin', side: 'b', level: 2,
    idea: 'Đáp gambit hậu bằng e5. Tốt d4 của Đen là cái gai khó chịu.',
    lines: [
      ['Biến chính', '1. d4 d5 2. c4 e5 3. dxe5 d4 {Tốt cắm sâu vào thế Trắng. Chú ý: 4.e3? dính bẫy Lasker.} 4. Nf3 Nc6 5. g3 Be6 6. Nbd2 Qd7 7. Bg2 O-O-O'],
    ] },
  { id: 'latvian', cat: 'gambit', group: 'Cho Đen', name: 'Gambit Latvia', side: 'b', level: 3,
    idea: 'King\'s Gambit đảo màu. Rất mạo hiểm: học để biết cách trừng phạt khi cầm Trắng cũng tốt.',
    lines: [
      ['3.Nxe5', '1. e4 e5 2. Nf3 f5 3. Nxe5 {Cách trừng phạt tốt nhất.} Qf6 4. d4 d6 5. Nc4 fxe4 6. Nc3 Qg6 7. f3 {Trắng ưu thế rõ. Đen chỉ có cơ hội phức tạp.}'],
    ] },
  { id: 'schliemann', cat: 'gambit', group: 'Cho Đen', name: 'Gambit Schliemann (Jaenisch)', side: 'b', level: 3,
    idea: 'Chống Ruy Lopez bằng f5: Đen giành thế chủ động ngay từ nước 3.',
    lines: [
      ['4.Nc3', '1. e4 e5 2. Nf3 Nc6 3. Bb5 f5 {Đánh vào e4.} 4. Nc3 fxe4 5. Nxe4 Nf6 6. Nxf6+ Qxf6 7. Qe2 Be7 8. Bxc6 dxc6 9. Nxe5 Bf5'],
    ] },

  // ---------- Bẫy ----------
  { id: 'trap-legal', cat: 'trap', group: 'Trắng gài', name: 'Bẫy Légal', side: 'w', level: 1,
    idea: 'Bỏ hậu để chiếu hết bằng ba quân nhẹ. Bài học: quân bị ghim vào hậu vẫn có thể di chuyển.',
    lines: [['Chiếu hết bằng quân nhẹ', '1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 {Đen lơ là phát triển.} 5. Nxe5 {Thoát ghim, bỏ hậu!} Bxd1 {Ăn hậu là thua.} 6. Bxf7+ Ke7 7. Nd5# {Ba quân nhẹ phối hợp chiếu hết.}']] },
  { id: 'trap-scholar', cat: 'trap', group: 'Trắng gài', name: 'Chiếu hết 4 nước và cách chống', side: 'w', level: 1,
    idea: 'Hậu và tượng cùng nhắm f7. Biết để không dính, và biết cách phạt đối thủ đưa hậu ra sớm.',
    lines: [
      ['Đen dính bẫy', '1. e4 e5 2. Bc4 Nc6 3. Qh5 {Dọa Qxf7#.} Nf6 {Sai: đuổi hậu mà quên f7.} 4. Qxf7#'],
      ['Cách chống đúng', '1. e4 e5 2. Bc4 Nc6 3. Qh5 g6 {Đuổi hậu và chặn đường tới f7.} 4. Qf3 Nf6 {Lại chặn f7, và phát triển thêm.} 5. Ne2 Bg7 {Đen phát triển tốt hơn hẳn.}', 'b'],
    ] },
  { id: 'trap-fried-liver', cat: 'trap', group: 'Trắng gài', name: 'Tấn công gan rán (Fried Liver)', side: 'w', level: 1,
    idea: 'Thí mã ở f7 để lôi vua Đen ra giữa bàn.',
    lines: [['Thí mã f7', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 {Tự nhiên nhưng nguy hiểm. Nên đi Na5.} 6. Nxf7 {Thí mã!} Kxf7 7. Qf3+ {Vừa chiếu vừa tấn công mã d5.} Ke6 {Phải bước ra để giữ mã.} 8. Nc3 {Thêm quân vào tấn công d5.} Nb4 9. O-O c6 10. d4']] },
  { id: 'trap-noah', cat: 'trap', group: 'Đen gài', name: 'Bẫy con thuyền Noah', side: 'b', level: 1,
    idea: 'Trong Ruy Lopez, chuỗi tốt cánh hậu nhốt tượng b3 của Trắng.',
    lines: [['Nhốt tượng b3', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 d6 5. d4 b5 6. Bb3 Nxd4 7. Nxd4 exd4 8. Qxd4 {Sai lầm: ăn tốt bằng hậu.} c5 {Đuổi hậu được một nhịp.} 9. Qd5 Be6 10. Qc6+ Bd7 11. Qd5 c4 {Tượng b3 hết đường.}']] },
  { id: 'trap-lasker', cat: 'trap', group: 'Đen gài', name: 'Bẫy Lasker (Albin)', side: 'b', level: 2,
    idea: 'Phong cấp thành MÃ thay vì hậu. Một trong những bẫy đẹp nhất.',
    lines: [['Phong cấp thành mã', '1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 {Sai lầm.} Bb4+ 5. Bd2 dxe3 6. Bxb4 {Dính bẫy.} exf2+ 7. Ke2 fxg1=N+ {Phong mã và chiếu! Phong hậu thì Trắng ăn hậu d8 trước.} 8. Rxg1 Bg4+ {Xiên vua và hậu.}']] },
  { id: 'trap-elephant', cat: 'trap', group: 'Đen gài', name: 'Bẫy con voi (Elephant)', side: 'b', level: 1,
    idea: 'Trong QGD, mã bị ghim vẫn ăn được khi có nước chiếu đáp trả.',
    lines: [['Trắng tham tốt d5', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. cxd5 exd5 6. Nxd5 {Tưởng mã f6 bị ghim.} Nxd5 {Bỏ hậu!} 7. Bxd8 Bb4+ {Trắng buộc phải trả lại hậu.} 8. Qd2 Bxd2+ 9. Kxd2 Kxd8 {Đen lời một quân.}']] },
  { id: 'trap-shilling', cat: 'trap', group: 'Đen gài', name: 'Bẫy Blackburne Shilling', side: 'b', level: 1,
    idea: 'Mời Trắng ăn e5 rồi phản công g2. Đừng lạm dụng: nếu Trắng không tham, Đen kém hơn.',
    lines: [['Trắng ăn e5', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 {Mời ăn e5.} 4. Nxe5 {Dính bẫy.} Qg5 {Tấn công cả mã lẫn g2.} 5. Nxf7 Qxg2 6. Rf1 Qxe4+ 7. Be2 Nf3# {Chiếu hết ngạt.}']] },
  { id: 'trap-rubinstein', cat: 'trap', group: 'Trắng gài', name: 'Bẫy Rubinstein', side: 'w', level: 2,
    idea: 'Trong QGD, hậu Đen bị nhốt ngay giữa thế của mình.',
    lines: [['Bắt hậu bằng Bc7', '1. d4 d5 2. Nf3 Nf6 3. c4 e6 4. Bg5 Nbd7 5. e3 Be7 6. Nc3 O-O 7. Rc1 Re8 8. Qc2 a6 9. cxd5 exd5 10. Bd3 c6 11. O-O Ne4 12. Bf4 f5 {Sai lầm.} 13. Nxd5 {Thí mã.} cxd5 14. Bc7 {Hậu d8 hết ô.}']] },
  { id: 'trap-siberian', cat: 'trap', group: 'Đen gài', name: 'Bẫy Siberia (Smith-Morra)', side: 'b', level: 2,
    idea: 'Vũ khí chống Smith-Morra: hậu và mã phối hợp vào h2.',
    lines: [['Chiếu hết h2', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Qc7 7. O-O Nf6 8. Qe2 Ng4 {Nhìn vào h2.} 9. h3 {Sai lầm: tưởng đuổi được mã.} Nd4 {Loại quân bảo vệ h2. Trắng mất hậu hoặc bị chiếu hết.}']] },
];

// ---------- Ván mẫu ----------
export const GAMES = [
  { id: 'game-opera', cat: 'game', name: 'Ván cờ nhà hát (Morphy, Paris 1858)', side: 'w', level: 1,
    idea: 'Bài học hay nhất về phát triển quân nhanh, mở đường và tấn công khi vua đối phương còn ở giữa.',
    lines: [['Morphy – Công tước Brunswick và Bá tước Isouard', '1. e4 e5 2. Nf3 d6 3. d4 Bg4 {Ghim sớm nhưng phải đổi tượng.} 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 {Dọa Qxf7#.} Nf6 7. Qb3 {Tấn công kép: f7 và b7.} Qe7 8. Nc3 {Morphy không ăn b7 mà phát triển tiếp: thời gian quý hơn tốt.} c6 9. Bg5 {Ghim mã f6.} b5 10. Nxb5 {Thí mã để mở đường tới vua.} cxb5 11. Bxb5+ Nbd7 12. O-O-O {Mọi quân Trắng đều tham chiến, xe vào thẳng cột d.} Rd8 13. Rxd7 {Thí xe để giữ thế ghim.} Rxd7 14. Rd1 {Quân cuối cùng nhập cuộc.} Qe6 15. Bxd7+ Nxd7 16. Qb8+ {Thí hậu!} Nxb8 17. Rd8# {Chỉ còn xe và tượng, vừa đủ để chiếu hết.}']] },
  { id: 'game-immortal', cat: 'game', name: 'Ván cờ bất tử (Anderssen, London 1851)', side: 'w', level: 2,
    idea: 'Trắng bỏ hai xe, một tượng và hậu để chiếu hết bằng ba quân nhẹ: số quân không quan trọng bằng số quân đang tham chiến.',
    lines: [['Anderssen – Kieseritzky', '1. e4 e5 2. f4 exf4 3. Bc4 Qh4+ 4. Kf1 b5 5. Bxb5 Nf6 6. Nf3 Qh6 7. d3 Nh5 8. Nh4 Qg5 9. Nf5 c6 10. g4 Nf6 11. Rg1 {Bỏ tượng để lấy thời gian đuổi hậu.} cxb5 12. h4 Qg6 13. h5 Qg5 14. Qf3 {Dọa Bxf4 bắt hậu.} Ng8 15. Bxf4 Qf6 16. Nc3 {Trắng phát triển, Đen toàn đi hậu.} Bc5 17. Nd5 Qxb2 18. Bd6 {Bỏ cả hai xe!} Bxg1 19. e5 {Cắt hậu khỏi việc bảo vệ g7.} Qxa1+ 20. Ke2 Na6 21. Nxg7+ Kd8 22. Qf6+ {Bỏ nốt hậu.} Nxf6 23. Be7#']] },
  { id: 'game-reti', cat: 'game', name: 'Réti – Tartakower (Viên 1910)', side: 'w', level: 1,
    idea: 'Chiếu đôi là vũ khí mạnh nhất: vua bắt buộc phải chạy.',
    lines: [['Chiếu đôi sau khi thí hậu', '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Qd3 e5 6. dxe5 Qa5+ 7. Bd2 Qxe5 8. O-O-O {Mời ăn e4.} Nxe4 {Dính đòn.} 9. Qd8+ {Thí hậu kéo vua ra d8.} Kxd8 10. Bg5+ {Chiếu đôi bằng xe và tượng.} Kc7 11. Bd8#']] },
];

// ---------- Nhận tên khai cuộc ----------
const keyOf = (fen) => fen.split(' ').slice(0, 3).join(' ');
let book = null;

// Tên chung cho các thế đầu ván mà nhiều khai cuộc cùng đi qua.
const COMMON = [
  ['1. e4', 'Khai cuộc tốt vua'], ['1. d4', 'Khai cuộc tốt hậu'], ['1. e4 e5', 'Khai cuộc mở'], ['1. d4 d5', 'Khai cuộc đóng'],
  ['1. d4 Nf6', 'Hệ thống Ấn Độ'], ['1. e4 e5 2. Nf3', 'Khai cuộc mã vua'], ['1. e4 e5 2. Nf3 Nc6', 'Khai cuộc mã vua'],
  ['1. e4 e5 2. f4', 'Gambit vua'], ['1. d4 d5 2. c4', 'Gambit hậu'], ['1. d4 Nf6 2. c4', 'Hệ thống Ấn Độ'], ['1. d4 Nf6 2. c4 e6', 'Hệ thống Ấn Độ'],
  ['1. d4 Nf6 2. c4 g6', 'Hệ thống Ấn Độ'], ['1. e4 e5 2. Nf3 Nc6 3. Bc4', 'Khai cuộc Ý'], ['1. e4 e5 2. Bc4', 'Khai cuộc tượng'],
  ['1. e4 e5 2. Nc3', 'Khai cuộc Vienna'], ['1. e4 e5 2. d4 exd4', 'Khai cuộc trung tâm'],
];

const sanMoves = (text) => text.replace(/\{[^}]*\}/g, ' ').split(/\s+/).map((t) => t.replace(/^\d+\.+/, '')).filter(Boolean);

function walk(text, visit) {
  const pos = new Position();
  sanMoves(text).forEach((san, i) => {
    const m = parseSan(pos, san);
    if (!m) throw new Error(`Nước sai trong kho khai cuộc: ${san} (${text.slice(0, 50)})`);
    pos.makeMove(m);
    visit(keyOf(pos.fen()), i);
  });
}

function buildBook() {
  book = new Map();
  for (const [moves, name] of COMMON) {
    let last;
    walk(moves, (key) => { last = key; });
    book.set(last, { name, id: null });
  }
  // Thế mà nhiều biến cùng khai cuộc đi qua thì chỉ lấy tên khai cuộc.
  for (const o of OPENINGS.filter((x) => x.cat !== 'trap')) {
    for (const [line, text] of o.lines) {
      walk(text, (key, i) => {
        if (i < 1) { if (!book.has(key)) book.set(key, { name: 'Khai cuộc cánh', id: null }); return; }
        const seen = book.get(key);
        if (!seen) book.set(key, { name: `${o.name}: ${line}`, id: o.id });
        else if (seen.id === o.id && seen.name !== `${o.name}: ${line}`) seen.name = o.name;
        else if (seen.id && seen.id !== o.id) seen.shared = true;
      });
    }
  }
}

// Khai cuộc của ván: thế khớp muộn nhất. Trả về { name, id, ply } hoặc null.
export function openingOf(fens) {
  if (!book) buildBook();
  for (let i = Math.min(fens.length, 30) - 1; i > 0; i--) {
    const hit = book.get(keyOf(fens[i]));
    if (hit) return { ...hit, ply: i };
  }
  return null;
}

export const inBook = (fen) => {
  if (!book) buildBook();
  return book.has(keyOf(fen));
};
