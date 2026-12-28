const outfits = new Map([
  ['pixel', '原版'], ['party', '派对帽'], ['douli', '斗笠'], ['glasses', '马赛克黑框眼镜']
]);
const key = 'nshpb.pig';

export function pigSprite(style, blush) {
  return './pig/pig-' + (outfits.has(style) ? style : 'pixel') + (blush ? '-blush' : '') + '.png';
}

export function pigReaction(taps) {
  return { blush: taps >= 3, speech: taps >= 20 };
}

function setupPig() {
  const dock = document.querySelector('.pig-dock');
  const pig = dock.querySelector('.pig-tap');
  const sprite = pig.querySelector('img');
  const dialog = document.querySelector('#pig-dialog');
  const choices = dialog.querySelector('.pig-choices');
  let style = 'pixel';
  let taps = 0;
  let reset;
  let bounce;
  try {
    const saved = localStorage.getItem(key);
    if (outfits.has(saved)) style = saved;
  } catch { /* Storage may be disabled. */ }

  function render() {
    const { blush, speech } = pigReaction(taps);
    dock.dataset.style = style;
    sprite.src = pigSprite(style, blush);
    pig.querySelector('span').hidden = !speech;
    for (const button of choices.children) {
      button.setAttribute('aria-pressed', String(button.value === style));
    }
  }

  for (const [value, label] of outfits) {
    const button = document.createElement('button');
    button.value = value;
    const preview = new Image();
    preview.src = pigSprite(value, false);
    preview.alt = '';
    button.append(preview, label);
    button.onclick = () => {
      style = value;
      try { localStorage.setItem(key, style); } catch { /* Keep the session selection. */ }
      render();
      dialog.close();
    };
    choices.append(button);
  }
  render();
  dock.querySelector('.pig-dress').onclick = () => dialog.showModal();
  const hint = setTimeout(() => pig.classList.add('hint'), 5000);
  pig.onclick = () => {
    clearTimeout(hint);
    pig.classList.remove('hint');
    taps++;
    render();
    clearTimeout(reset);
    reset = setTimeout(() => { taps = 0; render(); }, 5000);
    bounce?.cancel();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bounce = sprite.animate([
        { transform: 'none' }, { transform: 'translateY(-3px)' }, { transform: 'none' }
      ], { duration: 180, easing: 'ease-out' });
    } else {
      bounce = sprite.animate([
        { transform: 'none' }, { transform: 'scale(1.18,.78)' },
        { transform: 'translateY(-12px) scale(.88,1.13)' },
        { transform: 'scale(1.06,.92)' }, { transform: 'none' }
      ], { duration: 480, easing: 'ease-out' });
    }
  };
}

if (typeof document !== 'undefined') setupPig();
