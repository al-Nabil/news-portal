import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

const News = () => {
  const [allNews, setAllNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllNews = async () => {
      try {
        const { data } = await API.get("/news"); 
        setAllNews(data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch news", err);
        setLoading(false);
      }
    };
    fetchAllNews();
  }, []);

  if (loading) return <div className="text-center py-20 text-2xl font-bold">Loading News...</div>;

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-10 border-b pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900">All Breaking News</h1>
        <p className="text-gray-500">{allNews.length} Articles Found</p>
      </div>

      {allNews.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg">
          <p className="text-xl text-gray-600">No news articles found in the database.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {allNews.map((news) => (
            <div key={news._id} className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
              {/* Image Section */}
              <div className="relative overflow-hidden rounded-t-xl">
                <img 
                  src={news.image || "https://via.placeholder.com/400x250"} 
                  alt={news.title} 
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {news.category}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold text-gray-800 line-clamp-2 mb-3 group-hover:text-blue-600 transition-colors">
                  {news.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {news.description}
                </p>
                
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-50">
                  <span className="text-xs text-gray-400 font-medium italic">
                    By: {news.author?.name || "Admin"}
                  </span>
                  <Link 
                    to={`/news/${news._id}`} 
                    className="text-blue-600 font-bold text-sm hover:underline flex items-center"
                  >
                    Read Details <span className="ml-1">→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default News;