import { globSync, readFileSync, writeFileSync } from 'node:fs';
import ts from 'typescript';
import { toId } from '../app/groups';
import type { Field, Reference, Structure } from '../app/reference';

const ROOT = `${process.cwd()}/components/`;
const MOST_LISTED_VALUES = 5;

const config = ts.parseJsonConfigFileContent(JSON.parse(readFileSync('tsconfig.json', 'utf8')), ts.sys, process.cwd());
const paths = globSync(`${ROOT}*/*/index.tsx`).toSorted();
const program = ts.createProgram(paths, { ...config.options, noEmit: true });
const checker = program.getTypeChecker();

const words = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2');
const toTitle = (name: string) => words(name.charAt(0).toUpperCase() + name.slice(1)).replace('Automod', 'AutoMod');
const singular = (name: string) => name.replace(/ies$/, 'y').replace(/([^s])s$/, '$1');
const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();
const either = (parts: readonly string[]) => parts.join(', ').replace(/, ([^,]*)$/, ' or $1');
const code = (text: string) => `\`${oneLine(text)}\``;
const isOurs = (node: ts.Node) => node.getSourceFile().fileName.startsWith(ROOT);
const componentOf = (node: ts.Node) => node.getSourceFile().fileName.slice(ROOT.length).split('/')[1] ?? '';

interface Component {
  readonly name: string;
  readonly parameter?: ts.ParameterDeclaration;
}

function toComponents(name: string, declaration: ts.Declaration | undefined): readonly Component[] {
  if (!/^[A-Z][a-z]/.test(name) || !declaration) return [];
  if (ts.isFunctionDeclaration(declaration)) return [{ name, parameter: declaration.parameters[0] }];
  if (!ts.isVariableDeclaration(declaration) || !declaration.initializer) return [];
  const { initializer } = declaration;
  const render = ts.isCallExpression(initializer) ? initializer.arguments[0] : initializer;
  return render && (ts.isArrowFunction(render) || ts.isFunctionExpression(render)) ? [{ name, parameter: render.parameters[0] }] : [];
}

function exportedComponents(file: ts.SourceFile): readonly Component[] {
  const module = checker.getSymbolAtLocation(file);
  if (!module) return [];
  return checker.getExportsOfModule(module).flatMap((symbol) => {
    const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    const declaration = target.valueDeclaration;
    return declaration && isOurs(declaration) && componentOf(declaration) === componentOf(file) ? toComponents(symbol.name, declaration) : [];
  });
}

function defaultsOf(parameter: ts.ParameterDeclaration): ReadonlyMap<string, string> {
  if (!ts.isObjectBindingPattern(parameter.name)) return new Map();
  return new Map(parameter.name.elements.flatMap(({ name, propertyName, initializer }) => {
    if (!initializer || !(ts.isLiteralExpression(initializer) || ts.isPrefixUnaryExpression(initializer) || /^(true|false)$/.test(initializer.getText()))) return [];
    const text = ts.isStringLiteral(initializer) ? initializer.text : initializer.getText();
    return text ? [[(propertyName ?? name).getText(), text] as const] : [];
  }));
}

interface Property {
  readonly symbol: ts.Symbol;
  readonly values?: readonly string[];
  readonly condition?: string;
}

function propertiesOf(type: ts.Type): readonly Property[] {
  const members = type.isUnion() ? type.types : [type];
  const found = new Map<string, { readonly member: ts.Type; readonly symbol: ts.Symbol }[]>();
  for (const member of members) {
    for (const symbol of checker.getPropertiesOfType(member)) {
      if (symbol.declarations?.some(isOurs)) found.set(symbol.name, [...(found.get(symbol.name) ?? []), { member, symbol }]);
    }
  }
  const valuesOf = (symbol: ts.Symbol) => literalValues(checker.getTypeOfSymbol(symbol));
  const discriminant = members.length > 1 ? [...found.values()].find((all) => all.length === members.length && all.every(({ symbol }) => valuesOf(symbol)?.length === 1)) : undefined;
  return [...found.values()].flatMap((all) => {
    const [first] = all;
    if (!first) return [];
    const isPartial = discriminant !== undefined && all.length < members.length;
    const allowed = isPartial ? discriminant.filter(({ member }) => all.some((one) => one.member === member)).flatMap(({ symbol }) => valuesOf(symbol) ?? []) : [];
    const isOptional = ({ symbol }: { readonly symbol: ts.Symbol }) => Boolean(symbol.flags & ts.SymbolFlags.Optional);
    const required = !isPartial && discriminant && all.some(isOptional) ? all.filter((one) => !isOptional(one)).flatMap(({ member }) => discriminant.filter((one) => one.member === member)).flatMap(({ symbol }) => valuesOf(symbol) ?? []) : [];
    return [{
      symbol: (all.find(isOptional) ?? first).symbol,
      ...(all === discriminant && { values: [...new Set(all.flatMap(({ symbol }) => valuesOf(symbol) ?? []))] }),
      ...(isPartial && { condition: `Only when \`${discriminant[0]?.symbol.name}\` is ${either(allowed.map(code))}` }),
      ...(required.length > 0 && { condition: `Required when \`${discriminant?.[0]?.symbol.name}\` is ${either(required.map(code))}` }),
    }];
  });
}

