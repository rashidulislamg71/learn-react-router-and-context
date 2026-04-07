import React, { createContext } from "react";
import Grandpa from "./Grandpa";

export const AssetsContext = createContext("");

function Family() {
  const asset = "diomond";
  return (
    <div>
      <h2>Family</h2>
      <AssetsContext.Provider value={asset}>
        <Grandpa asset={asset} />
      </AssetsContext.Provider>
    </div>
  );
}

export default Family;
