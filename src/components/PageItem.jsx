import React from 'react'

function PageItem({ page, isActive, onSelect, onDelete, onToggleFavorite }) {
  return (
    <div
      className={`page-item ${isActive ? "active" : ""}`}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 10px",
        borderRadius: "5px",
        cursor: "pointer",
        background: isActive ? "#dcdcdc" : "transparent",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }}
      onClick={onSelect}
    >
      <div style={{ display: "flex", alignItems: "center", flex: 1, overflow: "hidden" }}>
        
        {/* 🔥 RENK NOKTASI */}
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: page.color,
            marginRight: "8px",
            flexShrink: 0
          }}
        />

        {/* Başlık */}
        <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
          {page.title}
        </span>

      </div>

      {/* ⭐ FAVORİ */}
      <span
        onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
        style={{ marginLeft: "10px", cursor: "pointer" }}
      >
        {page.isFavorite ? "⭐" : "☆"}
      </span>

      {/* ✖ SİL */}
      <span
        onClick={(e) => { e.stopPropagation(); onDelete(); }}
        style={{
          marginLeft: "10px",
          color: "red",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        ✖
      </span>
    </div>
  )
}

export default PageItem
