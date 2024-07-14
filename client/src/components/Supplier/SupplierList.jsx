import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, Space, message, Checkbox } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  CloseOutlined,
  ExportOutlined,
  PrinterOutlined,
  CopyOutlined,
} from "@ant-design/icons";
import {
  fetchSuppliers,
  deleteSupplier,
  deleteSuppliersBulk,
} from "../../store/actions/supplierActions";
import styled from "styled-components";

const SupplierList = forwardRef((props, ref) => {
  const dispatch = useDispatch();
  const { suppliers, loading, error } = useSelector((state) => state.suppliers);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    dispatch(fetchSuppliers());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error("Failed to fetch suppliers");
    }
  }, [error]);

  useImperativeHandle(ref, () => ({
    fetchSuppliers: () => dispatch(fetchSuppliers()),
  }));

  const handleDelete = (id) => {
    dispatch(deleteSupplier(id));
  };

  const handleBulkDelete = () => {
    dispatch(deleteSuppliersBulk(selectedRowKeys));
    setSelectedRowKeys([]);
  };

  const handleSelectSupplier = (supplier) => {
    props.onSelectSupplier(supplier);
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRowKeys(suppliers.map((supplier) => supplier.id));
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
      title: "Address",
      dataIndex: "address",
      key: "address",
      sorter: (a, b) => a.address.localeCompare(b.address),
    },
    {
      title: "Website",
      dataIndex: "website",
      key: "website",
      sorter: (a, b) => a.website.localeCompare(b.website),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      sorter: (a, b) => a.email.localeCompare(b.email),
    },
    {
      title: "Phone",
      dataIndex: "phone_number",
      key: "phone_number",
      sorter: (a, b) => a.phone_number.localeCompare(b.phone_number),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleSelectSupplier(record)}
          />
          <Button
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <SupplierListContainer>
      <Table
        columns={columns}
        dataSource={suppliers}
        rowKey="id"
        loading={loading}
        pagination={false}
      />
      {selectedRowKeys.length > 0 && (
        <FooterContainer expanded={isExpanded}>
          <FooterContent>
            <Button
              type="link"
              icon={<CloseOutlined />}
              onClick={handleClearSelection}
            />
            <span>Selected: {selectedRowKeys.length}</span>
            <Button type="link" onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? "Collapse" : "Expand"}
            </Button>
          </FooterContent>
          {isExpanded && (
            <ExpandedContent>
              <ul>
                {suppliers
                  .filter((supplier) => selectedRowKeys.includes(supplier.id))
                  .map((supplier) => (
                    <ExpandedItem key={supplier.id}>
                      {supplier.name}
                      <Button
                        type="link"
                        icon={<CloseOutlined />}
                        onClick={() => handleRemoveSelection(supplier.id)}
                      />
                    </ExpandedItem>
                  ))}
              </ul>
              <Button
                type="danger"
                icon={<DeleteOutlined />}
                onClick={handleBulkDelete}
              >
                Delete selected items
              </Button>
            </ExpandedContent>
          )}
        </FooterContainer>
      )}
    </SupplierListContainer>
  );
});

export default SupplierList;

// Styled Components
const SupplierListContainer = styled.div`
  position: relative;
`;

const FooterContainer = styled.div`
  position: sticky;
  bottom: 0;
  background: #333;
  color: white;
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  transition: height 0.3s;
  height: ${(props) => (props.expanded ? "auto" : "60px")};
`;

const FooterContent = styled.div`
  display: flex;
  align-items: center;
`;

const ExpandedContent = styled.div`
  display: block;
  padding-top: 10px;
  width: 100%;
`;

const ExpandedItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
  list-style: none;
`;

const FooterButton = styled(Button)`
  color: white !important;
  &:hover {
    color: #1890ff !important;
  }
`;

const ActionButton = styled(Button)`
  color: white !important;
  &:hover {
    color: #1890ff !important;
  }
`;

const FooterText = styled.span`
  margin: 0 10px;
`;
