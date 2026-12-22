/** The site's pages. */

import { fileURLToPath } from 'node:url';

import express from 'express';

import { amount, date } from './format.js';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

/** Return the site, for the list of `tools` and the store of `requests`. */
export function createApp({ tools, requests }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('view engine', 'ejs');
  app.set('views', here('../views'));
  app.locals.amount = amount;
  app.locals.date = date;

  app.use((request, response, next) => {
    response.set('X-Content-Type-Options', 'nosniff');
    response.set('Referrer-Policy', 'same-origin');
    next();
  });
  app.use(express.static(here('../public')));
  app.use(express.urlencoded({ extended: false, limit: '10kb' }));

  app.get('/health', (request, response) => {
    response.json({ status: 'ok' });
  });

  app.get('/', (request, response) => {
    const q = request.query.q;
    const normalizedQ = q ? q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') : undefined;
    const filteredTools = normalizedQ
      ? tools.filter((tool) => {
          const normalizedName = tool.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          return normalizedName.includes(normalizedQ);
        })
      : tools;
    response.render('home', { title: 'Nos outils', tools: filteredTools, q });
  });

  app.get('/infos', (request, response) => {
    response.render('infos', { title: 'Infos pratiques' });
  });

  app.param('tool', (request, response, next, id) => {
    request.tool = tools.find((tool) => tool.id === id);
    next(request.tool ? undefined : 'route');
  });

  app.get('/outils/:tool', (request, response) => {
    response.render('tool', {
      title: request.tool.name,
      tool: request.tool,
      sent: request.query.demande === 'envoyee',
      firstName: '',
      error: null,
    });
  });

  app.post('/outils/:tool/demandes', async (request, response) => {
    const { tool } = request;
    const firstName = String(request.body?.firstName ?? '').trim();
    if (firstName === '' || firstName.length > 60) {
      response.status(422).render('tool', {
        title: tool.name,
        tool,
        sent: false,
        firstName,
        error: 'Écrivez votre prénom, en 60 caractères au plus.',
      });
      return;
    }
    await requests.add({ tool: tool.id, firstName });
    response.redirect(303, `/outils/${tool.id}?demande=envoyee`);
  });

  app.use((request, response) => {
    response.status(404).render('not-found', { title: 'Page introuvable' });
  });

  return app;
}
