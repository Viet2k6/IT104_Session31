import { Modal, Form, Input, Button } from "antd";
import type { Post } from "./PostManager";
import { useEffect } from "react";
import MDEditor from "@uiw/react-md-editor";
import "@uiw/react-md-editor/dist/markdown-editor.css";
import "@uiw/react-markdown-preview/dist/markdown.css";

interface Props {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: Omit<Post, "id" | "date">) => void;
  editingPost: Post | null;
  existingTitles: string[];
}

export default function PostForm({ open, onCancel, onSubmit, editingPost, existingTitles }: Props) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editingPost) {
      form.setFieldsValue(editingPost);
    } else {
      form.setFieldsValue({ content: "" });
      form.resetFields();
    }
  }, [editingPost, form]);

  const handleFinish = (values: Omit<Post, "id" | "date">) => {
    const { title, image, content } = values;

    if (!title?.trim() || !image?.trim() || !content?.trim()) {
      Modal.warning({
        title: "Cảnh báo",
        content: "Tên bài viết, hình ảnh và nội dung không được để trống",
      });
      return;
    }

    const isDuplicate = existingTitles.includes(title.trim()) &&
      (!editingPost || editingPost.title.trim() !== title.trim());

    if (isDuplicate) {
      Modal.warning({
        title: "Cảnh báo",
        content: "Tên bài viết không được phép trùng",
      });
      return;
    }

    onSubmit(values);
  };

  const confirmReset = () => {
    Modal.confirm({
      title: "Xác nhận",
      content: "Bạn có chắc chắn muốn xóa hết dữ liệu đã nhập?",
      okText: "Xóa",
      cancelText: "Hủy",
      onOk: () => form.resetFields(),
    });
  };

  return (
    <Modal
      title={editingPost ? "Sửa bài viết" : "Thêm mới bài viết"}
      open={open}
      onCancel={onCancel}
      footer={null}
      width={800}
      forceRender
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ published: true, content: "" }}
      >
        <Form.Item
          name="title"
          label="Tên bài viết"
          rules={[{ required: true, message: "Nhập tên bài viết" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="image"
          label="Hình ảnh"
          rules={[{ required: true, message: "Nhập link ảnh" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item label="Nội dung" required>
          <div className="border rounded-md p-2">
            <MDEditor
              value={form.getFieldValue("content") || ""}
              onChange={(val) => form.setFieldsValue({ content: val || "" })}
              height={300}
            />
          </div>
        </Form.Item>

        <Form.Item name="published" hidden>
          <Input />
        </Form.Item>

        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={confirmReset}>Làm mới</Button>
          <Button type="primary" htmlType="submit">
            {editingPost ? "Cập nhật" : "Xuất bản"}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}
