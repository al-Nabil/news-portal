import { useState } from "react";
import API from "../../api/axios";
import { toast } from "react-hot-toast";

const CreateNewsForm = () => {
  const [formData, setFormData] = useState({
    title: "", category: "", image: "", content: "", description: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/news", formData);
      toast.success("News Published Successfully!");
      setFormData({ title: "", category: "", image: "", content: "", description: "" });
    } catch (err) {
      console.log(err);
      toast.error("Failed to publish news");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold">Create New News</h2>
      <input type="text" placeholder="Title" className="border p-2" onChange={(e) => setFormData({...formData, title: e.target.value})} required />
      <input type="text" placeholder="Category" className="border p-2" onChange={(e) => setFormData({...formData, category: e.target.value})} required />
      <input type="text" placeholder="Image URL" className="border p-2" onChange={(e) => setFormData({...formData, image: e.target.value})} />
      <textarea placeholder="Short Description" className="border p-2" onChange={(e) => setFormData({...formData, description: e.target.value})} />
      <textarea placeholder="Full Content" rows="10" className="border p-2" onChange={(e) => setFormData({...formData, content: e.target.value})} required />
      <button className="bg-blue-600 text-white p-2 rounded">Publish News</button>
    </form>
  );
};
export default CreateNewsForm;