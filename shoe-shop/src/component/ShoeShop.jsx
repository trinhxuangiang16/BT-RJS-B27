import React, { useState } from "react";
import Modal from "./Modal";
import { dataShoe } from "./dataShoe";
import ListShoe from "./ListShoe";
import NavBar from "./NavBar";

export default function ShoeShop() {
  const [chooseShoe, setChooseShoe] = useState([]);

  let handleShowShoe = (idShoe) => {
    let findId = dataShoe.find((item) => item.id === idShoe);
    if (findId) {
      setChooseShoe(findId);
    }
  };

  return (
    <div>
      <NavBar />
      <Modal chooseShoe={chooseShoe} />
      <ListShoe shoe={dataShoe} handleShowShoe={handleShowShoe} />
    </div>
  );
}