function omittedOf(nodes: ReadonlySet<ts.Node>): readonly string[] {
  return [...nodes].flatMap((node) => {
    if (!ts.isTypeReferenceNode(node) && !ts.isExpressionWithTypeArguments(node)) return [];
    const name = (ts.isTypeReferenceNode(node) ? node.typeName : node.expression).getText();
    const keys = node.typeArguments?.[1];
    return name === 'Omit' && keys ? literalValues(checker.getTypeFromTypeNode(keys)) ?? [] : [];
  });
}

function elementOf(node: ts.Node | undefined, seen = new Set<ts.Node>()): string | undefined {
  if (!node || seen.has(node)) return undefined;
  seen.add(node);
  if (ts.isTypeReferenceNode(node) || ts.isExpressionWithTypeArguments(node)) {
    const name = (ts.isTypeReferenceNode(node) ? node.typeName : node.expression).getText();
    const [argument] = node.typeArguments ?? [];
    if (name === 'ComponentProps' && argument && ts.isLiteralTypeNode(argument)) return argument.getText().slice(1, -1);
    if (name === 'Pick') return undefined;
    const target = checker.getSymbolAtLocation(ts.isTypeReferenceNode(node) ? node.typeName : node.expression);
    const symbol = target && target.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(target) : target;
    for (const declaration of symbol?.declarations?.filter(isOurs) ?? []) {
      const element = elementOf(declaration, seen);
      if (element) return element;
    }
    return elementOf(argument, seen);
  }
  if (ts.isInterfaceDeclaration(node)) return node.heritageClauses?.flatMap(({ types }) => types).map((type) => elementOf(type, seen)).find(Boolean);
  if (ts.isTypeAliasDeclaration(node)) return elementOf(node.type, seen);
  if (ts.isIntersectionTypeNode(node) || ts.isUnionTypeNode(node)) return node.types.map((type) => elementOf(type, seen)).find(Boolean);
  return undefined;
}

const kindOf = (type: ts.Type) => ((type.isUnion() ? type.types : [type]).some((member) => member.isNumberLiteral()) ? 'number' : 'string');

function literalValues(type: ts.Type, source?: ts.SourceFile): readonly string[] | undefined {
  const members = (type.isUnion() ? type.types : [type]).filter(({ flags }) => !(flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)));
  const values = members.flatMap((member) => (member.isStringLiteral() || member.isNumberLiteral() ? [String(member.value)] : []));
  if (values.length === 0 || values.length !== members.length) return undefined;
  if (!source) return values;
  const position = (value: string) => source.text.search(new RegExp(`'${RegExp.escape(value)}'|(?<![\\w-])${RegExp.escape(value)}:`)) >>> 0;
  return values.toSorted((a, b) => position(a) - position(b));
}

const PLAIN: Readonly<Record<string, string>> = { ReactNode: 'React node', ReactElement: 'React element', CSSProperties: 'CSS properties', ComponentType: 'React component', IconName: '[icon name](/components/icon)', MouseEventHandler: '`(event) => void`' };

function isPlain(node: ts.TypeNode | undefined): boolean {
  if (!node) return false;
  if (ts.isUnionTypeNode(node)) return node.types.some(isPlain);
  return ts.isTypeReferenceNode(node) && node.typeName.getText() in PLAIN;
}

class Page {
  readonly structures: Structure[] = [];
  readonly titles = new Map<ts.Node, string>();

