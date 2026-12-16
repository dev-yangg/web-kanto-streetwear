import React, { useState } from "react";
import HeaderActions from "../components/stockists/HeaderActions";
import Locations from "../components/stockists/Locations";
import { stockistsLocations } from "../data/stockist-locations";
import { StockistLocation } from "../types/common";
import StockistInquiry from "../components/stockists/StockistInquiry";

export default function stockists() {
  const [locations] = useState<StockistLocation[]>(stockistsLocations); // local data

  return (
    <main>
      <div className="content-boundary">
        <header className="flex flex-col gap-y-4 py-4">
          <h1 className="page-title">Stockists</h1>
          <HeaderActions />
        </header>
        <Locations locations={locations} />
      </div>
      <StockistInquiry />
    </main>
  );
}
