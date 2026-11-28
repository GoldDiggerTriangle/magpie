import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { listCategories } from "../../api/categories";
import { listItems } from "../../api/items";
import { AuthRequiredState } from "../../components/AuthRequiredState";
import { EmptyState } from "../../components/EmptyState";
import { CategorySelect } from "../../components/CategorySelect";
import { ItemCard } from "./ItemCard";
import { MenuPageHeader } from "../../components/MenuPage";

const statusOptions = [
  ["", "All statuses"],
  ["captured", "Captured"],
  ["needs_identification", "Needs identification"],
  ["needs_research", "Needs research"],
  ["ready_to_list", "Ready to list"],
  ["listed", "Listed"],
  ["partially_sold", "Partially sold"],
  ["sold", "Sold"],
  ["stored", "Stored"]
];

const conditionOptions = [
  ["", "All conditions"],
  ["ungraded", "Ungraded"],
  ["new", "New"],
  ["like_new", "Like new"],
  ["very_good", "Very good"],
  ["good", "Good"],
  ["acceptable", "Acceptable"],
  ["for_parts", "For parts"]
];

export function InventoryGrid() {
  const [params, setParams] = useSearchParams();
  const recordingSale = params.get("task") === "record-sale";
  const requestedPage = Number(params.get("page") || "1");
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const query = useMemo(
    () => ({
      page,
      search: params.get("search") ?? "",
      status: params.get("status") ?? "",
      category: params.get("category") ?? "",
      condition: params.get("condition") ?? "",
      has_photos: params.get("has_photos") ?? ""
    }),
    [page, params]
  );

  const items = useQuery({ queryKey: ["items", query], queryFn: () => listItems(query) });
  const categories = useQuery({ queryKey: ["categories"], queryFn: listCategories });

  function updateParam(key: string, value: string | null) {
    const next = new URLSearchParams(params);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    next.delete("page");
    setParams(next);
  }

  function changePage(nextPage: number) {
    const next = new URLSearchParams(params);
    next.set("page", String(Math.max(1, nextPage)));
    setParams(next);
  }

  return (
    <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
      <MenuPageHeader title={recordingSale ? "Record a sale: choose an item" : "Items"} purpose={recordingSale ? "Choose the item you sold." : "Find stock, then open its details."} />
      <p className="mt-4 text-sm">{items.data?.count ?? 0} items</p>
      <section aria-label="Find and filter items" className="mt-4">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <input
            className="field"
            placeholder="Search"
            value={params.get("search") ?? ""}
            onChange={(event) => updateParam("search", event.target.value)}
          />
          <select aria-label="Status" className="field" value={params.get("status") ?? ""} onChange={(event) => updateParam("status", event.target.value)}>
            {statusOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <select aria-label="Condition" className="field" value={params.get("condition") ?? ""} onChange={(event) => updateParam("condition", event.target.value)}>
            {conditionOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <CategorySelect
            categories={categories.data?.results ?? []}
            value={params.get("category")}
            onChange={(value) => updateParam("category", value)}
          />
        </div>
      </section>

      <div className="mt-6">
        {items.isLoading ? <EmptyState title="Loading inventory" /> : null}
        {items.error ? <AuthRequiredState detail="Inventory needs a Magpie session. Open the admin login, sign in, then return to Inventory." /> : null}
        {items.data && items.data.results.length === 0 ? <EmptyState title="No items found" /> : null}
        {items.data && items.data.results.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {items.data.results.map((item) => <ItemCard key={item.id} item={item} to={recordingSale ? `/inventory/${item.id}#item-sales` : undefined} />)}
          </div>
        ) : null}
      </div>

      {items.data ? (
        <div className="mt-6 flex justify-between">
          <button className="btn-secondary" disabled={!items.data.previous} onClick={() => changePage(page - 1)} type="button">
            Previous
          </button>
          <button className="btn-secondary" disabled={!items.data.next} onClick={() => changePage(page + 1)} type="button">
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}