  /** `others` holds the tables of every page, to link to in place of repeating them. */
  constructor(readonly component: string, file: ts.SourceFile, readonly others: ReadonlyMap<string, ReadonlyMap<ts.Node, string>>) {
    for (const { name, parameter } of exportedComponents(file)) {
      if (!parameter) {
        this.structures.push({ title: `${toTitle(name)} Structure`, component: name, fields: [] });
        continue;
      }
      const type = parameter.type ? checker.getTypeFromTypeNode(parameter.type) : checker.getTypeAtLocation(parameter);
      const seen = new Set<ts.Node>();
      const element = elementOf(parameter.type, seen);
      this.#add(`${toTitle(name)} Structure`, type, defaultsOf(parameter), element, name, omittedOf(seen));
    }
    for (const node of file.statements) {
      if (ts.isInterfaceDeclaration(node) && [...others].some(([name, titles]) => name !== component && titles.has(node))) this.#link(node, toTitle(node.name.text.replace(/Props$/, '')), false);
    }
  }

  #add(title: string, type: ts.Type, defaults: ReadonlyMap<string, string> = new Map(), element?: string, component?: string, omitted: readonly string[] = []) {
    const structure: { -readonly [Key in keyof Structure]: Structure[Key] } = { title, fields: [], ...(element && { element }), ...(component && { component }) };
    this.structures.push(structure);
    const owner = title.replace(/ Structure$/, '');
    structure.fields = propertiesOf(type).map((property) => this.#field(property, owner, defaults.get(property.symbol.name)));
    const without = omitted.filter((name) => !checker.getPropertyOfType(type, name));
    if (without.length > 0) structure.without = without;
  }

  #field({ symbol, values: allValues, condition }: Property, owner: string, defaultValue: string | undefined): Field {
    const declaration = symbol.declarations?.find(isOurs);
    const isOptional = Boolean(symbol.flags & ts.SymbolFlags.Optional) || (declaration && ts.isPropertySignature(declaration) && Boolean(declaration.questionToken));
    const node = declaration && ts.isPropertySignature(declaration) ? declaration.type : undefined;
    const type = checker.getTypeOfSymbol(symbol);
    const isNamed = isPlain(node);
    const values = isNamed ? undefined : allValues ?? literalValues(type, declaration?.getSourceFile());
    return {
      name: `${symbol.name}${isOptional || defaultValue !== undefined ? '?' : ''}`,
      type: values && values.length > MOST_LISTED_VALUES ? kindOf(type) : allValues ? either(allValues.map(code)) : declaration && ts.isMethodSignature(declaration) ? 'function' : this.#describe(node, `${owner} ${toTitle(symbol.name)}`, type),
      description: oneLine(ts.displayPartsToString(symbol.getDocumentationComment(checker))),
      ...(defaultValue !== undefined && { default: defaultValue }),
      ...(condition && { condition }),
      ...(values && values.length > MOST_LISTED_VALUES && { values }),
    };
  }

  #describe(node: ts.TypeNode | undefined, name: string, type?: ts.Type, isPlural = false): string {
    if (!node) return code(type ? checker.typeToString(type) : 'unknown');
    if (ts.isParenthesizedTypeNode(node)) return this.#describe(node.type, name, type, isPlural);
    if (ts.isTypeOperatorNode(node) && node.operator === ts.SyntaxKind.ReadonlyKeyword) return this.#describe(node.type, name, type, isPlural);
    if (ts.isArrayTypeNode(node)) return `array of ${this.#describe(node.elementType, singular(name), undefined, true)}`;
    if (ts.isTupleTypeNode(node)) return code(node.getText().replaceAll('readonly ', ''));
    if (ts.isFunctionTypeNode(node)) return code(node.getText().replaceAll('readonly ', ''));
    if (ts.isTypeLiteralNode(node)) return this.#link(node, name, isPlural);
    const isNamed = isPlain(node);
    const values = isNamed ? undefined : literalValues(checker.getTypeFromTypeNode(node), node.getSourceFile());
    if (values) return values.length > MOST_LISTED_VALUES ? kindOf(checker.getTypeFromTypeNode(node)) : either(values.map(code));
    if (ts.isUnionTypeNode(node)) {
      const parts = node.types.filter((part) => !/^(undefined|null)$/.test(part.getText())).map((part) => this.#describe(part, name, undefined, isPlural));
      return either([...new Set(parts.flatMap((part) => (/^`[^`]+`(?:(?:, | or )`[^`]+`)*$/.test(part) ? part.split(/, | or /) : [part])))]);
    }
    if (ts.isIndexedAccessTypeNode(node) && ts.isLiteralTypeNode(node.indexType)) {
      const target = checker.getPropertyOfType(checker.getTypeFromTypeNode(node.objectType), node.indexType.getText().slice(1, -1));
      const declaration = target?.declarations?.[0];
      if (declaration && ts.isPropertySignature(declaration) && declaration.type) return this.#describe(declaration.type, name, undefined, isPlural);
    }
    if (ts.isTypeReferenceNode(node)) return this.#reference(node, name, isPlural);
    const text = node.getText();
    return /^[a-z]+$/.test(text) ? (isPlural && /^(string|number|boolean)$/.test(text) ? `${text}s` : text) : code(text);
  }

  #reference(node: ts.TypeReferenceNode, name: string, isPlural: boolean): string {
    const text = node.typeName.getText();
    const [argument] = node.typeArguments ?? [];
    if (/^(ReadonlyArray|Array|Iterable)$/.test(text) && argument) return `array of ${this.#describe(argument, singular(name), undefined, true)}`;
    if (text === 'Readonly' && argument) return this.#describe(argument, name, undefined, isPlural);
    if (/^(Pick|Omit|Partial)$/.test(text) && propertiesOf(checker.getTypeFromTypeNode(node)).length > 0) return this.#link(node, name, isPlural);
    const plain = PLAIN[text];
    if (plain) return isPlural ? plain.replace(/(\w)(\]|$)/, '$1s$2') : plain;
    const local = checker.getSymbolAtLocation(node.typeName);
    const symbol = local && local.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(local) : local;
    const declaration = symbol?.declarations?.find(isOurs);
    if (!declaration) {
      const alias = checker.getTypeFromTypeNode(node);
      return alias.flags & (ts.TypeFlags.String | ts.TypeFlags.Number | ts.TypeFlags.Boolean) ? checker.typeToString(alias) : code(node.getText());
    }
    if (ts.isTypeAliasDeclaration(declaration) && !isObject(declaration.type)) return this.#describe(declaration.type, toTitle(text), undefined, isPlural);
    if (ts.isInterfaceDeclaration(declaration) || ts.isTypeAliasDeclaration(declaration)) return this.#link(declaration, toTitle(text.replace(/Props$/, '')), isPlural);
    return code(node.getText());
  }

  #link(node: ts.Node, name: string, isPlural: boolean): string {
    const component = componentOf(node);
    const noun = isPlural ? 'objects' : 'object';
    const known = this.titles.get(node);
    const title = known ?? `${name} Structure`;
    const isHere = component === this.component;
    const label = title.replace(/ Structure( \d+)?$/, '').toLowerCase();
    const other = isHere ? undefined : this.others.get(component)?.get(node);
    if (other) return `[${label}](/components/${component}#${toId(other)}) ${noun}`;
    if (!known) {
      this.titles.set(node, title);
      if (!this.structures.some((structure) => structure.title === title)) this.#add(title, ts.isTypeNode(node) ? checker.getTypeFromTypeNode(node) : checker.getTypeAtLocation(node));
    }
    return `[${label}](#${toId(title)}) ${noun}`;
  }
}

