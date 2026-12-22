/**
 * Starts the site. `PORT` names its port, 3000 by default. `TOOLS_FILE` names the list of tools,
 * `DATA_DIR` the folder that keeps what visitors send.
 */

import { createApp } from './src/app.js';
import { loadTools } from './src/tools.js';
import { RequestStore } from './src/requests.js';

const port = Number(process.env.PORT ?? 3000);
const tools = await loadTools(process.env.TOOLS_FILE ?? 'data/tools.json');
const requests = new RequestStore(process.env.DATA_DIR ?? 'var');

// Every network interface: a preview reaches the site from outside its container.
createApp({ tools, requests }).listen(port, '0.0.0.0', (error) => {
  if (error) throw error;
  console.log(`Listening on http://localhost:${port}`);
});
