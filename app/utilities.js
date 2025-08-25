export function q(target) {
  const nlToArr = (els) => Array.prototype.slice.call(els);
  const node = document.querySelector.bind(document);
  const nodeList = document.querySelectorAll.bind(document);
  const qs = (target) => node(target);
  const qsAll = (target) => nlToArr(nodeList(target));

  let els;
  els = qsAll(target);
  if (els.length <= 1) {
    els = qs(target);
  }
  return els;
}

export function clickAndEnterListener(el, fn, preventDefault = true) {
  if (el) {
    if (Array.isArray(el)) {
      el.forEach(x => {
        x.addEventListener('click', (e) => {
          if (preventDefault) e.preventDefault();
          fn(e);
        });
        x.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            if (preventDefault) e.preventDefault();
            fn(e);
          };
        });
      });
    } else {
      el.addEventListener('click', (e) => {
        if (preventDefault) e.preventDefault();
        fn(e);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          if (preventDefault) e.preventDefault();
          fn(e);
        };
      });
    }
  }
}

export function getImageUrl(name) {
  return new URL(`/assets/images/${name}`, import.meta.url).href;
}
