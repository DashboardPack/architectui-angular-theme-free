/** Everything that Tab can reach needs a visible ring. The styles of the template are loaded as in the app. */
describe('Keyboard focus', () => {
  const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark', 'focus', 'alternate', 'link'];
  const elements = [
    ...colors.map(color => `<button class="btn btn-${color}">Button</button>`),
    ...colors.map(color => `<button class="btn btn-outline-${color}">Button</button>`),
    '<button class="btn">Button</button>',
    '<button class="btn btn-shadow btn-primary active">Button</button>',
    '<button class="btn shadow-sm btn-primary">Button</button>',
    '<a class="btn btn-primary" href="#">Link</a>',
    '<button>Button</button>',
    '<a href="#">Link</a>',
    '<div class="accordion"><button class="accordion-button">Accordion</button></div>',
    '<button class="btn-close" aria-label="Close"></button>',
    '<button class="carousel-control-next">Next</button>',
    '<button class="carousel-control-prev">Previous</button>',
    '<button class="dropdown-item">Menu entry</button>',
    '<button class="list-group-item list-group-item-action">List entry</button>',
    '<button class="nav-link">Tab</button>',
    '<div class="pagination"><a class="page-link" href="#">1</a></div>',
  ];

  let box: HTMLElement;
  beforeEach(() => { box = document.body.appendChild(document.createElement('div')); });
  afterEach(() => { box.remove(); });

  const focus = (html: string) => {
    box.innerHTML = html;
    box.querySelectorAll<HTMLElement>('*').forEach(element => { element.style.transition = 'none'; });
    const element = box.querySelector<HTMLElement>('a, button')!;
    element.focus();
    expect(element.matches(':focus-visible')).toBeTrue();
    return element;
  };

  for (const html of elements) {
    it(`shows a ring on ${html}`, () => {
      const { outlineStyle, outlineWidth, boxShadow } = getComputedStyle(focus(html));
      // A ring is a shadow with a spread: the fourth length. The usual shadows of the template are blurred instead.
      const ring = Array.from(boxShadow.matchAll(/0px 0px 0px ([\d.]+)px/g)).some(([, spread]) => Number(spread) > 0);
      expect(ring || (outlineStyle !== 'none' && outlineWidth !== '0px')).withContext(boxShadow).toBeTrue();
    });
  }

  it('reaches the buttons of a list row that appear on hover', () => {
    const button = focus(`<div class="widget-content">
      <div class="widget-content-right widget-content-actions"><button class="btn btn-primary">Button</button></div></div>`);
    const actions = getComputedStyle(button.parentElement!);
    expect(actions.opacity).toBe('1');
    button.blur();
    expect(actions.opacity).toBe('0');
  });
});
