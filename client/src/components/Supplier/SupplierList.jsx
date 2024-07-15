import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, Space, message, Checkbox } from "antd";
import { EditOutlined, DeleteOutlined, CloseOutlined } from "@ant-design/icons";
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
      width: 120,
    },
  ];

  return (
    <SupplierListContainer>
      <Table
        columns={columns}
        dataSource={suppliers}
        rowKey="id"
        loading={loading}
        pagination={true}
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
            </ExpandedContent>
          )}
        </FooterContainer>
      )}
    </SupplierListContainer>
  );
});

export default SupplierList;

const SupplierListContainer = styled.div`
  position: relative;
  margin: 0 auto;
`;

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
