// Mở Edge hoặc Chrome chạy ngầm để dò tia bằng WebGL2. Đặt BROWSER_PATH nếu cài ở chỗ khác.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PLACES = [
  process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium',
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Trả về { run(mã JavaScript), close() }.
export async function openBrowser(port = 9591) {
  const path = PLACES.find((p) => p && existsSync(p));
  if (!path) throw new Error('Không tìm thấy Edge hay Chrome. Hãy đặt BROWSER_PATH.');
  const home = mkdtempSync(join(tmpdir(), 'myownengine-art-'));
  const child = spawn(path, ['--headless=new', '--force_high_performance_gpu', '--ignore-gpu-blocklist', '--disable-gpu-watchdog', `--remote-debugging-port=${port}`, `--user-data-dir=${home}`, 'about:blank'], { stdio: 'ignore' });
  let page;
  for (let i = 0; i < 75 && !page; i++) {
    await sleep(200);
    page = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((tabs) => tabs.find((t) => t.type === 'page'), () => null);
  }
  if (!page) throw new Error('Trình duyệt không mở được.');
  const socket = new WebSocket(page.webSocketDebuggerUrl), waiting = new Map();
  await new Promise((r) => { socket.onopen = r; });
  socket.onmessage = (e) => { const { id, result } = JSON.parse(e.data); waiting.get(id)?.(result); waiting.delete(id); };
  let count = 0;
  return {
    async run(expression) {
      const result = await new Promise((r) => { waiting.set(++count, r); socket.send(JSON.stringify({ id: count, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      return result.result.value;
    },
    async close() {
      socket.close();
      const gone = new Promise((r) => child.once('exit', r));
      child.kill();
      await gone;
      await sleep(500);
      rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
    },
  };
}
