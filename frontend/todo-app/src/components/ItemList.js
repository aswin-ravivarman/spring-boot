import React from "react";
import ItemListItem from "./ItemListItem";

function ItemList({ items, activeTab, onDelete, onMove }) {
  return (
    <ul className="item-list">
      {items?.map((item, index) => (
        <ItemListItem
          key={index}
          index={index}
          item={item}
          activeTab={activeTab}
          onDelete={onDelete}
          onMove={onMove}
        />
      ))}
    </ul>
  );
}

export default ItemList;
