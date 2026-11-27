"use client";

import { ArrowDown, ArrowUp, Eye, GripVertical, ImageIcon, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type DragEvent } from "react";
import type { AdminToastInput } from "@/components/admin-toast";
import type { AdminDataSource } from "@/lib/admin-data/types";
import type { BakeCatalogItem } from "@/lib/catalog/types";
import { isDataImageSrc } from "@/lib/images";
import { updateCatalogItem } from "@/lib/catalog/catalog";

type AdminCatalogEditorProps = {
  dataSource: AdminDataSource;
  defaultItems: BakeCatalogItem[];
  title?: string;
  description?: string;
  onNotify?: (toast: AdminToastInput) => void;
};

type CatalogSort = "catalog" | "name-asc" | "name-desc" | "category" | "visibility";

const catalogSortOptions: Record<CatalogSort, string> = {
  catalog: "Catalog order",
  "name-asc": "Name (A–Z)",
  "name-desc": "Name (Z–A)",
  category: "Category (A–Z)",
  visibility: "Visibility (visible first)"
};

const catalogCollator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

function sortCatalog(items: BakeCatalogItem[], sort: CatalogSort) {
  if (sort === "catalog") return items;

  return [...items].sort((first, second) => {
    const byName = catalogCollator.compare(first.name, second.name);
    switch (sort) {
      case "name-asc":
        return byName;
      case "name-desc":
        return -byName;
      case "category":
        return catalogCollator.compare(first.category, second.category) || byName;
      case "visibility":
        return Number(second.isActive) - Number(first.isActive) || byName;
    }
  });
}

