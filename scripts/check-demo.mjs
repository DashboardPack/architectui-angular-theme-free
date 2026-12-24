#!/usr/bin/env node
/**
 * Checks of the demo pages that the Angular compiler does not make. Run with: node scripts/check-demo.mjs
 * Left out of the download package, see .gitattributes.
 *
 *   1. Every page opens its own component. A module that brings a route for the same path and is imported
 *      before the routing module of the page wins, and the page is never shown.
 *   2. Every page is linked in the sidebar or, below /docs, in the navigation of the documentation, and every
 *      link leads to a page. Every component is used somewhere.
 *   3. Attributes and events that belong to a directive find their directive. When the module does not import
 *      it, or the name is out of date, Angular treats them as plain HTML and reports nothing.
 *   4. No button without a name for screen readers, no select without options, no white card header on white, no
 *      dropdown menu whose entries the arrow keys cannot reach.
 *   5. No btn-primary and the like without btn, no icon class without a glyph, no known misspelling.
 *
 * Check 3 uses internal functions of @angular/compiler-cli. If an update of Angular breaks it, repair this file;
 * the template itself does not depend on it.
 */
import { existsSync, globSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import * as ng from '@angular/compiler-cli';
import ts from 'typescript';

const problems = [];
const root = process.cwd();
const short = (file) => relative(root, file);

// ------------------------------------------------------------------ 1 and 2: routes
const parsed = new Map();
const parse = (file) => {
  if (!parsed.has(file)) {
    parsed.set(file, ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true));
  }
  return parsed.get(file);
};
const local = (from, spec) => {
  const file = resolve(dirname(from), `${spec}.ts`);
  return spec.startsWith('.') && existsSync(file) ? file : null;
};
const property = (object, name) =>
  object.properties.find((p) => ts.isPropertyAssignment(p) && p.name.text === name)?.initializer;
const find = (node, test, found = []) => {
  if (test(node)) found.push(node);
  ts.forEachChild(node, (child) => { find(child, test, found); });
  return found;
};

/** What a module file imports, declares and routes to. */
function readModule(file) {
  const source = parse(file);
  const imports = new Map();
  for (const node of source.statements.filter(ts.isImportDeclaration)) {
    for (const item of node.importClause?.namedBindings?.elements ?? []) {
      imports.set(item.name.text, local(file, node.moduleSpecifier.text));
    }
  }
  const decorator = find(source, (n) => ts.isDecorator(n) && n.expression.expression?.text === 'NgModule')[0];
  const meta = decorator?.expression.arguments[0];
  const names = (key) => (meta && property(meta, key)?.elements?.filter(ts.isIdentifier).map((e) => e.text)) ?? [];
  const routes = find(source, (n) => ts.isVariableDeclaration(n) && n.type?.getText() === 'Routes')[0]?.initializer;
  return { imports, declared: names('declarations'), used: names('imports'), routes: routes?.elements ?? [] };
}

/** Routes of a module in the order in which the router sees them. */
function routesOf(file, seen = new Set()) {
  if (!file || seen.has(file)) return [];
  seen.add(file);
  const module = readModule(file);
  return [
    ...module.routes.map((node) => ({ node, file })),
    ...module.used.flatMap((name) => routesOf(module.imports.get(name), seen)),
  ];
}

const pages = [];
function walk(routes, prefix, owner) {
  const taken = new Set();
  for (const { node, file } of routes) {
    const path = property(node, 'path')?.text ?? '';
    const url = [prefix, path].filter(Boolean).join('/');
    const children = property(node, 'children');
    const load = property(node, 'loadChildren');
    const component = property(node, 'component')?.text;
    if (property(node, 'redirectTo') || path === '**') continue;
    if (children) {
      walk(children.elements.map((child) => ({ node: child, file })), url, owner);
    } else if (load) {
      const target = local(file, find(load, ts.isStringLiteral)[0].text);
      walk(routesOf(target), url, target);
    } else if (component && !taken.has(path)) {
      taken.add(path);
      pages.push(`/${url}`);
      if (owner && !readModule(owner).declared.includes(component)) {
        problems.push(`/${url} opens ${component}, which is not a component of ${short(owner)}: import the routing module of the page first`);
      }
    }
  }
}
walk(routesOf(join(root, 'src/app/app-routing.module.ts')), '', null);

