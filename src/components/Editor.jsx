import React from 'react'

function Editor({ pages, selectedPageId, setPages }) {
  const selectedPage = pages.find(p => p.id === selectedPageId);

  if (!selectedPage) {
    return <div className='editor'>Bir sayfa seç veya yeni bir sayfa oluştur.</div>;
  }

  const updatePage = (field, value) => {
    setPages(prev =>
      prev.map(p =>
        p.id === selectedPageId ? { ...p, [field]: value } : p
      )
    );
  };

  return (
    <div className='editor'>

      {/* 🔥 Renk seçici */}
      <select
        value={selectedPage.color}
        onChange={(e) => updatePage("color", e.target.value)}
        style={{
          marginBottom: "15px",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "14px"
        }}
      >
        <option value="gray">Gray</option>
        <option value="red">Red</option>
        <option value="orange">Orange</option>
        <option value="gold">Gold</option>
        <option value="green">Green</option>
        <option value="blue">Blue</option>
        <option value="purple">Purple</option>
        <option value="pink">Pink</option>
      </select>

      <input
        value={selectedPage.title}
        onChange={(e) => updatePage("title", e.target.value)}
        style={{
          width: "100%",
          fontSize: "24px",
          padding: "10px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "6px"
        }}
      />

      <textarea
        value={selectedPage.content}
        onChange={(e) => updatePage("content", e.target.value)}
        style={{
          width: "100%",
          height: "70vh",
          padding: "12px",
          fontSize: "16px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          resize: "none"
        }}
      />
    </div>
  )
}

export default Editor;
