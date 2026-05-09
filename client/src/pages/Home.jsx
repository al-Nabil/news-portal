import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const { data } = await API.get("/news/top");
        setNews(data);
      } catch (err) {
        console.error("News fetch failed", err);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8">Latest News</h1>
      
      {news.length === 0 ? (
        <p className="text-xl text-gray-600">No news available. Please add news from Dashboard or Postman.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item) => (
            <div key={item._id} className="border rounded-lg overflow-hidden shadow-lg bg-white">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <span className="text-red-600 text-sm font-bold uppercase">{item.category}</span>
                <h2 className="text-xl font-bold mt-2">{item.title}</h2>
                <p className="text-gray-600 mt-2 line-clamp-2">{item.description}</p>
                <Link to={`/news/${item._id}`} className="inline-block mt-4 text-blue-600 font-semibold">
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;