import { useEffect, useState } from "react";
import API from "../../api/axios";
import { Link } from "react-router-dom";

const TopNews = () => {
    const [news, setNews] = useState([]);

    useEffect(() => {
        const fetchTopNews = async () => {
            const { data } = await API.get("/news/top");
            setNews(data);
        };
        fetchTopNews();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((item) => (
                <div key={item._id} className="border rounded shadow-sm overflow-hidden bg-white">
                    <img src={item.image} alt={item.title} className="h-48 w-full object-cover" />
                    <div className="p-4">
                        <h3 className="font-bold text-lg">{item.title}</h3>
                        <Link to={`/news/${item._id}`} className="text-blue-600 mt-2 block">Read More</Link>
                    </div>
                </div>
            ))}
        </div>
    );
};
export default TopNews;