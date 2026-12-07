import React from "react";

export default function ProductSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="skeleton rounded-md aspect-7/5 w-full bg-neutral/10" />
      <div className="skeleton rounded-md mt-3 h-4 w-2/3 bg-neutral/10" />
      <div className="skeleton rounded-md mt-3 h-4 w-1/3 bg-neutral/10" />
    </div>
  );
}
