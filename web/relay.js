// Đường dây giữa hai trình duyệt mà không cần máy chủ riêng: gửi tin qua các máy trung chuyển MQTT công cộng.
// Tin được mã hóa bằng khóa nằm trong link mời, nên máy trung chuyển chỉ thấy dữ liệu vô nghĩa.
// Mỗi tin là toàn bộ trạng thái của người gửi, nên mất tin hay nhận trùng đều không sao.
const RELAYS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const PING_MS = 25000;

// ---------- Gói tin MQTT 3.1.1, chỉ phần cần dùng ----------
const utf8 = new TextEncoder();
const text = (s) => { const b = utf8.encode(s); return [b.length >> 8, b.length & 255, ...b]; };

export function packet(type, body) {
  const size = [];
  let n = body.length;
  do { size.push((n % 128) | (n > 127 ? 128 : 0)); n = Math.floor(n / 128); } while (n);
  return Uint8Array.from([type, ...size, ...body]);
}
const connectPacket = (id) => packet(0x10, [...text('MQTT'), 4, 2, 0, 60, ...text(id)]);
const subscribePacket = (topic) => packet(0x82, [0, 1, ...text(topic), 0]);
// Luôn nhờ máy trung chuyển giữ lại tin cuối, để người vào sau nhận được ngay.
export const publishPacket = (topic, bytes) => packet(0x31, [...text(topic), ...bytes]);

// Tách các gói trọn vẹn khỏi bộ đệm: { packets: [{ type, body }], rest }.
export function splitPackets(buffer) {
  const packets = [];
  let at = 0;
  for (;;) {
    let size = 0, shift = 0, p = at + 1, more = true;
    while (more && p < buffer.length && shift < 28) { size += (buffer[p] & 127) * 2 ** shift; shift += 7; more = buffer[p++] > 127; }
    if (more || p + size > buffer.length) break;
    packets.push({ type: buffer[at] >> 4, body: buffer.subarray(p, p + size) });
    at = p + size;
  }
  return { packets, rest: buffer.slice(at) };
}
export function readPublish(body) {
  const size = body[0] * 256 + body[1];
  return { topic: new TextDecoder().decode(body.subarray(2, 2 + size)), bytes: body.slice(2 + size) };
}

// ---------- Mã hóa ----------
const base64 = (bytes) => btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
export const newSecret = () => base64(crypto.getRandomValues(new Uint8Array(15)));
const digest = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', utf8.encode(s)));

async function createBox(secret) {
  const key = await crypto.subtle.importKey('raw', await digest(`key:${secret}`), 'AES-GCM', false, ['encrypt', 'decrypt']);
  return {
    topic: `myownengine/1/${base64((await digest(`room:${secret}`)).slice(0, 12))}`,
    async seal(value) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, utf8.encode(JSON.stringify(value)));
      return Uint8Array.from([...iv, ...new Uint8Array(data)]);
    },
    async open(bytes) {
      const data = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12) }, key, bytes.subarray(12));
      return JSON.parse(new TextDecoder().decode(data));
    },
  };
}

// ---------- Kết nối ----------

// me, them: tên kênh của mình và của bên kia ("host" | "guest").
// onMessage(value): tin từ bên kia. onStatus(n): số máy trung chuyển đang nối được.
export async function openRelay({ secret, me, them, onMessage, onStatus, relays = RELAYS }) {
  const box = await createBox(secret), mine = `${box.topic}/${me}`, theirs = `${box.topic}/${them}`;
  const links = new Set();
  let closed = false, last = null;
  const status = () => onStatus([...links].filter((l) => l.ready).length);

  function connect(url, tries = 0) {
    if (closed) return;
    const socket = new WebSocket(url, 'mqtt'), link = { ready: false, send: (bytes) => { if (socket.readyState === 1) socket.send(bytes); }, close: () => socket.close() };
    let buffer = new Uint8Array(0), ping = null;
    links.add(link);
    socket.binaryType = 'arraybuffer';
    socket.onopen = () => link.send(connectPacket(`moe-${base64(crypto.getRandomValues(new Uint8Array(9)))}`));
    socket.onmessage = ({ data }) => {
      const split = splitPackets(Uint8Array.from([...buffer, ...new Uint8Array(data)]));
      buffer = split.rest;
      for (const { type, body } of split.packets) {
        if (type === 2 && body[1] === 0) {
          link.ready = true;
          tries = 0;
          link.send(subscribePacket(theirs));
          if (last) link.send(publishPacket(mine, last));
          ping = setInterval(() => link.send(packet(0xc0, [])), PING_MS);
          status();
        } else if (type === 3) {
          const message = readPublish(body);
          // Tin rỗng là lệnh xóa; tin không giải mã được là của người lạ.
          if (message.topic === theirs && message.bytes.length > 12) box.open(message.bytes).then(onMessage).catch(() => {});
        }
      }
    };
    socket.onclose = () => {
      clearInterval(ping);
      links.delete(link);
      status();
      if (!closed) setTimeout(() => connect(url, tries + 1), Math.min(30000, 1000 * 2 ** tries));
    };
  }
  relays.forEach((url) => connect(url));

  return {
    async send(value) {
      const bytes = await box.seal(value);
      last = bytes;
      for (const link of links) if (link.ready) link.send(publishPacket(mine, bytes));
    },
    // forget: xóa tin cuối đang được giữ ở máy trung chuyển.
    close({ forget = false } = {}) {
      closed = true;
      for (const link of links) {
        if (forget && link.ready) link.send(publishPacket(mine, []));
        link.close();
      }
    },
  };
}
