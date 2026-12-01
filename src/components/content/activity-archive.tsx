"use client";

import { useState } from "react";

import { ActivityCard } from "@/components/content/activity-card";
import { CategoryFilter } from "@/components/content/category-filter";
import type { Activity, ActivityCategory } from "@/content/types";

type ActivityArchiveProps = {
  activities: readonly Activity[];
  categories: readonly ActivityCategory[];
};

export function ActivityArchive({
  activities,
  categories,
}: ActivityArchiveProps) {
  const [active, setActive] = useState("Semua");
  const filtered =
    active === "Semua"
      ? activities
      : activities.filter((item) => item.category === active);
  const showFilter = categories.length >= 2;

  return (
    <div>
      <CategoryFilter
        categories={categories}
        active={active}
        onChange={setActive}
        label="Filter kategori kegiatan"
      />
      <p className="sr-only" aria-live="polite">
        {filtered.length} kegiatan ditampilkan.
      </p>
      {filtered.length === 0 ? (
        <p className="mt-8 text-body-md text-foreground">
          Belum ada kegiatan di kategori ini.
        </p>
      ) : (
        <div
          className={`${showFilter ? "mt-8 " : ""}grid gap-8 md:grid-cols-2 lg:grid-cols-3`}
        >
          {filtered.map((activity) => (
            <ActivityCard
              key={`${activity.title}-${activity.date ?? ""}`}
              activity={activity}
            />
          ))}
        </div>
      )}
    </div>
  );
}
