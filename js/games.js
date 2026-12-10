(() => {
  'use strict';

  /* ---------- Base : canvas, scores, entrées ---------- */
  const W = 480, H = 480;
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const hudEl = document.getElementById('hud');
  const helpEl = document.getElementById('help');

  const best = { snake: 0, chomper: 0, flap: 0 };
  try { Object.assign(best, JSON.parse(localStorage.getItem('minijeux-best') || '{}')); } catch (e) {}
  function saveBest() {
    try { localStorage.setItem('minijeux-best', JSON.stringify(best)); } catch (e) {}
  }
  function submitScore(name, score) {
    if (score > best[name]) { best[name] = score; saveBest(); }
  }

  function overlay(title, sub) {
    ctx.fillStyle = 'rgba(8, 11, 16, 0.72)';
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2efe9';
    ctx.font = '700 34px system-ui, sans-serif';
    ctx.fillText(title, W / 2, H / 2 - 6);
    ctx.fillStyle = '#9aa3ad';
    ctx.font = '500 16px system-ui, sans-serif';
    ctx.fillText(sub, W / 2, H / 2 + 26);
    ctx.textAlign = 'left';
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* ---------- Snake ---------- */
  const snake = {
    name: 'snake',
    help: 'Flèches ou ZQSD / WASD pour diriger le serpent. Espace pour (re)lancer. Sur mobile : glisse le doigt.',
    cols: 20, rows: 20, cell: 24,

    reset() {
      this.body = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
      this.dir = { x: 1, y: 0 };
      this.queue = [];
      this.score = 0;
      this.acc = 0;
      this.step = 0.11;
      this.state = 'ready';
      this.food = this.spawn();
    },
    spawn() {
      const taken = new Set(this.body.map(s => s.x + ',' + s.y));
      const free = [];
      for (let y = 0; y < this.rows; y++)
        for (let x = 0; x < this.cols; x++)
          if (!taken.has(x + ',' + y)) free.push({ x, y });
      return free.length ? free[Math.floor(Math.random() * free.length)] : null;
    },
    input(dx, dy) {
      if (this.state === 'over') return;
      const last = this.queue.length ? this.queue[this.queue.length - 1] : this.dir;
      if (dx === -last.x && dy === -last.y) return;
      if (dx === last.x && dy === last.y) { if (this.state === 'ready') this.state = 'playing'; return; }
      if (this.queue.length < 2) this.queue.push({ x: dx, y: dy });
      if (this.state === 'ready') this.state = 'playing';
    },
    action() {
      if (this.state === 'ready') this.state = 'playing';
      else if (this.state === 'over') this.reset();
    },
    update(dt) {
      if (this.state !== 'playing') return;
      this.acc += dt;
      while (this.acc >= this.step && this.state === 'playing') {
        this.acc -= this.step;
        this.tick();
      }
    },
    tick() {
      if (this.queue.length) this.dir = this.queue.shift();
      const head = { x: this.body[0].x + this.dir.x, y: this.body[0].y + this.dir.y };
      const eat = this.food && head.x === this.food.x && head.y === this.food.y;
      const checkBody = eat ? this.body : this.body.slice(0, -1);
      const hit = head.x < 0 || head.y < 0 || head.x >= this.cols || head.y >= this.rows ||
                  checkBody.some(s => s.x === head.x && s.y === head.y);
      if (hit) { this.gameOver(); return; }
      this.body.unshift(head);
      if (eat) {
        this.score++;
        this.food = this.spawn();
        this.step = Math.max(0.06, 0.11 - this.score * 0.0015);
        if (!this.food) this.gameOver();
      } else {
        this.body.pop();
      }
    },
    gameOver() {
      this.state = 'over';
      submitScore('snake', this.score);
    },
    hud() {
      return `Score : <b>${this.score}</b> · Meilleur : <b>${best.snake}</b>`;
    },
    draw() {
      const c = this.cell;
      ctx.fillStyle = '#0e1319';
      ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < this.rows; y++)
        for (let x = 0; x < this.cols; x++)
          if ((x + y) % 2 === 0) {
            ctx.fillStyle = '#121921';
            ctx.fillRect(x * c, y * c, c, c);
          }
      if (this.food) {
        const fx = this.food.x * c + c / 2, fy = this.food.y * c + c / 2;
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(fx, fy + 1, c * 0.38, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(fx - 1, fy - c * 0.5, 3, 6);
      }
      for (let i = this.body.length - 1; i >= 0; i--) {
        const s = this.body[i];
        const t = 1 - i / Math.max(this.body.length, 1);
        ctx.fillStyle = i === 0 ? '#4ade80' : `hsl(${140 - t * 10}, 60%, ${32 + t * 14}%)`;
        roundRect(s.x * c + 1, s.y * c + 1, c - 2, c - 2, i === 0 ? 8 : 6);
        ctx.fill();
      }
      const h = this.body[0];
      const hx = h.x * c + c / 2, hy = h.y * c + c / 2;
      const px = -this.dir.y, py = this.dir.x;
      ctx.fillStyle = '#0b0f14';
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(hx + this.dir.x * 4 + px * 5 * side, hy + this.dir.y * 4 + py * 5 * side, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (this.state === 'ready') overlay('Snake', 'Appuie sur une direction pour commencer');
      if (this.state === 'over') overlay('Perdu !', `Score : ${this.score} · Espace pour rejouer`);
    }
  };

  /* ---------- Chomper (labyrinthe) ---------- */
  const MAZE_HALF = [
    '##########',
    '#o.......#',
    '#.####.##.',
    '#.........',
    '#.##.#.##.',
    '#.##.#....',
    '#....####.',
    '####.#....',
    '#....#.###',
    '#.##.....G',
    '#.##.#.###',
    '#....#....',
    '####.#.##.',
    '#.........',
    '#.##.##.#.',
    '#.##......',
    '#..#.####.',
    '##.#......',
    '#o........',
    '##########'
  ];
  const MAZE = MAZE_HALF.map(r => r + [...r].reverse().join(''));
  const DIRS = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];

  const chomper = {
    name: 'chomper',
    help: 'Mange tous les points en évitant les drones. Les gros points les rendent vulnérables. Flèches ou ZQSD / WASD. Sur mobile : glisse le doigt.',
    cell: 24,

    reset() {
      this.score = 0;
      this.lives = 3;
      this.level = 1;
      this.loadLevel();
    },
    loadLevel() {
      this.grid = MAZE.map(r => [...r].map(ch => (ch === 'G' ? ' ' : ch)));
      this.dots = 0;
      for (const row of this.grid) for (const ch of row) if (ch === '.' || ch === 'o') this.dots++;
      this.placeEntities();
      this.state = 'ready';
      this.power = 0;
      this.timer = 0;
    },
    placeEntities() {
      this.p = { c: 9, r: 13, dx: 0, dy: 0, t: 0, next: { x: 0, y: 0 }, mouth: 0 };
      this.ghosts = [
        { c: 9, r: 9, dx: 0, dy: 0, t: 0, color: '#fb923c', home: { c: 9, r: 9 }, delay: 0.5, frightened: false, kind: 0 },
        { c: 10, r: 9, dx: 0, dy: 0, t: 0, color: '#c084fc', home: { c: 10, r: 9 }, delay: 3, frightened: false, kind: 1 }
      ];
      this.power = 0;
    },
    free(c, r) {
      return r >= 0 && r < this.grid.length && c >= 0 && c < this.grid[0].length && this.grid[r][c] !== '#';
    },
    advance(e, dist, choose, arrive) {
      let guard = 0;
      while (dist > 1e-9 && guard++ < 20) {
        if (e.dx === 0 && e.dy === 0) {
          choose(e);
          if (e.dx === 0 && e.dy === 0) return;
        }
        const remain = 1 - e.t;
        if (dist < remain) { e.t += dist; return; }
        dist -= remain;
        e.c += e.dx; e.r += e.dy; e.t = 0;
        arrive(e);
        choose(e);
      }
    },
    choosePlayer(e) {
      const n = this.p.next;
      if ((n.x || n.y) && this.free(e.c + n.x, e.r + n.y)) { e.dx = n.x; e.dy = n.y; return; }
      if (!this.free(e.c + e.dx, e.r + e.dy)) { e.dx = 0; e.dy = 0; }
    },
    arrivePlayer(e) {
      const ch = this.grid[e.r][e.c];
      if (ch === '.') { this.grid[e.r][e.c] = ' '; this.score += 10; this.dots--; }
      else if (ch === 'o') {
        this.grid[e.r][e.c] = ' '; this.score += 50; this.dots--;
        this.power = 6;
        for (const g of this.ghosts) g.frightened = true;
      }
      if (this.dots <= 0) { this.state = 'won'; this.timer = 1.6; }
    },
    chooseGhost(g) {
      const options = [];
      for (const d of DIRS) {
        if (!this.free(g.c + d.x, g.r + d.y)) continue;
        if (d.x === -g.dx && d.y === -g.dy && (g.dx || g.dy)) continue;
        options.push(d);
      }
      if (!options.length) {
        if (g.dx || g.dy) { g.dx = -g.dx; g.dy = -g.dy; }
        return;
      }
      let pick;
      if (g.frightened || Math.random() < 0.2) {
        pick = options[Math.floor(Math.random() * options.length)];
      } else {
        const p = this.p;
        let tx = p.c, ty = p.r;
        if (g.kind === 1) { tx += p.dx * 4; ty += p.dy * 4; }
        let bestD = Infinity;
        for (const d of options) {
          const dist = Math.hypot(g.c + d.x - tx, g.r + d.y - ty);
          if (dist < bestD) { bestD = dist; pick = d; }
        }
      }
      g.dx = pick.x; g.dy = pick.y;
    },
    input(dx, dy) {
      if (this.state === 'over') return;
      const p = this.p;
      p.next = { x: dx, y: dy };
      if (this.state === 'ready') this.state = 'playing';
      // demi-tour immédiat
      if ((p.dx || p.dy) && dx === -p.dx && dy === -p.dy && p.t > 0) {
        p.c += p.dx; p.r += p.dy;
        p.t = 1 - p.t;
        p.dx = dx; p.dy = dy;
      }
    },
    action() {
      if (this.state === 'ready') this.state = 'playing';
      else if (this.state === 'over') this.reset();
    },
    update(dt) {
      const speedBoost = (this.level - 1) * 0.25;
      if (this.state === 'dying' || this.state === 'won') {
        this.timer -= dt;
        if (this.timer <= 0) {
          if (this.state === 'won') { this.level++; this.loadLevel(); }
          else if (this.lives <= 0) { this.state = 'over'; submitScore('chomper', this.score); }
          else { this.placeEntities(); this.state = 'ready'; }
        }
        return;
      }
      if (this.state !== 'playing') return;

      const p = this.p;
      p.mouth += dt * 9;
      this.advance(p, 5.2 * dt, e => this.choosePlayer(e), e => this.arrivePlayer(e));
      if (this.state !== 'playing') return;

      if (this.power > 0) {
        this.power -= dt;
        if (this.power <= 0) { this.power = 0; for (const g of this.ghosts) g.frightened = false; }
      }

      for (const g of this.ghosts) {
        if (g.delay > 0) { g.delay -= dt; continue; }
        const speed = (g.frightened ? 2.8 : 4.0 + speedBoost) * dt;
        this.advance(g, speed, e => this.chooseGhost(e), () => {});
      }

      // collisions
      const px = p.c + p.dx * p.t, py = p.r + p.dy * p.t;
      for (const g of this.ghosts) {
        const gx = g.c + g.dx * g.t, gy = g.r + g.dy * g.t;
        if (Math.hypot(px - gx, py - gy) < 0.7) {
          if (g.frightened) {
            this.score += 200;
            g.c = g.home.c; g.r = g.home.r; g.dx = 0; g.dy = 0; g.t = 0;
            g.frightened = false; g.delay = 2;
          } else {
            this.lives--;
            this.state = 'dying';
            this.timer = 1.1;
            return;
          }
        }
      }
    },
    hud() {
      return `Score : <b>${this.score}</b> · Meilleur : <b>${Math.max(best.chomper, this.score)}</b> · Vies : <b>${'♥'.repeat(Math.max(this.lives, 0))}</b> · Niveau <b>${this.level}</b>`;
    },
    draw() {
      const c = this.cell, g = this.grid;
      ctx.fillStyle = '#080b12';
      ctx.fillRect(0, 0, W, H);
      const now = performance.now() / 1000;
      for (let r = 0; r < g.length; r++) {
        for (let col = 0; col < g[r].length; col++) {
          const ch = g[r][col], x = col * c, y = r * c;
          if (ch === '#') {
            ctx.fillStyle = '#1e2a78';
            roundRect(x + 1, y + 1, c - 2, c - 2, 5); ctx.fill();
            ctx.fillStyle = '#0d1440';
            roundRect(x + 5, y + 5, c - 10, c - 10, 3); ctx.fill();
          } else if (ch === '.') {
            ctx.fillStyle = '#e5dcc8';
            ctx.beginPath(); ctx.arc(x + c / 2, y + c / 2, 2.2, 0, Math.PI * 2); ctx.fill();
          } else if (ch === 'o') {
            ctx.fillStyle = '#ffd37a';
            ctx.beginPath();
            ctx.arc(x + c / 2, y + c / 2, 5 + Math.sin(now * 6) * 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // drones
      for (const gh of this.ghosts) {
        const x = (gh.c + gh.dx * gh.t) * c + c / 2, y = (gh.r + gh.dy * gh.t) * c + c / 2;
        let col = gh.color;
        if (gh.frightened) col = (this.power < 2 && Math.floor(now * 6) % 2) ? '#f2efe9' : '#4a6cf7';
        ctx.fillStyle = col;
        ctx.beginPath();
        const spikes = 8;
        for (let i = 0; i < spikes * 2; i++) {
          const ang = (i / (spikes * 2)) * Math.PI * 2 + now * 0.6;
          const rad = i % 2 ? 7 : 11;
          ctx.lineTo(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad);
        }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0b0f14';
        const look = gh.frightened ? { x: 0, y: 0 } : { x: Math.sign(this.p.c - gh.c), y: Math.sign(this.p.r - gh.r) };
        ctx.beginPath(); ctx.arc(x + look.x * 1.6, y + look.y * 1.6, 2, 0, Math.PI * 2); ctx.fill();
      }

      // joueur : un cube qui croque
      const p = this.p;
      const px = (p.c + p.dx * p.t) * c + c / 2, py = (p.r + p.dy * p.t) * c + c / 2;
      let ang = 0;
      const fx = p.dx || (this.lastDir ? this.lastDir.x : 1), fy = p.dy || (this.lastDir ? this.lastDir.y : 0);
      if (p.dx || p.dy) this.lastDir = { x: p.dx, y: p.dy };
      ang = Math.atan2(fy, fx);
      const open = (p.dx || p.dy) ? (Math.abs(Math.sin(p.mouth)) * 7 + 1) : 3;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.fillStyle = this.state === 'dying' ? '#ef4444' : '#2dd4bf';
      roundRect(-10, -10, 20, 20, 5); ctx.fill();
      ctx.fillStyle = '#080b12';
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(11, -open); ctx.lineTo(11, open); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0b0f14';
      ctx.beginPath(); ctx.arc(-1, -5, 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      if (this.state === 'ready') overlay('Chomper', 'Appuie sur une direction pour commencer');
      if (this.state === 'won') overlay('Niveau terminé !', 'Les drones accélèrent…');
      if (this.state === 'over') overlay('Partie terminée', `Score : ${this.score} · Espace pour rejouer`);
    }
  };

  /* ---------- Flap ---------- */
  const GROUND = 50, GAP = 150, PILLAR_W = 56;
  const flap = {
    name: 'flap',
    help: 'Espace, flèche haut, clic ou toucher pour battre des ailes. Passe entre les colonnes sans les toucher.',

    reset() {
      this.bird = { x: 120, y: H / 2, vy: 0, r: 13 };
      this.pillars = [];
      this.score = 0;
      this.t = 0;
      this.ground = 0;
      this.overTime = 0;
      this.state = 'ready';
    },
    input(dx, dy) { if (dy < 0) this.action(); },
    action() {
      if (this.state === 'ready') { this.state = 'playing'; this.bird.vy = -7.2; }
      else if (this.state === 'playing') this.bird.vy = -7.2;
      else if (this.state === 'over' && this.overTime > 0.4) this.reset();
    },
    update(dt) {
      this.t += dt;
      const k = dt * 60;
      const b = this.bird;
      if (this.state === 'ready') {
        b.y = H / 2 + Math.sin(this.t * 4) * 8;
        this.ground = (this.ground + 2.6 * k) % 24;
        return;
      }
      if (this.state === 'over') { this.overTime += dt; return; }

      b.vy += 0.42 * k;
      b.y += b.vy * k;
      this.ground = (this.ground + 2.6 * k) % 24;

      const lastX = this.pillars.length ? this.pillars[this.pillars.length - 1].x : -999;
      if (!this.pillars.length || lastX < W - 220) {
        const min = 90, max = H - GROUND - 90;
        this.pillars.push({ x: W + 20, gapY: min + Math.random() * (max - min), passed: false });
      }
      for (const p of this.pillars) {
        p.x -= 2.6 * k;
        if (!p.passed && p.x + PILLAR_W < b.x) { p.passed = true; this.score++; }
      }
      this.pillars = this.pillars.filter(p => p.x > -PILLAR_W - 10);

      if (b.y - b.r < 0) { b.y = b.r; b.vy = 0; }
      let dead = b.y + b.r > H - GROUND;
      for (const p of this.pillars) {
        if (b.x + b.r > p.x && b.x - b.r < p.x + PILLAR_W &&
            (b.y - b.r < p.gapY - GAP / 2 || b.y + b.r > p.gapY + GAP / 2)) dead = true;
      }
      if (dead) {
        this.state = 'over';
        this.overTime = 0;
        b.y = Math.min(b.y, H - GROUND - b.r);
        submitScore('flap', this.score);
      }
    },
    hud() {
      return `Score : <b>${this.score}</b> · Meilleur : <b>${best.flap}</b>`;
    },
    draw() {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0f1a3a');
      g.addColorStop(1, '#3b2a5c');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      for (let i = 0; i < 30; i++) {
        const sx = (i * 97) % W, sy = (i * 53) % (H - GROUND - 60);
        ctx.fillRect(sx, sy, 2, 2);
      }

      for (const p of this.pillars) {
        const top = p.gapY - GAP / 2, bottom = p.gapY + GAP / 2;
        ctx.fillStyle = '#2f8f83';
        ctx.fillRect(p.x, 0, PILLAR_W, top);
        ctx.fillRect(p.x, bottom, PILLAR_W, H - GROUND - bottom);
        ctx.fillStyle = '#46c2b2';
        roundRect(p.x - 4, top - 22, PILLAR_W + 8, 22, 6); ctx.fill();
        roundRect(p.x - 4, bottom, PILLAR_W + 8, 22, 6); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fillRect(p.x + PILLAR_W - 10, 0, 10, top - 22);
        ctx.fillRect(p.x + PILLAR_W - 10, bottom + 22, 10, H - GROUND - bottom - 22);
      }

      ctx.fillStyle = '#4a3b2a';
      ctx.fillRect(0, H - GROUND, W, GROUND);
      ctx.fillStyle = '#6fbf5b';
      ctx.fillRect(0, H - GROUND, W, 10);
      ctx.fillStyle = '#5aa84a';
      for (let x = -24; x < W + 24; x += 24) ctx.fillRect(x - this.ground, H - GROUND, 12, 10);

      // l'oiseau : une petite boule à plumes violette
      const b = this.bird;
      const tilt = Math.max(-0.5, Math.min(1.1, b.vy * 0.07));
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(tilt);
      const wing = Math.sin(this.t * (this.state === 'over' ? 0 : 22)) * 7;
      ctx.fillStyle = '#7c3aed';
      ctx.beginPath();
      ctx.moveTo(-4, 0); ctx.lineTo(-20, -6 + wing); ctx.lineTo(-18, 6 + wing); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a78bfa';
      ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f0abfc';
      ctx.beginPath(); ctx.arc(2, 5, b.r * 0.55, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(5, -4, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0b0f14';
      ctx.beginPath(); ctx.arc(6.5, -4, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(11, -1); ctx.lineTo(17, 2); ctx.lineTo(10, 4); ctx.closePath(); ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#fff';
      ctx.font = '800 44px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(this.score), W / 2, 70);
      ctx.textAlign = 'left';

      if (this.state === 'ready') overlay('Flap', 'Espace, clic ou toucher pour battre des ailes');
      if (this.state === 'over') overlay('Aïe !', `Score : ${this.score} · Espace pour rejouer`);
    }
  };

  /* ---------- Gestion des jeux et des entrées ---------- */
  const games = { snake, chomper, flap };
  let cur = snake;

  function select(name) {
    cur = games[name];
    cur.reset();
    helpEl.textContent = cur.help;
    document.querySelectorAll('.tabs button').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.game === name));
    });
    canvas.focus && canvas.blur();
  }
  document.querySelectorAll('.tabs button').forEach(btn => {
    btn.addEventListener('click', () => select(btn.dataset.game));
  });

  const KEYS = {
    ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
    w: [0, -1], z: [0, -1], s: [0, 1], a: [-1, 0], q: [-1, 0], d: [1, 0]
  };
  window.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (KEYS[key]) {
      e.preventDefault();
      cur.input(KEYS[key][0], KEYS[key][1]);
    } else if (key === ' ' || key === 'Enter') {
      if (e.target && e.target.tagName === 'BUTTON') return;
      e.preventDefault();
      cur.action();
    }
  });

  let down = null;
  canvas.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (cur.name === 'flap') { cur.action(); return; }
    down = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener('pointerup', e => {
    if (!down || cur.name === 'flap') return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    down = null;
    if (Math.hypot(dx, dy) < 24) { cur.action(); return; }
    if (Math.abs(dx) > Math.abs(dy)) cur.input(Math.sign(dx), 0);
    else cur.input(0, Math.sign(dy));
  });
  canvas.addEventListener('pointercancel', () => { down = null; });

  let last = performance.now();
  let lastHud = '';
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    cur.update(dt);
    cur.draw();
    const h = cur.hud();
    if (h !== lastHud) { hudEl.innerHTML = h; lastHud = h; }
    requestAnimationFrame(frame);
  }

  select('snake');
  requestAnimationFrame(frame);
})();
