import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, Space, message, Checkbox } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import SupplierModal from "./SupplierModal";
import {
  fetchSuppliers,
  deleteSupplier,
  deleteSuppliersBulk,
} from "../../store/actions/supplierActions";

const SupplierList = () => {
  const dispatch = useDispatch();
  const { suppliers, loading, error } = useSelector((state) => state.suppliers);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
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

  const handleDelete = (id) => {
    dispatch(deleteSupplier(id));
  };

  const handleBulkDelete = () => {
    dispatch(deleteSuppliersBulk(selectedRowKeys));
    setSelectedRowKeys([]);
  };

  const handleSelectSupplier = (supplier) => {
    setSelectedSupplier(supplier);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedSupplier(null);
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
    <div>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => handleSelectSupplier(null)}
        style={{ marginBottom: "16px" }}
      >
        Add New Supplier
      </Button>
      <Table
        columns={columns}
        dataSource={suppliers}
        rowKey="id"
        loading={loading}
        pagination={false}
      />
      {selectedRowKeys.length > 0 && (
        <div className="footer">
          <p>
            {selectedRowKeys.length} item{selectedRowKeys.length > 1 ? "s" : ""}{" "}
            selected
            <Button type="link" onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? "Collapse" : "Expand"}
            </Button>
            <Button type="link" onClick={handleClearSelection}>
              Clear Selection
            </Button>
          </p>
          {isExpanded && (
            <div>
              <ul>
                {suppliers
                  .filter((supplier) => selectedRowKeys.includes(supplier.id))
                  .map((supplier) => (
                    <li key={supplier.id}>
                      {supplier.name}
                      <Button
                        type="link"
                        icon={<CloseOutlined />}
                        onClick={() => handleRemoveSelection(supplier.id)}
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
      <SupplierModal
        visible={modalVisible}
        onClose={handleCloseModal}
        supplier={selectedSupplier}
      />
    </div>
  );
};

export default SupplierList;
