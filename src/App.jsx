import './App.css'
import Sidebar from './components/Sidebar.jsx';
import Editor from './components/Editor.jsx';
import { useState, useEffect } from 'react';

function App() {

  const [pages, setPages] = useState([]);
  const [selectedPageId, setSelectedPageId] = useState(null);


  // 📌 Uygulama açılırken localStorage'dan veriyi al
  useEffect(() => {
    const savedPages = localStorage.getItem("mindpad-pages");
    const savedSelected = localStorage.getItem("mindpad-selected");

    if (savedPages) {
      setPages(JSON.parse(savedPages));
    }

    if (savedSelected) {
      setSelectedPageId(JSON.parse(savedSelected));
    }
  }, []);


  // 📌 pages değişince kaydet
  useEffect(() => {
    localStorage.setItem("mindpad-pages", JSON.stringify(pages));
  }, [pages]);

  // 📌 seçili sayfa değişince kaydet
  useEffect(() => {
    localStorage.setItem("mindpad-selected", JSON.stringify(selectedPageId));
  }, [selectedPageId]);


  return (
    <div className="app">
      <Sidebar
        pages={pages}
        selectedPageId={selectedPageId}
        setSelectedPageId={setSelectedPageId}
        setPages={setPages}
      />

      <Editor
        pages={pages}
        selectedPageId={selectedPageId}
        setPages={setPages}
      />
    </div>
  )
}

export default App;