const sidebar = readFileSync('src/app/Layout/Components/sidebar/sidebar.component.html', 'utf8');
const docsNav = readFileSync('src/app/docs/docs-nav.ts', 'utf8');
const links = new Set([
  ...[...sidebar.matchAll(/routerLink="(\/[^"]+)"/g)].map((m) => m[1]),
  ...[...docsNav.matchAll(/route: '(\/[^']+)'/g)].map((m) => m[1]),
]);
for (const page of pages) if (!links.has(page)) problems.push(`${page} is not linked in a menu`);
for (const link of links) if (!pages.includes(link)) problems.push(`a menu links to ${link}, which is not a page`);

const templates = globSync('src/**/*.html').map((file) => readFileSync(file, 'utf8')).join('\n');
const scripts = globSync('src/app/**/*.ts').filter((file) => !file.endsWith('.spec.ts'));
const routing = scripts.filter((file) => file.endsWith('routing.module.ts')).map((file) => readFileSync(file, 'utf8')).join('\n');
for (const file of scripts) {
  const source = readFileSync(file, 'utf8');
  for (const [, selector, name] of source.matchAll(/selector: '([\w-]+)'[\s\S]*?export class (\w+)/g)) {
    if (!templates.includes(`<${selector}`) && !routing.includes(`component: ${name}`)) {
      problems.push(`${file} ${name} is not used on any page`);
    }
  }
}

// ------------------------------------------------------------------ 3 and 4: directives, buttons, selects, card headers
const HTML = new Set(`accept action allowfullscreen alt autocomplete autoplay checked class cols colspan content controls d
  disabled fill for form frameborder height hidden href id lang loading loop max maxlength method min multiple muted name
  novalidate pattern placeholder poster readonly rel required role rows rowspan scope selected size sizes slot
  spellcheck src srcset step style tabindex target title type value viewBox width xmlns`.split(/\s+/));
const EVENT = /^(click|dblclick|change|input|submit|reset|focus|blur|scroll|drop|paste|error|load|key\w+|mouse\w+|pointer\w+|touch\w+|drag\w*)(\.|$)/;

const { rootNames, options } = ng.readConfiguration('tsconfig.app.json');
options._enableTemplateTypeChecker = true;
const host = ng.createCompilerHost({ options });
host.readResource = (file) => (/\.(css|scss)$/.test(file) ? '' : readFileSync(file, 'utf8'));
const program = new ng.NgtscProgram(rootNames, options, host);
await program.compiler.analyzeAsync();
const checker = program.compiler.getTemplateTypeChecker();

const attribute = (node, name) => [...node.attributes, ...(node.inputs ?? [])].find((a) => a.name === name);
const classes = (node) => (node.attributes?.find((a) => a.name === 'class')?.value ?? '').split(/\s+/);
/** Text or an image description that names the element for screen readers. */
const hasText = (nodes) => (nodes ?? []).some((node) =>
  (typeof node.value === 'string' ? node.value.trim() : node.value) ||
  (node.name === 'img' && node.attributes.find((a) => a.name === 'alt')?.value) ||
  hasText(node.children) || hasText(node.branches));

/** ng-bootstrap finds only entries that are direct children of the menu; @for and @if in between do no harm. */
const hasEntries = (nodes) => (nodes ?? []).some((node) =>
  (node.attributes ? !!attribute(node, 'ngbDropdownItem') : hasEntries(node.children) || hasEntries(node.branches)));

