import React, { useState } from "react";
import { cn } from "../../lib/tw-merge-config";

interface Props {
  numericMarker?: string;
  defaultOpen?: boolean;
  heading: string;
  children?: React.ReactNode;
}

export default function CustomAccordion({
  numericMarker,
  heading,
  children,
  defaultOpen = false,
}: Props) {
  const [open, setOpen] = useState(defaultOpen);

  const handleOpen = () => setOpen((prev) => !prev);

  return (
    <div
      className={cn(
        "relative after:absolute after:bottom-0 after:left-0 after:horizontal-line-size after:bg-current",
        {
          "grid grid-cols-[auto_1fr] items-start gap-x-4 md:gap-x-8":
            numericMarker,
        },
      )}>
      {numericMarker && (
        <span
          className="inline-block py-2 px-1 font-semibold"
          aria-hidden="true">
          {numericMarker}
        </span>
      )}
      <div>
        <h3 className="font-bold font-display">
          <button
            type="button"
            onClick={handleOpen}
            aria-expanded={open}
            className="inline-flex items-start justify-between w-full px-1 py-2 text-left gap-3">
            <span>{heading}</span>
            <span
              className={cn(
                "pt-3 block size-3 xs:size-4 relative transition-transform duration-150 ease-in-sine",
                { "rotate-90": open },
              )}>
              <span className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-full h-[0.025rem] rotate-90 bg-current"></span>
              <span
                className={cn(
                  "absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-full h-[0.025rem] transition-transform duration-300 ease-in-out bg-current scale-100",
                  { "scale-0": open },
                )}></span>
            </span>
          </button>
        </h3>
        <div className={cn("accordion-container px-1", { open })}>
          <div className="accordion-content">{children}</div>
        </div>
      </div>
    </div>
  );
}
