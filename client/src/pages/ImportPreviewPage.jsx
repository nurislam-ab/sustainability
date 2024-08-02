import React, { useState, useContext } from "react";
import {
  Layout,
  Upload,
  Button,
  message,
  Typography,
  Row,
  Col,
  Card,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { api } from "../utils/api";
import { AdminContext } from "../AdminContext";

const { Header, Content } = Layout;
const { Title } = Typography;

const ImportPage = () => {
  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const { selectedCompanyId } = useContext(AdminContext);

  const handleUpload = async () => {
    const formData = new FormData();
    fileList.forEach((file) => {
      formData.append("file", file);
    });
    formData.append("company_id", selectedCompanyId);

    setUploading(true);

    try {
      const response = await api.post("/import", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      message.success("Import successful!");
      console.log("Import Response:", response.data);
    } catch (error) {
      message.error("Import failed.");
      console.error("Import Error:", error);
    } finally {
      setUploading(false);
      setFileList([]);
    }
  };

  const uploadProps = {
    onRemove: (file) => {
      setFileList((prevFileList) => {
        const index = prevFileList.indexOf(file);
        const newFileList = prevFileList.slice();
        newFileList.splice(index, 1);
        return newFileList;
      });
    },
    beforeUpload: (file) => {
      setFileList([file]);
      return false;
    },
    fileList,
  };

  return (
    <Layout>
      <Header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Import Page</h1>
      </Header>
      <Content style={{ padding: "20px" }}>
        <div style={{ marginBottom: "16px" }}>
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />}>Select ZIP File</Button>
          </Upload>
        </div>
        <Button
          type="primary"
          onClick={handleUpload}
          disabled={fileList.length === 0}
          loading={uploading}
        >
          {uploading ? "Uploading" : "Start Import"}
        </Button>
      </Content>
    </Layout>
  );
};

export default ImportPage;
