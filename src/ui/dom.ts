type Child = Node | string | null | false | undefined;
/** Makes an element: h('button.big', { onclick }, 'Play'). Text is always text and never HTML. */
export function h<K extends keyof HTMLElementTagNameMap = 'div'>(tag: string, props: Record<string, unknown> | null = null, ...kids: Child[]): HTMLElementTagNameMap[K] {
  const [name, ...cls] = tag.split('.');
  const e = document.createElement(name || 'div');
  if (cls.length) e.className = cls.join(' ');
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'style') e.setAttribute('style', String(v));
    else if (k in e && k !== 'list') (e as never as Record<string, unknown>)[k] = v;
    else e.setAttribute(k, String(v));
  }
  e.append(...kids.filter((k): k is Node | string => !!k));
  return e as HTMLElementTagNameMap[K];
}
/** Makes a picture from trusted SVG text of this project. */
export function svg(body: string, box = '0 0 48 48', cls = ''): SVGSVGElement {
  const d = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" class="${cls}" aria-hidden="true">${body}</svg>`, 'image/svg+xml');
  return document.importNode(d.documentElement, true) as never as SVGSVGElement;
}
