import React, { useState } from 'react';

export default function GlobalBookSearch() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setMessage('');
    setBooks([]);

    try {
      // Open Library Open API ব্যবহার করা হয়েছে
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`
      );
      const data = await response.json();

      if (data.docs && data.docs.length > 0) {
        setBooks(data.docs);
      } else {
        setMessage('কোনো বই পাওয়া যায়নি! অন্য কোনো নাম লিখে চেষ্টা করুন।');
      }
    } catch (error) {
      console.error('Fetch Error:', error);
      setMessage('বই সার্চ করতে সমস্যা হয়েছে। ইন্টারনেট কানেকশন চেক করুন!');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToInventory = async (book) => {
    const newBook = {
      title: book.title || 'Untitled Book',
      author: book.author_name ? book.author_name.join(', ') : 'Unknown Author',
      category: book.subject ? book.subject[0] : 'General',
      copies: 5,
    };

    try {
      const res = await fetch('http://localhost:5000/api/books/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBook),
      });

      if (res.ok) {
        alert(`"${newBook.title}" সফলভাবে লাইব্রেরি ইনভেন্টরিতে যুক্ত হয়েছে!`);
      } else {
        alert('বইটি যোগ করতে সমস্যা হয়েছে!');
      }
    } catch (err) {
      alert('সার্ভারে কানেক্ট করা যাচ্ছে না!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🌐 World Book Search</h1>
          <p className="text-gray-500 mb-6">Search any published book in the world via Open Library API.</p>

          <form onSubmit={handleSearch} className="flex justify-center gap-2 max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Enter book name or author (e.g., Python, Java, History)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="text-center py-10">
            <div className="text-xl font-semibold text-blue-600 animate-pulse">
              🔍 Open Library থেকে বই খোঁজা হচ্ছে...
            </div>
          </div>
        )}

        {/* Error / No Result Message */}
        {message && !loading && (
          <div className="text-center py-6 text-red-500 font-medium text-lg bg-white rounded-lg shadow p-4 max-w-xl mx-auto">
            {message}
          </div>
        )}

        {/* Book Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {books.map((item, index) => {
            const coverUrl = item.cover_i
              ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`
              : 'https://via.placeholder.com/128x192?text=No+Cover';

            return (
              <div key={item.key || index} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col justify-between p-4 hover:shadow-lg transition">
                <div className="flex justify-center mb-4">
                  <img src={coverUrl} alt={item.title} className="h-44 object-cover rounded shadow-sm" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-gray-800 line-clamp-2 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {item.author_name ? item.author_name.slice(0, 2).join(', ') : 'Unknown Author'}
                    </p>
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mb-4">
                      {item.first_publish_year ? `First published: ${item.first_publish_year}` : 'General'}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddToInventory(item)}
                    className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-medium text-sm rounded-lg transition duration-150 cursor-pointer"
                  >
                    + Add to Inventory
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}