import React, { useContext, useState, useEffect } from "react";
import { Layout, Switch, Button, Table, Space, message, Checkbox } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  CloseOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { AdminContext } from "../AdminContext";
import CompanyModal from "../components/CompanyModal";
import ImportModal from "../components/ImportModal"; // Make sure ImportModal is imported
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCompanies,
  deleteCompany,
  deleteCompaniesBulk,
} from "../store/actions/companyActions";
import styled from "styled-components";
import { ButtonsWrapper, PageHeader } from "../components/styledComponents";

const { Content } = Layout;

const SettingsPage = () => {
  const { isAdmin, setIsAdmin } = useContext(AdminContext);
  const dispatch = useDispatch();
  const { companies, loading, error } = useSelector((state) => state.companies);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isImportModalVisible, setIsImportModalVisible] = useState(false); // State for ImportModal visibility

  useEffect(() => {
    if (isAdmin) {
      dispatch(fetchCompanies());
    }
  }, [dispatch, isAdmin]);

  useEffect(() => {
    if (error) {
      message.error("Failed to fetch companies");
    }
  }, [error]);

  const handleSwitchChange = (checked) => {
    setIsAdmin(checked);
  };

  const handleEditCompany = (company) => {
    setSelectedCompany(company);
    setModalVisible(true);
  };

  const handleDelete = (id) => {
    dispatch(deleteCompany(id));
  };

  const handleBulkDelete = () => {
    dispatch(deleteCompaniesBulk(selectedRowKeys));
    setSelectedRowKeys([]);
  };

  const handleSelectCompany = (company) => {
    setSelectedCompany(company);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedCompany(null);
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRowKeys(companies.map((company) => company.id));
    } else {
      setSelectedRowKeys([]);
    }
  };

  const handleSelectRow = (id) => {
    const newSelectedRowKeys = selectedRowKeys.includes(id)
      ? selectedRowKeys.filter((key) => key !== id)
      : [...selectedRowKeys, id];
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const handleClearSelection = () => {
    setSelectedRowKeys([]);
  };

  const handleRemoveSelection = (id) => {
    setSelectedRowKeys(selectedRowKeys.filter((key) => key !== id));
  };

  const columns = [
    {
      title: <Checkbox onChange={(e) => handleSelectAll(e.target.checked)} />,
      dataIndex: "checkbox",
      render: (_, record) => (
        <Checkbox
          checked={selectedRowKeys.includes(record.id)}
          onChange={() => handleSelectRow(record.id)}
        />
      ),
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Logo",
      dataIndex: "logo",
      key: "logo",
      render: (_, record) =>
        record.logo ? (
          <img
            src={`data:image/png;base64,${record.logo}`}
            alt="logo"
            style={{ width: "50px" }}
          />
        ) : (
          "N/A"
        ),
    },
    {
      title: "Website",
      dataIndex: "website",
      key: "website",
      sorter: (a, b) => a.website.localeCompare(b.website),
      render: (_, record) => (
        <a href={record.website} target="_blank" rel="noopener noreferrer">
          {record.website}
        </a>
      ),
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
      sorter: (a, b) => a.address.localeCompare(b.address),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEditCompany(record)}
          />
          <Button
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
      width: 120,
    },
  ];

  return (
    <Layout>
      <PageHeader>
        <h1>Settings</h1>
        <ButtonsWrapper>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => handleSelectCompany(null)}
            style={{ marginBottom: "16px" }}
          >
            Add New Company
          </Button>
          <Button
            type="primary"
            icon={<UploadOutlined />}
            onClick={() => setIsImportModalVisible(true)}
            style={{ marginBottom: "16px", marginLeft: "10px" }}
          >
            Import Companies
          </Button>
        </ButtonsWrapper>
      </PageHeader>
      <Content>
        <div>
          <div>
            <Switch checked={isAdmin} onChange={handleSwitchChange} />
            <span style={{ marginLeft: 8 }}>
              {isAdmin ? "Admin View" : "User View"}
            </span>
          </div>
          {isAdmin && (
            <div style={{ marginTop: 24 }}>
              <Table
                columns={columns}
                dataSource={companies}
                rowKey="id"
                loading={loading}
                pagination={false}
              />
              {selectedRowKeys.length > 0 && (
                <FooterContainer expanded={isExpanded}>
                  <FooterContent>
                    <FooterButton
                      type="link"
                      icon={<CloseOutlined />}
                      onClick={handleClearSelection}
                    >
                      Clear selection
                    </FooterButton>
                    <CollapseWrapper>
                      <span>Selected: {selectedRowKeys.length}</span>

                      <DeleteButton
                        type="danger"
                        icon={<DeleteOutlined />}
                        onClick={handleBulkDelete}
                      >
                        Delete selected items
                      </DeleteButton>
                      <ClpExpButton
                        type="link"
                        onClick={() => setIsExpanded(!isExpanded)}
                      >
                        {isExpanded ? "Collapse" : "Expand"}
                      </ClpExpButton>
                    </CollapseWrapper>
                  </FooterContent>
                  {isExpanded && (
                    <ExpandedContent>
                      <ul>
                        {companies
                          .filter((company) =>
                            selectedRowKeys.includes(company.id)
                          )
                          .map((company) => (
                            <ExpandedItem key={company.id}>
                              {company.name}
                              <Button
                                type="link"
                                icon={<CloseOutlined />}
                                onClick={() =>
                                  handleRemoveSelection(company.id)
                                }
                              />
                            </ExpandedItem>
                          ))}
                      </ul>
                    </ExpandedContent>
                  )}
                </FooterContainer>
              )}
              <CompanyModal
                visible={modalVisible}
                onClose={handleCloseModal}
                company={selectedCompany}
              />
              <ImportModal
                visible={isImportModalVisible}
                onClose={() => setIsImportModalVisible(false)}
                model="companies"
                onUploadSuccess={() => dispatch(fetchCompanies())}
              />
            </div>
          )}
        </div>
      </Content>
    </Layout>
  );
};

