import React from "react";

function ItemListItem({ index, item, activeTab, onDelete, onMove }) {
  return (
    <li>
      <span>{item}</span>
      <div className="item-actions">
        {activeTab !== "pending" && (
          <button 
            onClick={() => onMove(index, activeTab, "pending")}
            className="btn-move"
          >
            → Pending
          </button>
        )}
        {activeTab !== "achievements" && (
          <button 
            onClick={() => onMove(index, activeTab, "achievements")}
            className="btn-move"
          >
            ✓ Achieved
          </button>
        )}
        <button 
          onClick={() => onDelete(index)}
          className="btn-delete"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ItemListItem;
