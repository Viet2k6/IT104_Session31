import PostManager from "../components/PostManager";

export default function PostPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý bài viết</h1>
      <PostManager />
    </div>
  );
}
