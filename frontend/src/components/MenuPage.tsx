import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export function MenuPageHeader({ title, purpose, children }: { title: string; purpose: string; children?: ReactNode }) {
  return <header className="menu-page-header"><div className="min-w-0"><h1 className="page-title">{title}</h1><p>{purpose}</p></div>{children ? <div className="menu-page-header-actions">{children}</div> : null}</header>;
}

export interface MenuTab { id: string; label: string; anchors?: readonly string[] }
export const profitTabs: readonly MenuTab[] = [
  { id: "ledger", label: "Ledger", anchors: ["profit-summary", "cash-lock"] },
  { id: "charts", label: "Charts & trends", anchors: ["charts-trends", "pnl", "estimate-vs-actual", "revenue", "by-category", "sell-through", "aging", "listing-opportunities"] },
  { id: "export", label: "Accountant export", anchors: ["fy-export"] },
];
export const settingsTabs: readonly MenuTab[] = [
  { id: "ebay-connection", label: "eBay connection", anchors: ["ebay-connect"] },
  { id: "connection-health", label: "Connection health" },
  { id: "listing-defaults", label: "Listing defaults" },
  { id: "publishing-recovery", label: "Publishing recovery", anchors: ["publish-recovery"] },
  { id: "fees-profit", label: "Fees & profit engine" },
  { id: "ai-provider", label: "AI provider" },
  { id: "order-triage", label: "Order triage" },
  { id: "audit-log", label: "Audit log" },
];

export function useMenuTabs(tabs: readonly MenuTab[]) {
  const location = useLocation(), navigate = useNavigate();
  let anchor = location.hash.slice(1);
  try { anchor = decodeURIComponent(anchor); } catch { /* Invalid external fragment: keep the URL tab. */ }
  const requested = new URLSearchParams(location.search).get("tab");
  const active = tabs.find(tab => tab.id === anchor || tab.anchors?.includes(anchor))?.id
    ?? tabs.find(tab => tab.id === requested)?.id ?? tabs[0].id;
  useEffect(() => {
    if (!requested || requested === active) return;
    const search = new URLSearchParams(location.search);
    search.set("tab", active);
    navigate({ search: search.toString(), hash: location.hash }, { replace: true });
  }, [requested, active, location.search, location.hash, navigate]);
  useLayoutEffect(() => {
    if (!anchor) return;
    let frame = 0;
    const reveal = () => {
      const target = document.getElementById(anchor);
      if (!target || target.closest("[hidden]")) return false;
      target.scrollIntoView?.({ block: "start" });
      return true;
    };
    // A deep-linked section may arrive after its local query finishes loading.
    const observer = new MutationObserver(() => { if (reveal()) observer.disconnect(); });
    frame = requestAnimationFrame(() => { if (!reveal()) observer.observe(document.body, { subtree: true, childList: true }); });
    const timeout = window.setTimeout(() => observer.disconnect(), 5000);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); clearTimeout(timeout); };
  }, [active, anchor]);
  const select = (id: string) => {
    const search = new URLSearchParams(location.search);
    search.set("tab", id);
    navigate({ search: search.toString(), hash: "" });
  };
  return { active, select };
}

export function MenuTabs({ id, tabs, active, onSelect }: { id: string; tabs: readonly MenuTab[]; active: string; onSelect: (id: string) => void }) {
  const strip = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState({ left: false, right: false });
  useEffect(() => {
    const element = strip.current;
    if (!element) return;
    const update = () => setOverflow({ left: element.scrollLeft > 1, right: element.scrollLeft + element.clientWidth < element.scrollWidth - 1 });
    update();
    element.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(element);
    return () => { element.removeEventListener("scroll", update); window.removeEventListener("resize", update); observer?.disconnect(); };
  }, []);
  useLayoutEffect(() => {
    const element = strip.current, button = document.getElementById(`${id}-tab-${active}`);
    if (!element || !button) return;
    const reveal = () => {
      const bounds = element.getBoundingClientRect(), selected = button.getBoundingClientRect();
      if (selected.left < bounds.left) element.scrollLeft -= bounds.left - selected.left;
      else if (selected.right > bounds.right) element.scrollLeft += selected.right - bounds.right;
    };
    reveal();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(reveal);
    observer?.observe(element);
    observer?.observe(button);
    window.addEventListener("resize", reveal);
    return () => { observer?.disconnect(); window.removeEventListener("resize", reveal); };
  }, [active, id, overflow.left || overflow.right]);
  return <div className="menu-tabs-shell">
    {overflow.left || overflow.right ? <button className="btn-secondary menu-tab-scroll" type="button" title="Scroll sections left" aria-label="Scroll sections left" disabled={!overflow.left} onClick={() => strip.current?.scrollBy({ left: -220, behavior: "smooth" })}><ChevronLeft size={20} /></button> : null}
    <div ref={strip} className="menu-tabs" role="tablist" aria-label={`${id} sections`} onKeyDown={event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const index = tabs.findIndex(tab => tab.id === active);
      const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      onSelect(tabs[next].id);
      document.getElementById(`${id}-tab-${tabs[next].id}`)?.focus();
    }}>
      {tabs.map(tab => <button key={tab.id} id={`${id}-tab-${tab.id}`} role="tab" type="button" aria-selected={active === tab.id} aria-controls={`${id}-panel-${tab.id}`} tabIndex={active === tab.id ? 0 : -1} onClick={() => onSelect(tab.id)}>{tab.label}</button>)}
    </div>
    {overflow.left || overflow.right ? <button className="btn-secondary menu-tab-scroll" type="button" title="Scroll sections right" aria-label="Scroll sections right" disabled={!overflow.right} onClick={() => strip.current?.scrollBy({ left: 220, behavior: "smooth" })}><ChevronRight size={20} /></button> : null}
  </div>;
}

export function MenuTabPanel({ page, tab, active, children }: { page: string; tab: string; active: string; children: ReactNode }) {
  return <div id={`${page}-panel-${tab}`} role="tabpanel" aria-labelledby={`${page}-tab-${tab}`} className="menu-tab-panel" hidden={active !== tab}><div id={tab} className="menu-panel-content">{children}</div></div>;
}
