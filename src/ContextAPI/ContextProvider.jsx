import { useState } from "react";
import MainContext from "./ContextAPI";

const ContextProvider = ({ children }) => {
  const [money, setMoney] = useState(0);
  const assets = "Diomond";

  console.log(money);

  return (
    <>
      <MainContext.Provider value={[assets, money, setMoney]}>
        {children}
      </MainContext.Provider>
    </>
  );
};

export default ContextProvider;
