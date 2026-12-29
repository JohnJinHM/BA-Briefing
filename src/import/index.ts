// 导入回放：在 Web Worker 里解压并整理，返回回放查看器用的场景文件。
// 生产构建把脚本和数据表内嵌到主包，首次导入时无需再联网下载 Worker。

import { MessageError } from "../i18n";
import type { SceneFile } from "../replay";
import ReplayWorker from "./worker?worker&inline";

const STARTUP_ERROR = "回放解析器启动失败。请刷新页面重试，或换用最新版 Chrome、Edge 或 Firefox。";

export function importReplay(file: Blob): Promise<{ scene: SceneFile; ms: number }> {
  return file.arrayBuffer().then(buffer => new Promise((resolve, reject) => {
    let worker: Worker;
    try {
      worker = new ReplayWorker();
    } catch {
      throw new MessageError(STARTUP_ERROR);
    }
    worker.onmessage = (event: MessageEvent<{ scene?: SceneFile; ms?: number; error?: string; issue?: Pick<MessageError, "source" | "args"> }>) => {
      worker.terminate();
      if (event.data.scene) resolve({ scene: event.data.scene, ms: event.data.ms ?? 0 });
      else if (event.data.issue) reject(new MessageError(event.data.issue.source, event.data.issue.args));
      else reject(event.data.error ? new Error(event.data.error) : new MessageError("无法读取回放"));
    };
    worker.onerror = event => {
      worker.terminate();
      reject(event.message ? new Error(event.message) : new MessageError(STARTUP_ERROR));
    };
    worker.postMessage(buffer, [buffer]);
  }));
}
