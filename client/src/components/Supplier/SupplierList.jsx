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
import {
  FooterButton,
  FooterContainer,
  FooterContent,
  CollapseWrapper,
  ExpandedContent,
  ExpandedItem,
  DeleteButton,
  ClpExpButton,
  SupplierListContainer,
} from "../styledComponents";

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