let elements = 0;
function visit(nodes, component, file, whiteText = false) {
  for (const node of nodes ?? []) {
    // For <div *ngIf> the compiler adds a template that repeats the attributes of the element: skip the copy.
    const copy = 'templateAttrs' in node && node.tagName !== 'ng-template';
    if (node.attributes && !copy) {
      elements++;
      const at = `${short(file)}:${node.startSourceSpan.start.line + 1}`;
      if (node.name === 'button' && !['aria-label', 'title'].some((name) => attribute(node, name)) && !hasText(node.children)) {
        problems.push(`${at} button without a name`);
      }
      if (node.name === 'select' && !node.children.some((child) => child.name === 'option' || child.children)) {
        problems.push(`${at} select without options`);
      }
      if (attribute(node, 'ngbDropdownMenu') && !hasEntries(node.children)) {
        problems.push(`${at} dropdown menu without direct ngbDropdownItem entries`);
      }
      const names = classes(node);
      if (whiteText && names.some((n) => /^card-(header|footer)$/.test(n)) && !names.some((n) => /^bg-/.test(n))) {
        problems.push(`${at} white text on the white background of a card header or footer`);
      }
      const known = new Set();
      for (const directive of checker.getDirectivesOfNode(component, node) ?? []) {
        for (const io of [...directive.inputs, ...directive.outputs]) known.add(io.bindingPropertyName);
        for (const [, name] of (directive.selector ?? '').matchAll(/\[([\w-]+)/g)) known.add(name);
      }
      const report = (what) => problems.push(
        `${at} ${what} on <${node.name ?? node.tagName}> has no directive`);
      for (const { name } of node.attributes) {
        if (!HTML.has(name) && !/^(aria|data)-/.test(name) && !known.has(name)) report(name);
      }
      for (const { name } of node.outputs) if (!known.has(name) && !EVENT.test(name)) report(`(${name})`);
    }
    const white = whiteText || (classes(node).includes('card') && classes(node).includes('text-white'));
    visit(node.children, component, file, white);
    visit(node.branches ?? node.cases ?? node.groups, component, file, white);
  }
}
for (const source of program.getTsProgram().getSourceFiles()) {
  if (source.isDeclarationFile || !source.fileName.includes('/src/app/')) continue;
  for (const node of source.statements.filter(ts.isClassDeclaration)) {
    const template = checker.getTemplate(node);
    if (template) visit(template, node, source.fileName.replace(/\.ts$/, '.html'));
  }
}

// ------------------------------------------------------------------ 5: class names and spelling
const icons = globSync(['src/assets/components/icons/*.scss', 'node_modules/pe7-icon/dist/dist/pe-icon-7-stroke.css',
  'node_modules/@fortawesome/fontawesome-free/css/all.css'])
  .map((file) => readFileSync(file, 'utf8')).join('\n');
for (const file of globSync('src/app/**/*.html')) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const [, value] of line.matchAll(/\sclass="([^"]*)"/g)) {
      const names = value.split(/\s+/);
      if (!names.includes('btn') && names.some((n) => /^btn-(outline-)?(primary|secondary|success|info|warning|danger|focus|alternate|light|dark|link)$/.test(n))) {
        problems.push(`${short(file)}:${i + 1} button color without the class btn: "${value}"`);
      }
    }
  });
}
for (const file of globSync('src/app/**/*.{html,ts}')) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const [name] of line.matchAll(/(?<![\w<\/-])(lnr|ion|pe-7s|fa)-[a-z0-9-]+/g)) {
      if (!new RegExp(`\\.${name}(?![\\w-])`).test(icons)) problems.push(`${file}:${i + 1} icon ${name} does not exist`);
    }
    for (const [word] of line.matchAll(/dolor sic\b|sit amit|opactiy/gi)) {
      problems.push(`${file}:${i + 1} misspelled: ${word}`);
    }
  });
}

console.log(`${pages.length} pages, ${links.size} links in the menus, ${elements} elements in templates`);
if (problems.length) {
  console.error(`✘ ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('✓ no problems');
