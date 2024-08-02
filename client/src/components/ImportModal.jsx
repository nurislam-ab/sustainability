import React, { useState } from "react";
import { Modal, Upload, Progress, Button, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { api } from "../utils/api";

const ImportModal = ({
  visible,
  onClose,
  model,
  onUploadSuccess,
  companyId,
}) => {
  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleUpload = async () => {
    const formData = new FormData();
    fileList.forEach((file) => {
      formData.append("file", file);
    });

    setUploading(true);
    try {
      if (model === "products") {
        formData.append("company_id", companyId);
      }
      const response = await api.post(`/${model}/import`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: ({ total, loaded }) => {
          setProgress(Math.round((loaded / total) * 100));
        },
      });

      message.success(
        `${
          model.charAt(0).toUpperCase() + model.slice(1)
        } imported successfully`
      );
      setFileList([]);
      setProgress(0);
      setUploading(false);
      onClose();
      if (onUploadSuccess) onUploadSuccess(); // Call the onUploadSuccess callback
    } catch (error) {
      console.error(`Failed to import ${model}:`, error);
      message.error(`Failed to import ${model}`);
      setUploading(false);
    }
  };

  return (
    <Modal
      visible={visible}
      title={`Import ${model.charAt(0).toUpperCase() + model.slice(1)}`}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button
          key="upload"
          type="primary"
          onClick={handleUpload}
          disabled={fileList.length === 0}
          loading={uploading}
        >
          {uploading ? `Uploading (${progress}%)` : "Start Upload"}
        </Button>,
      ]}
    >
      <Upload
        fileList={fileList}
        beforeUpload={(file) => {
          setFileList([file]);
          return false;
        }}
        onRemove={() => setFileList([])}
      >
        <Button icon={<UploadOutlined />}>Select File</Button>
      </Upload>
      {uploading && <Progress percent={progress} />}
    </Modal>
  );
};

export default ImportModal;
