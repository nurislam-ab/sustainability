import React, { useContext, useState, useEffect } from "react";
import { Layout, Switch, Button, Table, Space, message, Checkbox } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { AdminContext } from "../AdminContext";
import CompanyModal from "../components/CompanyModal";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCompanies,
  deleteCompany,
  deleteCompaniesBulk,
} from "../store/actions/companyActions";

const { Header, Content } = Layout;

const SettingsPage = () => {
  const { isAdmin, setIsAdmin } = useContext(AdminContext);
  const dispatch = useDispatch();
  const { companies, loading, error } = useSelector((state) => state.companies); // Ensure this matches your state structure
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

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
      <Header>
        <h1>Settings</h1>
      </Header>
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
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => handleSelectCompany(null)}
                style={{ marginBottom: "16px" }}
              >
                Add New Company
              </Button>
              <Table
                columns={columns}
                dataSource={companies}
                rowKey="id"
                loading={loading}
                pagination={false}
              />
              {selectedRowKeys.length > 0 && (
                <div className="footer">
                  <p>
                    {selectedRowKeys.length} item
                    {selectedRowKeys.length > 1 ? "s" : ""} selected
                    <Button
                      type="link"
                      onClick={() => setIsExpanded(!isExpanded)}
                    >
                      {isExpanded ? "Collapse" : "Expand"}
                    </Button>
                    <Button type="link" onClick={handleClearSelection}>
                      Clear Selection
                    </Button>
                  </p>
                  {isExpanded && (
                    <div>
                      <ul>
                        {companies
                          .filter((company) =>
                            selectedRowKeys.includes(company.id)
                          )
                          .map((company) => (
                            <li key={company.id}>
                              {company.name}
                              <Button
                                type="link"
                                icon={<CloseOutlined />}
                                onClick={() =>
                                  handleRemoveSelection(company.id)
                                }
                              />
                            </li>
                          ))}
                      </ul>
                      <Button
                        type="danger"
                        icon={<DeleteOutlined />}
                        onClick={handleBulkDelete}
                      >
                        Delete selected items
                      </Button>
                    </div>
                  )}
                </div>
              )}
              <CompanyModal
                visible={modalVisible}
                onClose={handleCloseModal}
                company={selectedCompany}
              />
            </div>
          )}
        </div>
      </Content>
    </Layout>
  );
};

export default SettingsPage;