export default SettingsPage;

const FooterContainer = styled.div`
  position: sticky;
  color: white;
  padding: 18px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1000;
  transition: height 0.3s;
  max-width: 768px;
  margin: 0 auto;
  bottom: 15px;
  left: 0;
  right: 0;
  border-radius: 10px;
`;

const FooterContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;
  width: 100%;
`;

const CollapseWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: #002766;
  padding: 10px;
  margin-left: 10px;
  border-radius: 5px;
`;

const ExpandedContent = styled.div`
  margin-top: 10px;
  display: block;
  padding: 10px;
  width: 100%;
  max-width: 768px;
  max-height: 360px;
  overflow-y: auto;
  background: rgba(0, 39, 102, 0.062); // semi-transparent background
  backdrop-filter: blur(10px); // blur effect
  border-radius: 5px;
`;

const ExpandedItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
  list-style: none;
  color: #2c3e50;
  border-bottom: 1px solid rgba(0, 39, 102, 0.1);
  padding-bottom: 5px;
`;

const FooterButton = styled(Button)`
  background-color: #ffd700 !important;
  color: #fff !important;
  padding: 25px 10px;
  display: flex;
  align-items: center;
  border: 2px solid transparent;

  &:hover {
    color: #ffd700 !important;
    background-color: #fff !important;
    border-color: #ffd700 !important;
    border: 2px solid #ffd700;
  }
`;

const DeleteButton = styled(Button)`
  color: #ff4d4f !important;
  padding: 0;
  display: flex;
  align-items: center;
  border: 2px solid transparent;
  transition: 0.3s;
  border-radius: 0;

  &:hover {
    color: #fff !important;
    border-bottom: 2px solid #ff4d4f !important;
    background-color: transparent !important;
  }
`;

const ClpExpButton = styled(Button)`
  color: #fff !important;
  padding: 0;
  display: flex;
  align-items: center;
  border: 2px solid transparent;
  transition: 0.3s;
  border-radius: 0;

  &:hover {
    color: #fff !important;
    border-bottom: 2px solid #fff !important;
    background-color: transparent !important;
  }
`;
