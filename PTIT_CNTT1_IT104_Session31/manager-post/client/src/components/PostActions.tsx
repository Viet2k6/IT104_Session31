import { Button, Modal } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import type { Post } from "./PostManager";

interface Props {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (id: number) => void;
  onBlock: (post: Post) => void;
}

export default function PostActions({ post, onEdit, onDelete, onBlock }: Props) {
  const showBlockConfirm = () => {
    Modal.confirm({
      title: "Xác nhận",
      icon: <ExclamationCircleOutlined style={{ color: "orange" }} />,
      content: `Bạn có chắc chắn muốn ${
        post.published ? "ngừng xuất bản" : "xuất bản lại"
      } bài viết?`,
      okText: "Xác nhận",
      cancelText: "Hủy",
      onOk: () => onBlock(post),
    });
  };

  return (
    <div className="flex gap-2">
      <Button danger onClick={() => onDelete(post.id)}>Xóa</Button>
      <Button onClick={() => onEdit(post)}>Sửa</Button>
      <Button
        type="primary"
        danger={post.published}
        onClick={showBlockConfirm}
      >
        {post.published ? "Chặn" : "Bỏ chặn"}
      </Button>
    </div>
  );
}
