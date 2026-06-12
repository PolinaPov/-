import React from "react";

const DeliveryBlock = () => {
  return (
    <div className="delivery-block">
      <div className="delivery-block__pickup">
        <h2>Самовывоз</h2>
        <p>из 1 магазина сегодня</p>
        <p>из 3042 магазинов и пунктов выдачи завтра и позже</p>
      </div>
      <div className="delivery-block__delivery">
        <h2>Доставка</h2>
        <p>завтра, 27 мая от 1300 ₽</p>
      </div>
    </div>
  );
};

export default DeliveryBlock;