function isObject(node: ts.TypeNode): boolean {
  if (ts.isTypeLiteralNode(node)) return true;
  if (ts.isIntersectionTypeNode(node)) return true;
  if (ts.isUnionTypeNode(node)) return node.types.every((part) => ts.isTypeLiteralNode(part) || (ts.isTypeReferenceNode(part) && !literalValues(checker.getTypeFromTypeNode(part)) && checker.getPropertiesOfType(checker.getTypeFromTypeNode(part)).length > 0 && checker.getTypeFromTypeNode(part).flags & ts.TypeFlags.Object));
  return ts.isTypeReferenceNode(node) && /^(Omit|Pick|Partial|Extract|Exclude)$/.test(node.typeName.getText()) && !literalValues(checker.getTypeFromTypeNode(node));
}

type Tables = ReadonlyMap<string, ReadonlyMap<ts.Node, string>>;

function buildPages(others: Tables): readonly Page[] {
  return paths.flatMap((path) => {
    const file = program.getSourceFile(path);
    return file ? [new Page(path.split('/').at(-2) ?? '', file, others)] : [];
  });
}

const toTables = (pages: readonly Page[]): Tables => new Map(pages.map(({ component, titles }) => [component, titles]));

// At first every page has a table for all it uses. Then the page an object comes from gets one, and the others link to it.
const homes = toTables(buildPages(toTables(buildPages(new Map()))));
const reference: Reference = Object.fromEntries(buildPages(homes).map(({ component, structures }) => [component, structures]));
writeFileSync('app/reference.json', `${JSON.stringify(reference, null, 2)}\n`);
