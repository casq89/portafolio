// Content of the /queues screen: a step-by-step walkthrough of the task queue demo.
// Code excerpts are trimmed copies of backend/src/server.ts, backend/src/tasks.ts and
// the frontend files: keep them in sync when that code changes.

import type { Localized } from '../i18n';

export type Actor = 'browser' | 'express' | 'redis' | 'worker';

export interface ActorInfo {
  id: Actor;
  name: string;
  role: string;
}

export const actors: Localized<ActorInfo[]> = [
  { id: 'browser', name: { en: 'Browser', es: 'Navegador' }, role: { en: 'you + others', es: 'tú y los demás' } },
  { id: 'express', name: 'Express', role: 'server.ts' },
  { id: 'redis', name: 'Redis', role: { en: 'the queue', es: 'la cola' } },
  { id: 'worker', name: 'Worker', role: 'tasks.ts' },
];

export interface FlowMessage {
  from: Actor;
  to: Actor;
  label: string;
  /** socket = Socket.IO broadcast to every open browser */
  kind: 'http' | 'redis' | 'socket';
}

export const flow: Localized<FlowMessage[]> = [
  { from: 'browser', to: 'express', label: 'POST /api/tasks', kind: 'http' },
  { from: 'express', to: 'redis', label: 'queue.addBulk()', kind: 'redis' },
  { from: 'express', to: 'browser', label: '{ ids } · ~5 ms', kind: 'http' },
  { from: 'express', to: 'browser', label: 'task:waiting', kind: 'socket' },
  { from: 'redis', to: 'worker', label: {
    en: 'next job, when a slot is free',
    es: 'siguiente trabajo, cuando hay un cupo libre',
  }, kind: 'redis' },
  { from: 'worker', to: 'browser', label: 'task:active', kind: 'socket' },
  { from: 'worker', to: 'browser', label: 'task:progress · 20 … 100%', kind: 'socket' },
  { from: 'worker', to: 'redis', label: {
    en: 'failed? back in line (1 s, 2 s)',
    es: '¿falló? de vuelta a la fila (1 s, 2 s)',
  }, kind: 'redis' },
  { from: 'worker', to: 'browser', label: 'task:completed / retrying / failed', kind: 'socket' },
];

export type TaskState = 'waiting' | 'active' | 'completed' | 'failed';

export interface Transition {
  from: TaskState;
  to: TaskState;
  when: string;
}

export const transitions: Localized<Transition[]> = [
  { from: 'waiting', to: 'active', when: { en: 'a worker slot is free', es: 'hay un cupo libre en el worker' } },
  { from: 'active', to: 'completed', when: { en: 'all 5 steps done', es: 'los 5 pasos terminados' } },
  { from: 'active', to: 'waiting', when: {
    en: 'fails with attempts left · retry in 1 s, then 2 s',
    es: 'falla y le quedan intentos · reintenta en 1 s y luego en 2 s',
  } },
  { from: 'active', to: 'failed', when: { en: 'fails on the 3rd attempt', es: 'falla en el 3.er intento' } },
];

export const intro: Localized<string[]> = [
  {
    en: "Some work is too slow to do while the visitor waits for an answer: sending emails, resizing images, generating reports. If the server does it inside the request, the browser hangs and every other request competes for the same time.",
    es: 'Hay trabajo demasiado lento para hacerlo mientras el visitante espera una respuesta: enviar correos, redimensionar imágenes, generar reportes. Si el servidor lo hace dentro de la petición, el navegador se queda colgado y todas las demás peticiones compiten por el mismo tiempo.',
  },
  {
    en: "A queue splits the job in two. The request only writes a note in Redis (\"this needs doing\") and answers right away. A separate worker reads those notes in order and does the heavy part, as many at a time as it has slots. If a job fails, the queue puts it back in line and tries again.",
    es: 'Una cola parte el trabajo en dos. La petición solo deja una nota en Redis («hay que hacer esto») y responde de inmediato. Un worker aparte lee esas notas en orden y hace la parte pesada, tantas a la vez como cupos tenga. Si un trabajo falla, la cola lo devuelve a la fila y lo intenta de nuevo.',
  },
  {
    en: "The demo adds one more piece: every change of state is pushed to every open browser through a WebSocket, so the board moves on its own, for you and for anyone else watching.",
    es: 'La demo añade una pieza más: cada cambio de estado se envía a todos los navegadores abiertos por un WebSocket, así que el tablero se mueve solo, para ti y para cualquiera que lo esté mirando.',
  },
];

