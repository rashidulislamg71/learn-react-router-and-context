import React, { useContext } from "react";
import { AssetsContext } from "./Family";
import MainContext from "../../ContextAPI/ContextAPI";

function Sister() {
  const [assets, money, setMoney] = useContext(MainContext);
  console.log(assets);

  return (
    <div>
      <button onClick={() => setMoney(money + 1000)}>Give 1000 Tk</button>
    </div>
  );
}

export default Sister;
