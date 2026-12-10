"use client";

import { useState } from "react";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  RefreshCw,
  Loader2,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";


import EventCategoryModal from "./EventCategoryModal";
import DeleteConfirmModal from "./DeleteConfirmModal";
import { useEventsGlobal } from "@/context/EventsGlobalContext";
import { CategoryStatusFilter, EventCategory, EventDurationType } from "@/types/eventsGlobal.types";

const durationLabels: Record<
  EventDurationType,
  string
> = {
  SINGLE_DAY: "Single Day",
  MULTI_DAY: "Multi Day",
  BOTH: "Both",
};

const filterClass =
  "rounded-lg border border-stroke bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary dark:border-strokedark";

export default function EventCategories() {
  const {
    categories,
    categoryLoading,
    categoryError,
    categoryActionLoading,
    filters,
    pagination,
    updateFilters,
    fetchCategories,
    getCategoryById,
    deleteCategory,
  } = useEventsGlobal();

  // Local UI states
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState<EventCategory | null>(null);

  const [deleteTarget, setDeleteTarget] =
    useState<EventCategory | null>(null);

  // ========================================
  // SEARCH
  // ========================================

  const filteredCategories = categories.filter(
    (category) => {
      const keyword = search.trim().toLowerCase();

      return (
        category.label
          .toLowerCase()
          .includes(keyword) ||
        category.value
          .toLowerCase()
          .includes(keyword)
      );
    },
  );

  // ========================================
  // CREATE MODAL
  // ========================================

  const handleCreate = () => {
    setSelectedCategory(null);
    setModalOpen(true);
  };

  // ========================================
  // EDIT MODAL
  // ========================================

  const handleEdit = async (id: string) => {
    const category = await getCategoryById(id);

    if (category) {
      setSelectedCategory(category);
      setModalOpen(true);
    }
  };

  // ========================================
  // DELETE
  // ========================================

  const handleDelete = async () => {
    if (!deleteTarget) return;

    const success = await deleteCategory(
      deleteTarget.id,
    );

    if (success) {
      setDeleteTarget(null);
    }
  };

  const stats = [
    {
      label: "Total Matching Categories",
      value: pagination.total,
      color: "text-primary",
    },
    {
      label: "Active on This Page",
      value: categories.filter((c) => c.isActive)
        .length,
      color: "text-green-600",
    },
    {
      label: "Inactive on This Page",
      value: categories.filter((c) => !c.isActive)
        .length,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-black dark:text-white">
            Event Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Create and manage categories for events and trips.
          </p>
        </div>

        <button
          type="button"
          disabled={categoryActionLoading}
          onClick={handleCreate}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-stroke p-5 dark:border-strokedark"
          >
            <p className="text-sm text-gray-500">
              {stat.label}
            </p>

            <p className={`mt-2 text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">

        <div className="relative min-w-[200px] flex-1">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search current page..."
            className="w-full rounded-lg border border-stroke bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary dark:border-strokedark"
          />
        </div>

        <select
          className={filterClass}
          value={filters.eventDurationType}
          onChange={(e) =>
            updateFilters({
              eventDurationType: e.target.value as
                | EventDurationType
                | "ALL",
            })
          }
        >
          <option value="ALL">All Durations</option>
          <option value="SINGLE_DAY">Single Day</option>
          <option value="MULTI_DAY">Multi Day</option>
          <option value="BOTH">Both</option>
        </select>

        <select
          className={filterClass}
          value={filters.status}
          onChange={(e) =>
            updateFilters({
              status:
                e.target.value as CategoryStatusFilter,
            })
          }
        >
          <option value="ALL">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>

        <button
          type="button"
          title="Refresh"
          disabled={
            categoryLoading ||
            categoryActionLoading
          }
          onClick={() => void fetchCategories()}
          className="rounded-lg border border-stroke p-2.5 hover:text-primary dark:border-strokedark"
        >
          <RefreshCw
            size={18}
            className={
              categoryLoading ? "animate-spin" : ""
            }
          />
        </button>
      </div>

      {/* API Error */}
      {categoryError && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {categoryError}

          <button
            type="button"
            onClick={() => void fetchCategories()}
            className="ml-3 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-stroke dark:border-strokedark">

        {categoryLoading ? (
          <div className="flex min-h-60 items-center justify-center gap-2 text-gray-500">
            <Loader2
              size={22}
              className="animate-spin"
            />
            Loading categories...
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="flex min-h-60 flex-col items-center justify-center p-6 text-center">
            <LayoutGrid
              size={40}
              className="mb-3 text-gray-400"
            />

            <h3 className="font-semibold">
              No Categories Found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Create a category or change your filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">

              <thead className="bg-gray-50 dark:bg-meta-4">
                <tr>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Description</th>
                  <th className="px-5 py-4">Duration</th>
                  <th className="px-5 py-4">Sort Order</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredCategories.map((category) => (
                  <tr
                    key={category.id}
                    className="border-t border-stroke hover:bg-gray-50 dark:border-strokedark dark:hover:bg-meta-4"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">

                        {category.imageUrl ? (
                          <img
                            src={category.imageUrl}
                            alt={category.label}
                            className="h-12 w-12 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-2xl">
                            {category.icon || "📁"}
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-black dark:text-white">
                            {category.label}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {category.value}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="max-w-[220px] px-5 py-4">
                      <p className="line-clamp-2 text-gray-500">
                        {category.description || "—"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="whitespace-nowrap rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {
                          durationLabels[
                            category.eventDurationType
                          ]
                        }
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {category.sortOrder}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          category.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {category.isActive
                          ? "Active"
                          : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">

                        <button
                          type="button"
                          title="Edit category"
                          disabled={categoryActionLoading}
                          onClick={() =>
                            void handleEdit(category.id)
                          }
                          className="rounded-lg p-2 text-primary hover:bg-primary/10 disabled:opacity-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          title="Delete category"
                          disabled={categoryActionLoading}
                          onClick={() =>
                            setDeleteTarget(category)
                          }
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stroke px-5 py-4 dark:border-strokedark">
          <p className="text-sm text-gray-500">
            Showing {filteredCategories.length} categories
            of {pagination.total}
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous page"
              disabled={
                filters.page <= 1 ||
                categoryLoading ||
                categoryActionLoading
              }
              onClick={() =>
                updateFilters({
                  page: filters.page - 1,
                })
              }
              className="rounded-lg border border-stroke p-2 disabled:opacity-40 dark:border-strokedark"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-sm">
              {filters.page} /{" "}
              {Math.max(1, pagination.totalPages)}
            </span>

            <button
              type="button"
              aria-label="Next page"
              disabled={
                filters.page >= pagination.totalPages ||
                categoryLoading ||
                categoryActionLoading
              }
              onClick={() =>
                updateFilters({
                  page: filters.page + 1,
                })
              }
              className="rounded-lg border border-stroke p-2 disabled:opacity-40 dark:border-strokedark"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Category Modal */}
      {modalOpen && (
        <EventCategoryModal
          category={selectedCategory}
          onClose={() => setModalOpen(false)}
        />
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <DeleteConfirmModal
          title="Delete Category?"
          description={`Are you sure you want to delete "${deleteTarget.label}"? This may affect events using this category.`}
          loading={categoryActionLoading}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => void handleDelete()}
        />
      )}
    </div>
  );
}