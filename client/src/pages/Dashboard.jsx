import { useEffect, useState } from "react";
import API from "../api/axios";

const Dashboard = () => {
  const [myNews, setMyNews] = useState([]);

  useEffect(() => {
    const fetchMyNews = async () => {
      const { data } = await API.get("/news/my-news");
      setMyNews(data);
    };
    fetchMyNews();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await API.delete(`/news/${id}`);
      setMyNews(myNews.filter((n) => n._id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Your News</h1>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Title</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {myNews.map((news) => (
            <tr key={news._id}>
              <td className="border p-2">{news.title}</td>
              <td className="border p-2">{news.category}</td>
              <td className="border p-2 space-x-2">
                <button className="text-blue-500 underline">Edit</button>
                <button onClick={() => handleDelete(news._id)} className="text-red-500 underline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Dashboard;