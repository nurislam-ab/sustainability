import React, { useState, useContext } from "react";
import { Layout, Upload, Button, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { api } from "../utils/api";
import { AdminContext } from "../AdminContext";

const { Header, Content } = Layout;

const ImportPage = () => {
  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const { selectedCompanyId } = useContext(AdminContext);

  const handleUpload = async () => {
    const formData = new FormData();
    fileList.forEach((file) => {
      formData.append("file", file); // Ensure 'file' is the field name
    });
    // formData.append("company_id", selectedCompanyId);

    setUploading(true);
    // console.log("formData", formData);

    try {
      const response = await api.post("/import", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      //  console.log("response", response);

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
      <Header>
        <h1>Import Page</h1>
      </Header>
      <Content>
        <div>
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />}>Select ZIP File</Button>
          </Upload>
          <Button
            type="primary"
            onClick={handleUpload}
            disabled={fileList.length === 0}
            loading={uploading}
            style={{ marginTop: 16 }}
          >
            {uploading ? "Uploading" : "Start Import"}
          </Button>
        </div>
      </Content>
    </Layout>
  );
};

export default ImportPage;
