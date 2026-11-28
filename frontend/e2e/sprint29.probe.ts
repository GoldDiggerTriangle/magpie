import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import type { Plugin } from "vite";

export interface AuditControl { screen: string; source: string; line: number; column: number; tag: string; component: string }
const root = fileURLToPath(new URL("../../", import.meta.url)).replace(/\\/g, "/");
const original = JSON.parse(readFileSync(root + "docs/evidence/sprint29/phase0/source-inventory.json", "utf8"));
const counters: Record<string, number> = {};
export const auditControls: Array<AuditControl & { id: string }> = original.controls.map((row: AuditControl) => ({ ...row, id: `S29-${row.screen.toUpperCase()}-${String(counters[row.screen] = (counters[row.screen] || 0) + 1).padStart(3, "0")}` }));

// Test-only DOM probes connect every original source site to its real rendered
// control, including repeated rows and aliases for composite/native pickers.
export function sprint29Probe(): Plugin {
  return { name: "sprint29-inventory-probe", enforce: "pre", transform(code, id) {
    const name = id.split("?")[0].replace(/\\/g, "/");
    const relative = name.startsWith(root) ? name.slice(root.length) : "";
    const rows = auditControls.filter(row => row.source === relative);
    if (!rows.length) return;
    const file = ts.createSourceFile(name, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const groups = new Map<string, Array<ts.JsxOpeningLikeElement>>();
    function walk(node: ts.Node) {
      if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
        const opening = ts.isJsxElement(node) ? node.openingElement : node;
        let owner: ts.Node | undefined = node;
        while (owner && !ts.isFunctionDeclaration(owner)) owner = owner.parent;
        const key = `${owner && ts.isFunctionDeclaration(owner) ? owner.name?.text : ""}:${opening.tagName.getText(file)}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(opening);
      }
      ts.forEachChild(node, walk);
    }
    walk(file);
    const changes: Array<{ at: number; value: string }> = [];
    const keys = [...new Set(rows.map(row => `${row.component}:${row.tag}`))];
    for (const key of keys) {
      const baseline = rows.filter(row => `${row.component}:${row.tag}` === key);
      if (["CategorySelect", "LocationSelect"].includes(baseline[0].tag)) continue;
      const sites = [...new Set(baseline.map(row => `${row.line}:${row.column}`))];
      const current = groups.get(key) || [];
      if (sites.length !== current.length) throw new Error(`Inventory site count changed without a disposition: ${relative} ${key}`);
      sites.forEach((site, index) => {
        const ids = baseline.filter(row => `${row.line}:${row.column}` === site).map(row => row.id);
        if (relative.endsWith("/CategorySelect.tsx") || relative.endsWith("/LocationSelect.tsx")) ids.push(...auditControls.filter(row => row.tag === (relative.endsWith("/CategorySelect.tsx") ? "CategorySelect" : "LocationSelect")).map(row => row.id));
        const node = current[index];
        changes.push({ at: node.end - (ts.isJsxSelfClosingElement(node) ? 2 : 1), value: ` data-s29-controls="${ids.join(" ")}"` });
      });
    }
    let result = code;
    for (const change of changes.sort((a, b) => b.at - a.at)) result = result.slice(0, change.at) + change.value + result.slice(change.at);
    return { code: result, map: null };
  } };
}
