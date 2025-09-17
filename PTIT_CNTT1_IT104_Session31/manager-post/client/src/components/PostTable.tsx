import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import PostActions from "./PostActions";
import type { Post } from "./PostManager";

interface Props {
  posts: Post[];
  onEdit: (post: Post) => void;
  onDelete: (id: number) => void;
  onBlock: (post: Post) => void;
}

export default function PostTable({ posts, onEdit, onDelete, onBlock }: Props) {
  const columns: ColumnsType<Post> = [
    {
      title: "STT",
      render: (_value: string, _record: Post, index: number) => index + 1,
    },
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Hình ảnh",
      dataIndex: "image",
      key: "image",
      render: (src: string) => (
        <img
          src={src}
          alt="thumbnail"
          className="w-12 h-12 object-cover rounded-full"
        />
      ),
    },
    {
      title: "Ngày viết",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) =>
        status === "published" ? (
          <Tag color="green">Đã xuất bản</Tag>
        ) : (
          <Tag color="red">Đã chặn</Tag>
        ),
    },
    {
      title: "Chức năng",
      key: "actions",
      render: (_value: string, record: Post) => (
        <PostActions
          post={record}
          onEdit={onEdit}
          onDelete={onDelete}
          onBlock={onBlock}
        />
      ),
    },
  ];

  return (
    <Table<Post>
      rowKey="id"
      dataSource={posts}
      columns={columns}
      pagination={false}
    />
  );
}
