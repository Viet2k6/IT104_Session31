import { useEffect, useState } from "react";
import axios from "axios";
import PostTable from "./PostTable";
import PostForm from "./PostForm";

export interface Post {
  id: number;
  title: string;
  image: string;
  content: string;
  date: string;
  published: boolean;
}

export default function PostManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/posts");
      setPosts(res.data);
    } catch (error) {
      console.error("Lỗi khi tải bài viết:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAdd = () => {
    setEditingPost(null);
    setIsModalOpen(true);
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:5000/posts/${id}`);
    fetchPosts();
  };

  const handleBlock = async (post: Post) => {
    const updatedPost = { ...post, published: !post.published };
    await axios.put(`http://localhost:5000/posts/${post.id}`, updatedPost);
    fetchPosts();
  };

  const handleSubmit = async (values: Omit<Post, "id" | "date">) => {
    if (editingPost) {
      await axios.put(`http://localhost:5000/posts/${editingPost.id}`, {
        ...editingPost,
        ...values,
      });
    } else {
      await axios.post("http://localhost:5000/posts", {
        ...values,
        date: new Date().toISOString().split("T")[0],
      });
    }
    setIsModalOpen(false);
    fetchPosts();
  };

  const existingTitles = posts.map((p) => p.title.trim());

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Nhập từ khóa tìm kiếm"
          className="border rounded px-2 py-1"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Thêm mới bài viết
        </button>
      </div>

      <PostTable
        posts={posts}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onBlock={handleBlock}
      />

      <PostForm
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        editingPost={editingPost}
        existingTitles={existingTitles}
      />
    </div>
  );
}
