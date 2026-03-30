// --- calc logic ---
let cur = '0', prev = null, operator = null, fresh = false;

function num(v) {
  if (fresh) { cur = String(v); fresh = false; }
  else cur = cur === '0' ? String(v) : cur + v;
  update();
}

function dot() {
  if (!cur.includes('.')) cur += '.';
  update();
}

function op(o) {
  prev = +cur; operator = o; fresh = true;
}

function equal() {
  if (!operator) return;
  const a = prev, b = +cur;
  const res = { '+': a+b, '-': a-b, '*': a*b, '/': a/b }[operator];
  cur = String(+res.toFixed(10));
  operator = prev = null; fresh = true;
  update();
}

function clear_() { cur = '0'; prev = null; operator = null; fresh = false; update(); }
function sign()   { cur = String(+cur * -1); update(); }
function percent(){ cur = String(+cur / 100); update(); }

// --- DOM ---
function update() {
  document.getElementById('display').textContent = cur;
}