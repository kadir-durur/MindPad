import React from 'react'
import PageItem from './PageItem';
import '../css/sidebar.css';

function Sidebar({ pages, selectedPageId, setSelectedPageId, setPages }) {

  const createPage = () => {
    const newPage = {
      id: Date.now(),
      title: "Yeni Sayfa",
      content: "",
      isFavorite: false  
    };

    setPages(prev => [...prev, newPage]);
    setSelectedPageId(newPage.id);
  };

  const deletePage = (id) => {
    setPages(prev => prev.filter(p => p.id !== id));

    if (selectedPageId === id) {
      setSelectedPageId(null);
    }
  };

  const toggleFavorite = (id) => {
    setPages(prev =>
      prev.map(p =>
        p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
      )
    );
  };

  const sortedPages = [...pages].sort((a, b) => {
    if (a.isFavorite === b.isFavorite) return 0;
    return a.isFavorite ? -1 : 1;
  });

  return (
    <div className='sidebar'>
      <h2>MindPad</h2>
      <button className='newPageBtn' onClick={createPage}>+ Yeni Sayfa</button>

      <div style={{ marginTop: "20px" }}>
        {sortedPages.map(page => (
          <PageItem
            key={page.id}
            page={page}
            isActive={page.id === selectedPageId}
            onSelect={() => setSelectedPageId(page.id)}
            onDelete={() => deletePage(page.id)}
            onToggleFavorite={() => toggleFavorite(page.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default Sidebar
