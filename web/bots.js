// Đối thủ máy: tính cách, sức cờ và lời nói.
// weak: engine của dự án nhìn nông và cộng sai số. limit: Elo giới hạn của Stockfish.
// ms: thời gian nghĩ; fallback: thời gian cho engine của dự án khi không có Stockfish.
// elo của các bot dùng weak là ước lượng từ các trận đấu thử giữa các cấp.
export const LEVELS = [
  { id: 'l1', name: 'Bé Na', face: '🐣', elo: 400, about: 'Em mới học luật thôi, anh chị nhẹ tay nha!', weak: { depth: 1, noise: 260 } },
  { id: 'l1b', name: 'Bác Tư', face: '🐌', elo: 550, about: 'Chậm mà chắc… mà hay quên quân lắm.', weak: { depth: 1, noise: 180 } },
  { id: 'l2', name: 'Cậu Tí', face: '🐢', elo: 750, about: 'Thấy quân treo là tớ ăn liền!', weak: { depth: 1, noise: 110 } },
  { id: 'l2a', name: 'Cô Út', face: '🐹', elo: 900, about: 'Chơi vui là chính, thắng là mười.', weak: { depth: 2, noise: 180 } },
  { id: 'l2b', name: 'Chị Mai', face: '🐰', elo: 1050, about: 'Cẩn thận nhé, chị bắt đầu biết tính rồi đấy.', weak: { depth: 2, noise: 130 } },
  { id: 'l2c', name: 'Chú Bình', face: '🐶', elo: 1200, about: 'Chú chơi cờ quán nước mười năm rồi.', weak: { depth: 2, noise: 90 } },
  { id: 'l3', name: 'Anh Khoa', face: '🦊', elo: 1350, about: 'Anh thích gài đòn hai nước. Coi chừng!', weak: { depth: 2, noise: 60 } },
  { id: 'l4', name: 'Thầy Lâm', face: '🐼', elo: 1500, limit: 1500, about: 'Bình tĩnh, mỗi nước đi đều có lý do.', ms: 400, fallback: 40 },
  { id: 'l4b', name: 'Chị Hà', face: '🦌', elo: 1650, limit: 1650, about: 'Khai cuộc chị thuộc kỹ lắm đó.', ms: 450, fallback: 80 },
  { id: 'l5', name: 'Cô Vân', face: '🦉', elo: 1800, limit: 1800, about: 'Cô là kỳ thủ câu lạc bộ, giỏi chiến thuật.', ms: 500, fallback: 120 },
  { id: 'l5b', name: 'Ông Đồ', face: '🦅', elo: 2000, limit: 2000, about: 'Tàn cuộc mới là lúc ván cờ bắt đầu.', ms: 600, fallback: 250 },
  { id: 'l6', name: 'Hổ Vằn', face: '🐯', elo: 2200, limit: 2200, about: 'Ta tấn công không ngừng. Sẵn sàng chưa?', ms: 700, fallback: 400 },
  { id: 'l6b', name: 'Báo Đen', face: '🐆', elo: 2450, limit: 2450, about: 'Một sai lầm nhỏ là đủ cho ta.', ms: 850, fallback: 800 },
  { id: 'l7', name: 'Rồng Xanh', face: '🐉', elo: 2700, limit: 2700, about: 'Trình độ đại kiện tướng. Mời ngươi đi trước.', ms: 1000, fallback: 1200 },
  { id: 'l8', name: 'Stockfish', face: '🤖', elo: 3200, about: 'Chế độ tối đa. Chúc may mắn!', ms: 1500, fallback: 3000 },
];
export const GROUPS = [['Mới chơi', 0, 5], ['Trung bình', 5, 10], ['Cao thủ', 10, 15]];
export const botOf = (id) => LEVELS.find((l) => l.id === id);
export const eloText = (bot) => (bot.weak ? `~${bot.elo}` : bot.id === 'l8' ? 'Tối đa' : String(bot.elo));

const LINES = {
  took: ['Cảm ơn nhé!', 'Quân này ngon đấy.', 'Quên bảo vệ quân rồi!', 'Hì hì, của tôi!', 'Thêm một quân nữa.'],
  lost: ['Ối, quân của tôi!', 'Hay lắm!', 'Nước đẹp đấy.', 'Tôi không thấy nước đó…', 'Để tôi gỡ lại.'],
  check: ['Chiếu!', 'Vua chạy đi nào!', 'Cẩn thận vua nhé.'],
  checked: ['Ái chà, bị chiếu.', 'Bình tĩnh, tôi tránh được.', 'Dữ dội quá!'],
  win: ['Ván hay lắm, làm ván nữa nhé?', 'Tôi thắng rồi! Xem lại ván để biết sai ở đâu nha.', 'Bạn chơi tốt đấy, suýt nữa thôi.'],
  loss: ['Bạn giỏi quá, chúc mừng!', 'Thua tâm phục khẩu phục.', 'Tôi sẽ gỡ ở ván sau!'],
  draw: ['Hòa rồi, ván cờ công bằng.', 'Kẻ tám lạng người nửa cân.'],
  drawNo: ['Chưa đâu, tôi muốn chơi tiếp.', 'Ván còn hay mà, đánh tiếp đi!'],
  drawYes: ['Đồng ý, hòa nhé.'],
};
export const say = (event) => LINES[event][Math.floor(Math.random() * LINES[event].length)];
