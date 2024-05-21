// src/components/Sidebar.jsx
import React from "react";
import { Layout, Menu, Divider } from "antd";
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
      backgroundColor: '#F5F5F5'
    }}
  >
    <div style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F5'}}>
      <img src="/Blue.png" alt="Logo" style={{ padding: '30px 0px 30px ' }} />
    </div>

    <Menu theme="light" mode="inline" defaultSelectedKeys={["1"]} style={{ backgroundColor: '#F5F5F5'}}>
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
      <Divider />
      <Menu.Item key="5" icon={<ImportOutlined />}>
        <Link to="/import">Import</Link>
      </Menu.Item>
    </Menu>
  </Sider>
);

export default Sidebar;
