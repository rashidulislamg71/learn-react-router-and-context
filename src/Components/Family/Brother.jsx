import React, { useContext } from "react";
import MainContext from "../../ContextAPI/ContextAPI";

function Brother() {
  const [as, money] = useContext(MainContext);
  return (
    <div>
      <h3>My sister give me {money} taka.</h3>
    </div>
  );
}

export default Brother;