export function AdminCatalogEditor({
  dataSource,
  defaultItems,
  title = "Menu and catalog",
  description = "Add, update, feature, or hide the regular bakery items shown in the menu preview.",
  onNotify
}: AdminCatalogEditorProps) {
  const [items, setItems] = useState<BakeCatalogItem[]>(defaultItems);
  const [selectedItem, setSelectedItem] = useState<BakeCatalogItem | null>(null);
  const [pageSize, setPageSize] = useState(10);
  const [sort, setSort] = useState<CatalogSort>("catalog");
  const [requestedPage, setRequestedPage] = useState(1);
  const [busy, setBusy] = useState(false);
  const [orderDraft, setOrderDraft] = useState<BakeCatalogItem[]>([]);
  const [orderError, setOrderError] = useState("");
  const draggedItem = useRef<number | null>(null);
  const [dropTarget, setDropTarget] = useState<number | null>(null);
  const orderRef = useRef<HTMLDialogElement>(null);
  const editorRef = useRef<HTMLDialogElement>(null);
  const previewRef = useRef<HTMLDialogElement>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const [categoryToDelete, setCategoryToDelete] = useState("");
  const [status, setStatus] = useState("Ready");
  const [draftPhoto, setDraftPhoto] = useState<{ file: File; url: string } | null>(null);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<BakeCatalogItem | null>(null);

  const isAdding = selectedItem?.id === "";
  const imageSrc = draftPhoto?.url ?? selectedItem?.image.trim() ?? "";
  const canPreviewImage = Boolean(
    imageSrc && imageSrc !== failedImage &&
    (draftPhoto || imageSrc.startsWith("/") || /^https?:\/\//i.test(imageSrc) || isDataImageSrc(imageSrc))
  );

  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(requestedPage, pageCount);
  const offset = (page - 1) * pageSize;
  const pageItems = sortCatalog(items, sort).slice(offset, offset + pageSize);

  function openOrderEditor() {
    setOrderDraft(items);
    setOrderError("");
    orderRef.current?.showModal();
  }

  function moveItem(from: number, to: number) {
    setOrderDraft((current) => {
      const next = [...current];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  }

  function clearDrag() {
    draggedItem.current = null;
    setDropTarget(null);
  }

  function getDropTarget(event: DragEvent<HTMLLIElement>, index: number) {
    const row = event.currentTarget.getBoundingClientRect();
    return event.clientY < row.top + row.height / 2 ? index : index + 1;
  }

  function dropItem(event: DragEvent<HTMLLIElement>, index: number) {
    const from = draggedItem.current;
    if (from === null) return;

    event.preventDefault();
    const target = getDropTarget(event, index);
    const to = target > from ? target - 1 : target;
    if (from !== to) moveItem(from, to);
    clearDrag();
  }

  async function saveOrder() {
    setBusy(true);
    setOrderError("");
    try {
      const updated = await dataSource.catalog.reorder(orderDraft.map((item) => item.id));
      setItems(updated);
      setSort("catalog");
      setRequestedPage(1);
      setStatus("Order saved");
      orderRef.current?.close();
      onNotify?.({ tone: "success", title: "What We Bake order saved" });
    } catch (error) {
      setOrderError(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  function openEditor(item: BakeCatalogItem) {
    setSelectedItem(item);
    setFailedImage(null);
    setStatus("Ready");
    editorRef.current?.showModal();
  }

  function closeEditor() {
    editorRef.current?.close();
    setSelectedItem(null);
    setDraftPhoto(null);
    setPreviewItem(null);
  }

  function cancelEditor() {
    closeEditor();
    setStatus("Ready");
  }

  useEffect(() => {
    let isCurrent = true;

    async function loadCatalog() {
      const [loadedItems, loadedCategories] = await Promise.all([dataSource.catalog.list(), dataSource.categories.list()]);
      if (!isCurrent) return;
      setItems(loadedItems);
      setCategories(loadedCategories);
    }

    loadCatalog().catch(() => {
      if (isCurrent) {
        setStatus("Could not load catalog");
        onNotify?.({ tone: "error", title: "Catalog could not load" });
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [dataSource, onNotify]);

  useEffect(() => {
    return () => {
      if (draftPhoto) URL.revokeObjectURL(draftPhoto.url);
    };
  }, [draftPhoto]);

  function changeItem(id: string, patch: Partial<BakeCatalogItem>) {
    setSelectedItem((current) => current?.id === id ? { ...current, ...patch } : current);
    setStatus("Unsaved changes");
  }

  async function saveItem(item: BakeCatalogItem) {
    const name = item.name.trim();
    if (isAdding && !name) {
      setStatus("Enter an item name before saving.");
      return;
    }

    setBusy(true);
    setStatus("Saving...");
    try {
      if (isAdding) {
        const { image: originalImage, ...fields } = item;
        let image = originalImage.trim();
        if (draftPhoto) {
          image = (await dataSource.assets.upload(draftPhoto.file)).url;
          setSelectedItem({ ...item, image });
          setDraftPhoto(null);
        }
        const created = await dataSource.catalog.create({ ...fields, name, ...(image && { image }) });
        const nextItems = [...items, created];
        const createdIndex = sortCatalog(nextItems, sort).findIndex((entry) => entry.id === created.id);
        setItems(nextItems);
        setRequestedPage(Math.floor(createdIndex / pageSize) + 1);
        onNotify?.({ tone: "success", title: "Item added", message: `${created.name} was added to the catalog.` });
      } else {
        const updated = await dataSource.catalog.update(item.id, item);
        setItems((current) => updateCatalogItem(current, item.id, updated));
        onNotify?.({ tone: "success", title: "Item saved", message: `${updated.name} is updated.` });
      }
      setStatus("Saved");
      closeEditor();
    } catch (error) {
      setStatus("Could not save item");
      onNotify?.({ tone: "error", title: "Item was not saved", message: getErrorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  function addItem() {
    openEditor({
      id: "",
      name: "",
      description: "",
      category: categories[0] ?? "Bakery",
      image: "",
      price: "",
      isActive: true,
      isFeatured: false,
      isTypicallyAvailable: false,
      showPrice: false
    });
  }

  async function addCategory() {
    const category = newCategory.trim();
    if (!category || categories.includes(category)) return;
    setStatus("Saving...");
    try {
      const nextCategories = await dataSource.categories.create(category);
      setCategories(nextCategories);
      setCategoryToDelete(category);
      setNewCategory("");
      setStatus("Saved");
      onNotify?.({ tone: "success", title: "Category added", message: `${category} is available in the category menu.` });
    } catch (error) {
      setStatus("Could not add category");
      onNotify?.({ tone: "error", title: "Category was not added", message: getErrorMessage(error) });
    }
  }

  async function deleteCategory() {
    if (!categoryToDelete) return;
    const isInUse = items.some((item) => item.category === categoryToDelete);
    if (isInUse) {
      onNotify?.({ tone: "error", title: "Category is still in use", message: "Move items out of this category before deleting it." });
      return;
    }
    const deletedCategory = categoryToDelete;
    setStatus("Saving...");
    try {
      const nextCategories = await dataSource.categories.delete(deletedCategory);
      setCategories(nextCategories);
      setCategoryToDelete("");
      setStatus("Saved");
      onNotify?.({ tone: "success", title: "Category deleted", message: `${deletedCategory} was removed.` });
    } catch (error) {
      setStatus("Could not delete category");
      onNotify?.({ tone: "error", title: "Category was not deleted", message: getErrorMessage(error) });
    }
  }

  async function removeItem(id: string) {
    setBusy(true);
    const itemName = items.find((item) => item.id === id)?.name ?? "Item";
    setStatus("Saving...");
    try {
      await dataSource.catalog.delete(id);
      setItems((current) => current.filter((item) => item.id !== id));
      setRequestedPage(Math.min(page, Math.max(1, Math.ceil((items.length - 1) / pageSize))));
      if (selectedItem?.id === id) closeEditor();
      setStatus("Saved");
      onNotify?.({ tone: "success", title: "Item deleted", message: `${itemName} was removed from the catalog.` });
    } catch (error) {
      setStatus("Could not delete item");
      onNotify?.({ tone: "error", title: "Item was not deleted", message: getErrorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  async function uploadImage(file: File, itemId: string) {
    setBusy(true);
    setStatus("Saving image...");
    try {
      const asset = await dataSource.assets.upload(file);
      changeItem(itemId, { image: asset.url });
      setStatus("Image ready. Save item to publish.");
      onNotify?.({ tone: "success", title: "Image uploaded", message: "Save the item to publish the new image." });
    } catch (error) {
      setStatus("Could not upload image");
      onNotify?.({ tone: "error", title: "Image was not uploaded", message: getErrorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-8">
      <div className="rounded-[2rem] border border-rust/15 bg-white p-5 shadow-soft">
        <h2 className="font-serif text-3xl text-espresso">{title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-espresso/68">{description}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={addItem}
            disabled={busy}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-black text-espresso"
          >
            <Plus aria-hidden size={17} />
            Add item
          </button>
          <button
            type="button"
            onClick={openOrderEditor}
            disabled={busy || items.length < 2}
            className="min-h-11 rounded-full border border-espresso/15 px-5 text-sm font-black text-espresso disabled:opacity-45"
          >
            Reorder What We Bake
          </button>
          <p className="self-center text-sm font-bold text-sage">{status}</p>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="grid gap-5">
          <div className="rounded-[1.5rem] border border-espresso/10 bg-white p-4 shadow-soft">
            <h3 className="font-serif text-2xl text-espresso">Categories</h3>
            <p className="mt-1 text-sm font-semibold text-espresso/60">
              Categories keep the menu organized. Delete is available only for categories no item is using.
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
              <input
                value={newCategory}
                onChange={(event) => setNewCategory(event.target.value)}
                placeholder="Add a category"
                className="rounded-xl border border-espresso/12 px-3 py-2 text-sm font-semibold text-espresso"
              />
              <button
                type="button"
                onClick={addCategory}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-gold px-4 text-sm font-black text-espresso"
              >
                <Plus aria-hidden size={16} />
                Add category
              </button>
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto]">
              <select
                value={categoryToDelete}
                onChange={(event) => setCategoryToDelete(event.target.value)}
                className="rounded-xl border border-espresso/12 px-3 py-2 text-sm font-semibold text-espresso"
              >
                <option value="">Choose unused category to delete</option>
                {categories.map((category) => {
                  const inUse = items.some((item) => item.category === category);

                  return (
                    <option key={category} value={category} disabled={inUse}>
                      {category}
                      {inUse ? " (in use)" : ""}
                    </option>
                  );
                })}
              </select>
              <button
                type="button"
                onClick={deleteCategory}
                disabled={!categoryToDelete || items.some((item) => item.category === categoryToDelete)}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-rust/20 bg-rust/8 px-4 text-sm font-black text-rust disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Trash2 aria-hidden size={16} />
                Delete category
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-espresso/10 bg-white shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-espresso/10 p-4">
              <h3 className="font-serif text-2xl text-espresso">All items</h3>
              <label className="flex items-center gap-2 text-sm font-semibold text-espresso">
                Sort by
                <select
                  value={sort}
                  disabled={busy}
                  onChange={(event) => {
                    setSort(event.target.value as CatalogSort);
                    setRequestedPage(1);
                  }}
                  className="rounded-lg border border-espresso/15 bg-white px-2 py-2"
                >
                  {Object.entries(catalogSortOptions).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead className="bg-cream/70 text-xs font-black uppercase tracking-[0.12em] text-rust">
                  <tr>
                    <th className="px-4 py-3">Item</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Homepage</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-espresso/8 text-sm">
                  {pageItems.length === 0 && (
                    <tr><td colSpan={6} className="px-4 py-6 text-espresso/60">No catalog items yet.</td></tr>
                  )}
                  {pageItems.map((item) => (
                    <tr key={item.id} className="bg-white">
                      <td className="px-4 py-3">
                        <div className="font-black text-espresso">{item.name}</div>
                        <div className="mt-1 max-w-xs truncate text-xs font-semibold text-espresso/55">{item.note || item.description}</div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-espresso/70">{item.category}</td>
                      <td className="px-4 py-3 font-hand text-xl font-bold text-rust">{item.showPrice ? item.price || "No price" : "Hidden"}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-3 py-1 text-xs font-black ${item.isActive ? "bg-sage/12 text-sage" : "bg-rust/10 text-rust"}`}>
                          {item.isActive ? "Visible" : "Hidden"}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-espresso/70">{item.isFeatured ? "Featured" : "No"}</td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEditor(item)}
                            disabled={busy}
                            className="inline-flex size-10 items-center justify-center rounded-full border border-espresso/15 bg-white text-espresso hover:border-rust/30 hover:text-rust"
                            aria-label={`Edit ${item.name}`}
                            title={`Edit ${item.name}`}
                          >
                            <Pencil aria-hidden size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            disabled={busy}
                            className="inline-flex size-10 items-center justify-center rounded-full border border-rust/20 bg-rust/8 text-rust hover:bg-rust/12"
                            aria-label={`Delete ${item.name}`}
                            title={`Delete ${item.name}`}
                          >
                            <Trash2 aria-hidden size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <nav aria-label="Catalog pagination" className="flex flex-wrap items-center justify-between gap-3 border-t border-espresso/10 p-4 text-sm font-semibold text-espresso">
              <label className="flex items-center gap-2">
                Items per page
                <select
                  value={pageSize}
                  disabled={busy}
                  onChange={(event) => {
                    setPageSize(Number(event.target.value));
                    setRequestedPage(1);
                  }}
                  className="rounded-lg border border-espresso/15 bg-white px-2 py-2"
                >
                  {[10, 20, 40, 80].map((size) => <option key={size} value={size}>{size}</option>)}
                </select>
              </label>
              <span role="status">{items.length ? `${offset + 1}–${offset + pageItems.length} of ${items.length}` : "0 items"}</span>
              <div className="flex items-center gap-2">
                <button type="button" disabled={busy || page === 1} onClick={() => setRequestedPage(page - 1)} className="min-h-10 rounded-full border border-espresso/15 px-3 disabled:opacity-45">Previous</button>
                <span>Page {page} of {pageCount}</span>
                <button type="button" disabled={busy || page === pageCount} onClick={() => setRequestedPage(page + 1)} className="min-h-10 rounded-full border border-espresso/15 px-3 disabled:opacity-45">Next</button>
              </div>
            </nav>
          </div>
        </div>
      </div>

      <dialog
        ref={orderRef}
        onClose={clearDrag}
        aria-labelledby="catalog-order-title"
        onCancel={(event) => { if (busy) event.preventDefault(); }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-xl overflow-y-auto overscroll-contain rounded-[1.5rem] bg-white text-espresso shadow-lift backdrop:bg-espresso/65"
      >
        <fieldset disabled={busy} className="min-w-0">
          <div className="sticky top-0 z-10 border-b border-espresso/10 bg-white px-5 py-4">
            <h3 id="catalog-order-title" className="font-serif text-2xl">Reorder What We Bake</h3>
            <p className="mt-1 text-sm text-espresso/70">Drag the handles or use the arrows to move items. Only visible items appear on the menu.</p>
          </div>
          <ol
            className="divide-y divide-espresso/10 px-5"
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDropTarget(null);
            }}
          >
            {orderDraft.map((item, index) => (
              <li
                key={item.id}
                onDragOver={(event) => {
                  if (draggedItem.current === null) return;
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                  setDropTarget(getDropTarget(event, index));
                }}
                onDrop={(event) => dropItem(event, index)}
                className="relative flex items-center gap-2 py-2 sm:gap-3"
              >
                {(dropTarget === index || (dropTarget === orderDraft.length && index === orderDraft.length - 1)) && (
                  <span aria-hidden className={`pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-rust ${dropTarget === index ? "top-0" : "bottom-0"}`} />
                )}
                <span
                  draggable={!busy}
                  title={`Drag ${item.name}`}
                  onDragStart={(event) => {
                    draggedItem.current = index;
                    event.dataTransfer.effectAllowed = "move";
                    event.dataTransfer.setData("text/plain", item.name);
                    const row = event.currentTarget.closest("li");
                    if (row) event.dataTransfer.setDragImage(row, 16, row.offsetHeight / 2);
                  }}
                  onDragEnd={clearDrag}
                  className="grid size-9 shrink-0 cursor-grab select-none place-items-center rounded-lg text-espresso/65 hover:bg-cream active:cursor-grabbing"
                >
                  <GripVertical aria-hidden size={20} />
                </span>
                <span className="w-7 shrink-0 text-right text-sm tabular-nums text-espresso/60">{index + 1}.</span>
                <span className="min-w-0 flex-1 break-words text-sm font-semibold">
                  {item.name}
                  {!item.isActive && <span className="block text-xs font-normal text-espresso/65">Hidden</span>}
                </span>
                <button type="button" aria-label={`Move ${item.name} up`} aria-disabled={index === 0} onClick={() => { if (index > 0) moveItem(index, index - 1); }} className="grid size-10 shrink-0 place-items-center rounded-full border border-espresso/15 aria-disabled:opacity-40">
                  <ArrowUp aria-hidden size={17} />
                </button>
                <button type="button" aria-label={`Move ${item.name} down`} aria-disabled={index === orderDraft.length - 1} onClick={() => { if (index < orderDraft.length - 1) moveItem(index, index + 1); }} className="grid size-10 shrink-0 place-items-center rounded-full border border-espresso/15 aria-disabled:opacity-40">
                  <ArrowDown aria-hidden size={17} />
                </button>
              </li>
            ))}
          </ol>
          <div className="sticky bottom-0 flex flex-wrap items-center justify-end gap-3 border-t border-espresso/10 bg-white px-5 py-3">
            {orderError && <p role="alert" className="w-full text-sm font-semibold text-rust">{orderError}</p>}
            <button type="button" onClick={() => orderRef.current?.close()} className="min-h-11 rounded-full border border-espresso/15 px-5 text-sm font-black">Cancel</button>
            <button type="button" onClick={saveOrder} className="min-h-11 rounded-full bg-gold px-5 text-sm font-black disabled:opacity-50">{busy ? "Saving…" : "Save order"}</button>
          </div>
        </fieldset>
      </dialog>

      <dialog
        ref={editorRef}
        aria-labelledby="catalog-editor-title"
        onCancel={(event) => {
          if (event.target !== event.currentTarget) return;
          event.preventDefault();
          if (!busy) cancelEditor();
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-[1.5rem] bg-white text-espresso shadow-lift backdrop:bg-espresso/65"
      >
        {selectedItem && (
          <fieldset disabled={busy} className="grid min-w-0 gap-5 p-5">
            <div className="sticky top-0 z-10 -mx-5 -mt-5 flex items-center justify-between gap-3 border-b border-espresso/10 bg-white px-5 py-3">
              <h3 id="catalog-editor-title" className="font-serif text-3xl text-espresso">{isAdding ? "Add catalog item" : "Edit catalog item"}</h3>
              <button type="button" onClick={cancelEditor} aria-label="Close editor" className="grid size-10 shrink-0 place-items-center rounded-full border border-espresso/15">
                <X aria-hidden size={20} />
              </button>
            </div>
            <TextInput label="Name" value={selectedItem.name} onChange={(value) => changeItem(selectedItem.id, { name: value })} />
            <label className="grid gap-1 text-xs font-black uppercase tracking-[0.12em] text-rust">
              Category
              <select
                value={selectedItem.category}
                onChange={(event) => changeItem(selectedItem.id, { category: event.target.value })}
                className="rounded-xl border border-espresso/12 px-3 py-2 text-sm font-semibold normal-case tracking-normal text-espresso"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Price" value={selectedItem.price} onChange={(value) => changeItem(selectedItem.id, { price: value })} />
              <TextInput label="Note" value={selectedItem.note ?? ""} onChange={(value) => changeItem(selectedItem.id, { note: value })} />
            </div>
            <TextArea label="Description" value={selectedItem.description} onChange={(value) => changeItem(selectedItem.id, { description: value })} />

            <section aria-labelledby="catalog-image-title">
              <h4 id="catalog-image-title" className="mb-2 text-base font-black text-espresso">Item photo</h4>
              <div className="grid min-w-0 gap-3 rounded-xl border border-espresso/10 p-3">
                <div className="flex items-center gap-4">
                  <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-lg bg-cream text-espresso/55">
                    {canPreviewImage ? (
                      <button
                        type="button"
                        aria-label="Enlarge item photo"
                        onClick={() => {
                          setPreviewItem({ ...selectedItem, image: imageSrc });
                          previewRef.current?.showModal();
                        }}
                        className="group absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-rust"
                      >
                        <Image src={imageSrc} alt="" fill unoptimized className="object-cover" onError={() => setFailedImage(imageSrc)} />
                        <span className="absolute right-1 bottom-1 rounded-full bg-espresso/80 p-1.5 text-white">
                          <Eye aria-hidden size={14} />
                        </span>
                      </button>
                    ) : (
                      <ImageIcon aria-hidden size={24} />
                    )}
                  </div>
                  <div className="grid justify-items-start gap-2">
                    {!canPreviewImage && (
                      <p className="text-sm text-espresso/70">{imageSrc ? "Photo preview unavailable" : "No photo yet"}</p>
                    )}
                    <label className="relative inline-flex">
                      <input
                        type="file"
                        accept="image/*"
                        aria-label="Upload photo"
                        className="peer sr-only"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          event.currentTarget.value = "";
                          if (!file) return;
                          if (isAdding) {
                            setDraftPhoto({ file, url: URL.createObjectURL(file) });
                            setFailedImage(null);
                            setStatus("Unsaved changes");
                          } else {
                            uploadImage(file, selectedItem.id);
                          }
                        }}
                      />
                      <span className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-espresso/15 bg-white px-3 text-sm font-black text-espresso hover:border-rust/30 peer-focus-visible:ring-2 peer-focus-visible:ring-rust peer-disabled:cursor-wait">
                        <Upload aria-hidden size={16} />
                        Upload photo
                      </span>
                    </label>
                  </div>
                </div>
                <details className="min-w-0 border-t border-espresso/10 pt-2">
                  <summary className="w-fit cursor-pointer py-1 text-sm font-semibold text-rust">Use an image URL</summary>
                  <div className="mt-2">
                    <TextInput label="Image URL" value={isDataImageSrc(selectedItem.image) ? "" : selectedItem.image} onChange={(value) => {
                      setDraftPhoto(null);
                      changeItem(selectedItem.id, { image: value });
                    }} />
                  </div>
                </details>
              </div>
            </section>

            <section aria-labelledby="catalog-visibility-title">
              <h4 id="catalog-visibility-title" className="mb-2 text-base font-black text-espresso">Visibility and availability</h4>
              <div className="divide-y divide-espresso/10 rounded-xl border border-espresso/10">
                {([
                  ["isActive", "Show on menu", "Customers can see this item in What We Bake."],
                  ["showPrice", "Show price", "Display the entered price on the menu."],
                  ["isTypicallyAvailable", "Usually available", "Mark this as a regular bake."],
                  ["isFeatured", "Feature on homepage", "Make this item eligible for the homepage selection."]
                ] as const).map(([key, label, description]) => (
                  <CatalogSwitch
                    key={key}
                    label={label}
                    description={description}
                    checked={selectedItem[key]}
                    onChange={(checked) => changeItem(selectedItem.id, { [key]: checked })}
                  />
                ))}
              </div>
            </section>
            <div className="sticky bottom-0 -mx-5 -mb-5 flex flex-wrap items-center justify-end gap-3 border-t border-espresso/10 bg-white px-5 py-3">
              <p role="status" className="mr-auto text-sm font-semibold text-espresso/70">{status}</p>
              <button
                type="button"
                onClick={cancelEditor}
                className="min-h-11 rounded-full border border-espresso/15 px-5 text-sm font-black"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => saveItem(selectedItem)}
                className="min-h-11 rounded-full bg-gold px-6 text-sm font-black text-espresso disabled:opacity-50"
              >
                Save item
              </button>
            </div>
          </fieldset>
        )}
        <dialog
          ref={previewRef}
          aria-labelledby="image-preview-title"
          onClose={() => setPreviewItem(null)}
          className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%_-_2rem)] max-w-5xl overflow-auto rounded-[2rem] bg-cream shadow-lift backdrop:bg-espresso/70"
        >
          {previewItem && (
            <>
              <div className="flex items-center justify-between gap-4 border-b border-espresso/10 p-4 md:p-5">
                <div>
                  <h2 id="image-preview-title" className="font-serif text-2xl text-espresso md:text-3xl">
                    {previewItem.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => previewRef.current?.close()}
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-espresso shadow-soft"
                  aria-label="Close image preview"
                >
                  <X aria-hidden size={20} />
                </button>
              </div>
              <div className="relative h-[72vh] bg-espresso/8">
                <Image
                  src={previewItem.image}
                  alt={`${previewItem.name} full preview`}
                  fill
                  sizes="min(100vw, 1024px)"
                  unoptimized
                  className="object-contain"
                />
              </div>
            </>
          )}
        </dialog>
      </dialog>
    </div>
  );
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Try again or refresh the page.";
}

function CatalogSwitch({
  label,
  description,
  checked,
  onChange
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3">
      <span>
        <span className="block text-sm font-black text-espresso">{label}</span>
        <span className="block text-xs leading-5 text-espresso/70">{description}</span>
      </span>
      <span className="relative shrink-0">
        <input
          type="checkbox"
          role="switch"
          aria-label={label}
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer sr-only"
        />
        <span aria-hidden className="block h-6 w-11 rounded-full border border-espresso/25 bg-cream peer-checked:bg-espresso peer-focus-visible:ring-2 peer-focus-visible:ring-rust peer-focus-visible:ring-offset-2" />
        <span aria-hidden className="absolute top-1 left-1 size-4 rounded-full bg-espresso/55 transition-transform peer-checked:translate-x-5 peer-checked:bg-gold" />
      </span>
    </label>
  );
}

function TextInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1 text-xs font-black uppercase tracking-[0.12em] text-rust">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-espresso/12 px-3 py-2 text-sm font-semibold normal-case tracking-normal text-espresso"
      />
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1 text-xs font-black uppercase tracking-[0.12em] text-rust">
      {label}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-24 rounded-xl border border-espresso/12 px-3 py-2 text-sm font-semibold normal-case leading-6 tracking-normal text-espresso"
      />
    </label>
  );
}
