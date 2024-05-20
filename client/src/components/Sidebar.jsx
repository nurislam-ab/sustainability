// src/components/Sidebar.jsx
import React from "react";
import { Layout, Menu } from "antd";
import {
  AppstoreOutlined,
  BarsOutlined,
  DatabaseOutlined,
  ImportOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";

const { Sider } = Layout;

const Sidebar = () => (
  <Sider
    style={{
      overflow: "auto",
      height: "100vh",
      position: "fixed",
      left: 0,
      top: 0,
      bottom: 0,
    }}
  >
    <div
      className="logo"
      style={{
        height: "32px",
        margin: "16px",
        background: "rgba(255, 255, 255, 0.2)",
      }}
    />
    <Menu theme="dark" mode="inline" defaultSelectedKeys={["1"]}>
      <Menu.Item key="1" icon={<ShoppingCartOutlined />}>
        <Link to="/products">Products</Link>
      </Menu.Item>
      <Menu.Item key="2" icon={<DatabaseOutlined />}>
        <Link to="/materials">Materials</Link>
      </Menu.Item>
      <Menu.Item key="3" icon={<AppstoreOutlined />}>
        <Link to="/categories">Product Categories</Link>
      </Menu.Item>
      <Menu.Item key="4" icon={<BarsOutlined />}>
        <Link to="/material-categories">Material Categories</Link>
      </Menu.Item>
      <Menu.Item key="5" icon={<ImportOutlined />}>
        <Link to="/import">Import</Link>
      </Menu.Item>
    </Menu>
  </Sider>
);

export default Sidebar;
