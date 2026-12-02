const party = document.querySelector('#party');
const preview = document.querySelector('#preview');
const dismiss = document.querySelector('#dismiss');
const nextDate = document.querySelector('#next-date');

let dismissedMonth = null;
let previewing = false;

function monthKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}`;
}

function update() {
  const now = new Date();
  const isFirst = now.getDate() === 1;
  const next = isFirst ? now : new Date(now.getFullYear(), now.getMonth() + 1, 1);
  nextDate.textContent = new Intl.DateTimeFormat(undefined, {
    month: 'long', day: 'numeric', year: 'numeric'
  }).format(next);

  const shouldCelebrate = previewing || (isFirst && dismissedMonth !== monthKey(now));
  if (shouldCelebrate && party.hidden) {
    party.hidden = false;
    dismiss.focus();
  } else if (!shouldCelebrate && !party.hidden) {
    party.hidden = true;
    preview.focus();
  }
}

preview.addEventListener('click', () => {
  previewing = true;
  update();
});

dismiss.addEventListener('click', () => {
  const now = new Date();
  if (now.getDate() === 1) dismissedMonth = monthKey(now);
  previewing = false;
  update();
});

document.addEventListener('visibilitychange', update);
setInterval(update, 30_000);
update();
