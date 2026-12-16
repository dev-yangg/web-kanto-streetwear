import React from "react";
import { Address, StockistLocation } from "../../types/common";
import { cn } from "../../lib/tw-merge-config";
import {
  formatWithLeadingZero,
  getGoogleMapLinks,
} from "../../lib/utils/common";
import RightArrowCTA from "../RightArrowCTA";

interface LocationCardProps {
  storeName: string;
  storeType: string;
  address: Address;
}
interface Props {
  locations: StockistLocation[];
}

export default function Locations({ locations }: Props) {
  return (
    <section className="my-8 min-h-[30dvh] xl:min-h-[33dvh]">
      <ul className="border-y border-current">
        {locations.map((location, index) => {
          const isFirst = index === 0;
          return (
            <li
              key={location.id}
              className={cn("px-3 py-7 grid grid-cols-[auto_1fr] gap-7", {
                "relative before:absolute before:top-0 before:left-0 before:w-full before:h-[0.025rem] before:bg-current":
                  !isFirst,
              })}>
              <span className="inline-block py-2 text-small font-bold font-display">
                {formatWithLeadingZero(index + 1)}
              </span>
              <LocationCard {...location} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const LocationCard = ({ storeName, storeType, address }: LocationCardProps) => {
  const { district, city, street } = address;
  const { mapHref } = getGoogleMapLinks(address);

  return (
    <div className="grid grid-cols-1 2xs:grid-cols-2 lg:flex lg:flex-row lg:items-center gap-2 lg:gap-8">
      <h3 className="col-start-1 row-start-1 2xs:col-span-2 md:col-span-1 w-[min(350px,100%)]  section-title text-heading-5 lg:text-heading-4">
        {storeName}
      </h3>

      <div className="lg:mx-4 md:row-start-1 md:col-start-2">
        <p className="text-small w-fit outline px-1 py-0.5 lg:px-1.5 lg:py-1 font-semibold">
          {storeType}
        </p>
      </div>
      <address className="lg:mx-4 2xs:col-span-2 md:col-span-1 row-start-2 not-italic text-small flex flex-col leading-snug">
        <span className="font-bold">{`${district}, ${city}`}</span>
        <span>{street}</span>
      </address>
      <RightArrowCTA
        className="lg:mx-4 md:row-start-2 hover:font-bold transition-[font-weight] duration-175 ease-in [&_svg]:transition-[stroke-width_transform] [&_svg]:duration-250 [&_svg]:ease-in hover:[&_svg]:stroke-[0.5]"
        variant="external"
        ctaLabel="Directions"
        to={mapHref}
      />
    </div>
  );
};
