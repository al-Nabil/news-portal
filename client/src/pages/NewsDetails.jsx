import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

const NewsDetails = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);

  useEffect(() => {
    const fetchSingleNews = async () => {
      const { data } = await API.get(`/news/${id}`);
      setNews(data);
    };
    fetchSingleNews();
  }, [id]);

  if (!news) return <p className="text-center py-20">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <img src={news.image} alt={news.title} className="w-full h-96 object-cover rounded mb-6" />
      <span className="bg-red-600 text-white px-3 py-1 rounded text-sm">{news.category}</span>
      <h1 className="text-4xl font-bold my-4">{news.title}</h1>
      <p className="text-gray-500 mb-6">Published by: {news.author?.name}</p>
      <div className="text-lg leading-relaxed text-gray-800 whitespace-pre-line">
        {news.content}
      </div>
    </div>
  );
};
export default NewsDetails;