export interface TutorialStep {
  part: 'backend' | 'frontend';
  title: string;
  file: string;
  /** Paragraphs; text between backticks renders as inline code */
  body: string[];
  code: string;
}

export const steps: Localized<TutorialStep[]> = [
  {
    part: 'backend',
    title: {
      en: 'One Redis connection and one Socket.IO server',
      es: 'Una conexión a Redis y un servidor de Socket.IO',
    },
    file: 'backend/src/server.ts',
    body: [
      {
        en: "Express, Socket.IO and the Redis connection are created once in `server.ts` and handed to the demo. Socket.IO shares the same HTTP server as Express, so REST and WebSockets live on one port.",
        es: 'Express, Socket.IO y la conexión a Redis se crean una sola vez en `server.ts` y se le entregan a la demo. Socket.IO comparte el servidor HTTP con Express, así que REST y WebSockets viven en un mismo puerto.',
      },
      {
        en: "`maxRetriesPerRequest: null` is required by BullMQ: its workers use blocking Redis commands that must be allowed to wait.",
        es: '`maxRetriesPerRequest: null` es un requisito de BullMQ: sus workers usan comandos bloqueantes de Redis que deben poder esperar.',
      },
      {
        en: "The Socket.IO server is typed with the events it can send, so a typo in an event name or payload is a compile error, not a silent bug.",
        es: 'El servidor de Socket.IO está tipado con los eventos que puede enviar, así que una errata en el nombre de un evento o en sus datos es un error de compilación y no un fallo silencioso.',
      },
    ],
    code: `const httpServer = createServer(app);
const io = new Server<Record<string, never>, ServerToClientEvents>(httpServer);

const connection = new Redis(REDIS_URL, { maxRetriesPerRequest: null });

app.use('/api/tasks', createTasksDemo(io, connection));`,
  },
  {
    part: 'backend',
    title: { en: 'Define the queue and its retry policy', es: 'Definir la cola y su política de reintentos' },
    file: 'backend/src/tasks.ts',
    body: [
      {
        en: "A BullMQ `Queue` is a named list of jobs stored in Redis. The default job options say what happens to every task: 3 attempts, an exponential wait between them, and automatic clean-up so Redis only keeps the last 50 finished jobs.",
        es: 'Una `Queue` de BullMQ es una lista de trabajos con nombre, guardada en Redis. Las opciones por defecto dicen qué pasa con cada tarea: 3 intentos, una espera exponencial entre ellos y una limpieza automática para que Redis solo conserve los últimos 50 trabajos terminados.',
      },
    ],
    code: `const queue = new Queue(QUEUE_NAME, {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 }, // 1 s, then 2 s
    removeOnComplete: { count: 50 },
    removeOnFail: { count: 50 },
  },
});`,
  },
  {
    part: 'backend',
    title: { en: 'The worker does the slow part', es: 'El worker hace la parte lenta' },
    file: 'backend/src/tasks.ts',
    body: [
      {
        en: "The `Worker` listens to the same queue name. `concurrency: 2` means it runs two jobs at the same time: those are the 2 slots in the demo, and the reason the active column never holds more than two cards.",
        es: 'El `Worker` escucha el mismo nombre de cola. `concurrency: 2` significa que ejecuta dos trabajos a la vez: son los 2 cupos de la demo, y la razón de que la columna de activas nunca tenga más de dos tarjetas.',
      },
      {
        en: "Each fake task takes 5 steps of 400 ms and reports its progress after each one. About 20% of the attempts throw on purpose, so you can watch BullMQ retry them.",
        es: 'Cada tarea de mentira dura 5 pasos de 400 ms e informa su progreso después de cada uno. Cerca del 20 % de los intentos falla a propósito, para que puedas ver cómo los reintenta BullMQ.',
      },
    ],
    code: `const worker = new Worker(
  QUEUE_NAME,
  async (job) => {
    const failAt = Math.random() < FAILURE_RATE ? 1 + Math.floor(Math.random() * (STEPS - 1)) : -1;
    for (let step = 1; step <= STEPS; step++) {
      await sleep(STEP_MS);
      if (step === failAt) throw new Error('Simulated failure');
      await job.updateProgress((step / STEPS) * 100);
    }
  },
  { connection, concurrency: 2 },
);`,
  },
  {
    part: 'backend',
    title: { en: 'Enqueue over HTTP and answer right away', es: 'Encolar por HTTP y responder de inmediato' },
    file: 'backend/src/tasks.ts',
    body: [
      {
        en: "`POST /api/tasks` never processes anything. It validates the request, applies the limits, adds the jobs to Redis and responds with their ids, in a few milliseconds.",
        es: '`POST /api/tasks` nunca procesa nada. Valida la petición, aplica los límites, añade los trabajos a Redis y responde con sus ids, en pocos milisegundos.',
      },
      {
        en: "Right after adding them it broadcasts `task:waiting`, so every open browser draws the new cards. The ids go back only to the sender, which is how the board knows which cards are yours.",
        es: 'Justo después de añadirlos difunde `task:waiting`, y así todos los navegadores abiertos dibujan las tarjetas nuevas. Los ids solo vuelven a quien los envió, y por eso el tablero sabe qué tarjetas son tuyas.',
      },
    ],
    code: `router.post('/', async (req, res) => {
  const count = Number(req.body?.count ?? 1);
  if (!Number.isInteger(count) || count < 1 || count > MAX_BATCH) return res.status(400)…
  if (isRateLimited(req.ip ?? 'unknown', count)) return res.status(429)…
  // 503 when more than MAX_PENDING tasks are already waiting

  const jobs = await withTimeout(
    queue.addBulk(Array.from({ length: count }, () => ({ name: 'demo', data: {} }))),
  );
  for (const job of jobs) io.emit('task:waiting', toView(job, 'waiting'));
  res.json({ ids: jobs.map((job) => job.id ?? '') });
});`,
  },
  {
    part: 'backend',
    title: {
      en: 'Turn worker events into Socket.IO events',
      es: 'Convertir los eventos del worker en eventos de Socket.IO',
    },
    file: 'backend/src/tasks.ts',
    body: [
      {
        en: "The worker emits an event every time a job changes: `active`, `progress`, `completed`, `failed`. Each one is converted to a small `TaskView` (id, status, progress, attempt) and sent to everyone with `io.emit`.",
        es: 'El worker emite un evento cada vez que un trabajo cambia: `active`, `progress`, `completed`, `failed`. Cada uno se convierte en una `TaskView` pequeña (id, estado, progreso, intento) y se envía a todos con `io.emit`.',
      },
      {
        en: "A failure is not always final: if the job still has attempts left, BullMQ puts it back in the queue by itself, so the server announces `task:retrying` instead of `task:failed`.",
        es: 'Un fallo no siempre es definitivo: si al trabajo le quedan intentos, BullMQ lo devuelve a la cola por su cuenta, así que el servidor anuncia `task:retrying` en lugar de `task:failed`.',
      },
    ],
    code: `worker.on('active', (job) => io.emit('task:active', toView(job, 'active', { progress: 0 })));
worker.on('progress', (job) => io.emit('task:progress', toView(job, 'active')));
worker.on('completed', (job) => io.emit('task:completed', toView(job, 'completed')));

worker.on('failed', (job) => {
  if (!job) return;
  if (job.attemptsMade < (job.opts.attempts ?? 1)) {
    io.emit('task:retrying', toView(job, 'waiting', { progress: 0 }));
  } else {
    io.emit('task:failed', toView(job, 'failed'));
  }
});`,
  },
  {
    part: 'backend',
    title: { en: 'A snapshot for whoever arrives late', es: 'Una foto del momento para quien llega tarde' },
    file: 'backend/src/tasks.ts',
    body: [
      {
        en: "Events only describe changes. A visitor who opens the page while tasks are running would see an empty board, so each new connection first gets `tasks:snapshot` (the current board, read from Redis) and `queue:info`.",
        es: 'Los eventos solo describen cambios. Quien abre la página con tareas en marcha vería un tablero vacío, así que cada conexión nueva recibe primero `tasks:snapshot` (el tablero actual, leído de Redis) y `queue:info`.',
      },
      {
        en: "`queue:info` asks Redis how many workers are listening. That is the \"1 worker × 2 slots\" in the demo title bar: if the worker stops, it drops to 0.",
        es: '`queue:info` le pregunta a Redis cuántos workers están escuchando. Es el «1 worker × 2 cupos» de la barra de título de la demo: si el worker se detiene, baja a 0.',
      },
    ],
    code: `io.on('connection', (socket) => {
  queueInfo().then((info) => socket.emit('queue:info', info));
  withTimeout(snapshot())
    .then((tasks) => socket.emit('tasks:snapshot', tasks))
    .catch(() => socket.emit('tasks:snapshot', []));
});

async function queueInfo(): Promise<QueueInfo> {
  const workers = await withTimeout(queue.getWorkersCount()).catch(() => 0);
  return { workers, concurrency: CONCURRENCY };
}`,
  },
  {
    part: 'frontend',
    title: { en: 'One shared, typed socket', es: 'Un solo socket, compartido y tipado' },
    file: 'frontend/src/lib/socket.ts',
    body: [
      {
        en: "The browser opens a single Socket.IO connection, created the first time a demo needs it. It connects to a relative URL: Vite in development and Caddy in production forward `/socket.io` to the backend.",
        es: 'El navegador abre una única conexión de Socket.IO, que se crea la primera vez que una demo la necesita. Se conecta a una URL relativa: Vite en desarrollo y Caddy en producción reenvían `/socket.io` al backend.',
      },
      {
        en: "The event types mirror the backend ones, so `socket.on('task:active', …)` already knows its payload is a `TaskView`.",
        es: "Los tipos de los eventos son los mismos del backend, así que `socket.on('task:active', …)` ya sabe que recibe una `TaskView`.",
      },
    ],
    code: `export interface ServerToClientEvents {
  'queue:info': (info: QueueInfo) => void;
  'tasks:snapshot': (tasks: TaskView[]) => void;
  'task:waiting': (task: TaskView) => void;
  // … active, progress, retrying, completed, failed
}

let socket: AppSocket | null = null;

export function getSocket(): AppSocket {
  socket ??= io();
  return socket;
}`,
  },
  {
    part: 'frontend',
    title: { en: 'A hook that keeps the board in sync', es: 'Un hook que mantiene el tablero al día' },
    file: 'TaskQueueDemo/useTaskQueue.ts',
    body: [
      {
        en: "`useTaskQueue` keeps every task in a `Map` by id. Almost every event is an upsert: replace the card with its newest version. The snapshot replaces the whole map.",
        es: '`useTaskQueue` guarda cada tarea en un `Map` por id. Casi todos los eventos son un upsert: cambian la tarjeta por su versión más nueva. La foto del momento reemplaza el mapa entero.',
      },
      {
        en: "`task:waiting` is the exception: it only adds new cards, so a late event can never drag a running task back to the waiting column.",
        es: '`task:waiting` es la excepción: solo añade tarjetas nuevas, así que un evento que llega tarde nunca puede devolver una tarea en marcha a la columna de espera.',
      },
      {
        en: "Sending a task is a plain `fetch`. The hook times the answer and stores the returned ids, which is how the board labels cards as \"you\" or \"visitor\".",
        es: 'Enviar una tarea es un simple `fetch`. El hook mide lo que tarda la respuesta y guarda los ids recibidos, y así el tablero marca las tarjetas como «tú» o «visitante».',
      },
    ],
    code: `const upsert = (task: TaskView) => setTasks((prev) => prune(new Map(prev).set(task.id, task)));
const addWaiting = (task: TaskView) =>
  setTasks((prev) => (prev.has(task.id) ? prev : new Map(prev).set(task.id, task)));

socket.on('tasks:snapshot', replaceAll);
socket.on('task:waiting', addWaiting);
socket.on('task:active', upsert);
socket.on('task:progress', upsert);
// … retrying, completed and failed are upserts too, and the effect cleans up with socket.off

const start = performance.now();
const response = await fetch('/api/tasks', { method: 'POST', body: JSON.stringify({ count }), … });
setMine((prev) => new Set([...prev, ...ids]));
setLastSend({ count, responseMs: Math.round(performance.now() - start) });`,
  },
  {
    part: 'frontend',
    title: { en: 'Render the columns', es: 'Dibujar las columnas' },
    file: 'TaskQueueDemo/index.tsx',
    body: [
      {
        en: "The board is just a filter: each column shows the tasks with its status, pending ones by id and finished ones newest first. `TaskCard` draws the progress bar, the retry badge or the duration depending on the status.",
        es: 'El tablero es solo un filtro: cada columna muestra las tareas con su estado, las pendientes por id y las terminadas de la más nueva a la más antigua. `TaskCard` dibuja la barra de progreso, la insignia de reintento o la duración según el estado.',
      },
      {
        en: "When a card changes column React mounts it again, which replays a short pop-in animation. That small detail is what makes the movement easy to follow.",
        es: 'Cuando una tarjeta cambia de columna, React la monta de nuevo y eso repite una pequeña animación de entrada. Ese detalle es lo que hace que el movimiento se siga con facilidad.',
      },
    ],
    code: `{columns.map(({ status, label }) => {
  const list = tasks.filter((task) => task.status === status).sort(finished ? byNewest : byId);
  return (
    <div key={status}>
      <span>{label}</span> <span>{list.length}</span>
      <ul>
        {list.slice(0, MAX_VISIBLE).map((task) => (
          <TaskCard key={task.id} task={task} mine={mine.has(task.id)} />
        ))}
      </ul>
    </div>
  );
})}`,
  },
];

