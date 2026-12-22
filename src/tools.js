/** The list of tools, read from a JSON file. */

import { readFile } from 'node:fs/promises';

/**
 * Return the tools of `path`. Each has an `id`, a `name`, a `category`, a `description`, a
 * `deposit` in cents, and `dueBack`: the day a borrowed tool comes back, `null` when it is here.
 */
export async function loadTools(path) {
  const tools = JSON.parse(await readFile(path, 'utf8'));
  for (const tool of tools) {
    if (!/^[a-z0-9-]+$/.test(tool.id)) throw new Error(`Bad tool id: ${tool.id}`);
    if (!Number.isInteger(tool.deposit)) throw new Error(`Bad deposit: ${tool.id}`);
    if (tool.dueBack !== null && !/^\d{4}-\d{2}-\d{2}$/.test(tool.dueBack)) {
      throw new Error(`Bad date: ${tool.id}`);
    }
  }
  return tools;
}
