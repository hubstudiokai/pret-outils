/** The requests to borrow a tool, one JSON line each, for the volunteer at the desk. */

import { appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

export class RequestStore {
  constructor(folder) {
    this.folder = folder;
  }

  /** Keep one request, with the time it came. */
  async add(request) {
    await mkdir(this.folder, { recursive: true });
    const line = JSON.stringify({ ...request, at: new Date().toISOString() });
    await appendFile(join(this.folder, 'requests.jsonl'), `${line}\n`, 'utf8');
  }

  /** Keep one damage report, with the time it came. */
  async report(damage) {
    await mkdir(this.folder, { recursive: true });
    const line = JSON.stringify({ ...damage, at: new Date().toISOString() });
    await appendFile(join(this.folder, 'damages.jsonl'), `${line}\n`, 'utf8');
  }
}