export interface Guardrail {
  title: string;
  text: string;
}

export const guardrails: Localized<Guardrail[]> = [
  { title: { en: 'Rate limit', es: 'Límite por visitante' }, text: {
    en: '30 tasks per IP per minute, counted in memory.',
    es: '30 tareas por IP y minuto, contadas en memoria.',
  } },
  { title: { en: 'Global cap', es: 'Tope global' }, text: {
    en: 'At most 60 pending tasks across all visitors; beyond that the API answers 503.',
    es: 'Como máximo 60 tareas pendientes entre todos los visitantes; a partir de ahí la API responde 503.',
  } },
  {
    title: { en: 'Fail fast', es: 'Fallar rápido' },
    text: {
      en: 'With Redis down, ioredis would queue commands forever. Every call has a 3 s timeout and the API answers 503 instead.',
      es: 'Con Redis caído, ioredis acumularía comandos para siempre. Cada llamada tiene un límite de 3 s y la API responde 503.',
    },
  },
  { title: { en: 'Bounded storage', es: 'Almacenamiento acotado' }, text: {
    en: 'Redis keeps only the last 50 completed and 50 failed jobs.',
    es: 'Redis conserva solo los últimos 50 trabajos completados y los últimos 50 fallidos.',
  } },
  { title: { en: 'No user data', es: 'Sin datos de usuarios' }, text: {
    en: 'Tasks carry no content, so there is nothing to validate or moderate.',
    es: 'Las tareas no llevan contenido, así que no hay nada que validar ni moderar.',
  } },
];
