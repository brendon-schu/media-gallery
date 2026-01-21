import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ThumbnailCard from '../components/ThumbnailCard';
import Header from '../components/Header';

const Home = () => {
  const [allArtworks, setAllArtworks] = useState([]);
  const [openItem, setOpenItem] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  // Load once from static JSON
  useEffect(() => {
    (async () => {
      const res = await fetch('/gallery.json', { cache: 'no-store' });
      const data = await res.json();
      setAllArtworks(Array.isArray(data) ? data : []);
    })().catch(() => setAllArtworks([]));
  }, []);

  // Derive categories/tags from JSON
  const categories = useMemo(() => {
    const set = new Set();
    allArtworks.forEach(a => (a.categories || []).forEach(c => set.add(c)));
    return Array.from(set).sort();
  }, [allArtworks]);

  const tags = useMemo(() => {
    const set = new Set();
    allArtworks.forEach(a => (a.tags || []).forEach(t => set.add(t)));
    return Array.from(set).sort();
  }, [allArtworks]);

  // Filter client-side
  const artworks = useMemo(() => {
    return allArtworks.filter(a => {
        const cats = a.categories || [];
        const ts = a.tags || [];

        const categoryOk = !selectedCategory || cats.includes(selectedCategory);
        const tagsOk = !selectedTag || ts.includes(selectedTag);

        return categoryOk && tagsOk;
    });
  }, [allArtworks, selectedCategory, selectedTag]);

  const openOverlay = (item) => {
    navigate(`/artwork/${item.id}`);
    setOpenItem(item);
  };

  const closeOverlay = () => {
    navigate('/');
    setOpenItem(null);
  };

  const clearFilters = () => {
    setSelectedTag('');
    setSelectedCategory('');
  };

  // Open overlay from URL id
  useEffect(() => {
    if (id && allArtworks.length > 0) {
      const item = allArtworks.find(item => String(item.id) === String(id));
      setOpenItem(item || null);
    } else {
      setOpenItem(null);
    }
  }, [id, allArtworks]);

  return (
    <>
    <div className="">
      <Header />

      <div className="p-4 text-center space-x-8">
        <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
          <option value="">Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={selectedTag}
          onChange={e => setSelectedTag(e.target.value)}
        >
          <option value="">Tags</option>
          {tags.length === 0 ? (
            <option value="" disabled>Tags</option>
          ) : (
            tags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))
          )}
        </select>

        <button onClick={clearFilters} className="bg-gray-400 p-2 rounded-lg text-white">
          Clear Filters
        </button>
      </div>

        <div className="p-4 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
            {artworks.map((art) => (
            <ThumbnailCard key={art.id} item={art} onClick={() => openOverlay(art)} />
            ))}
        </div>

    {openItem && (
      <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col md:flex-row z-50">
        {/* Image */}
        <div className="flex-1 flex items-center justify-center p-2 md:p-0">
          <img
            src={openItem.image_path}
            alt={openItem.title}
            className="max-w-full max-h-[60vh] md:max-h-full object-contain"
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-80 bg-white p-4 overflow-y-auto relative shadow-lg">
          <button
            className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded"
            onClick={closeOverlay}
          >
            X
          </button>
          <h2 className="text-2xl font-bold mb-2">{openItem.title}</h2>
          <p className="mb-2">{openItem.description}</p>
          <p className="text-sm text-gray-500 mb-2">{openItem.creator}</p>
          <p className="text-sm text-gray-500">{openItem.date}</p>
        </div>
      </div>
    )}
    </div>
    </>
  );
};

export default Home;

