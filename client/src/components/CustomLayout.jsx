import React, { useContext, useState, useEffect } from "react";
import axios from "axios";

import { Link, useLocation } from "react-router-dom";
import { Breadcrumb, Divider, Dropdown, Layout, Menu, Typography } from "antd";

import {
  AppstoreOutlined,
  BarsOutlined,
  DatabaseOutlined,
  DownOutlined,
  FileTextOutlined,
  HomeOutlined,
  ImportOutlined,
  PlayCircleOutlined,
  PlusOutlined,
  ProductOutlined,
  ProfileOutlined,
  QuestionCircleOutlined,
  SettingOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";

import { AdminContext } from "../AdminContext";
import TelusioLogo from "../assets/Telusio.svg";

import "../css/Layout.css";
import { api } from "../utils/api";
const { Header, Footer, Sider, Content } = Layout;
const { Text } = Typography;
const { SubMenu } = Menu;

const breadcrumbNameMap = {
  "/products": "Products",
  //"/products/new": "Add Product",
  "/categories": "Product Categories",
  "/simulation": "Simulation",
  "/materials": "Materials",
  "/material-categories": "Material Categories",
  "/import": "Import",
  "/help": "Help & Support",
  "/settings": "Settings",
  "/suppliers": "Suppliers",
  // Add more paths and their breadcrumb names as needed
};

const LogoText = () => {
  return (
    <Link to="/products">
      <div className="logo">
        <img src={TelusioLogo} alt="Telusio Logo" />
      </div>
    </Link>
  );
};

function CustomLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const { isAdmin, selectedCompanyId, setSelectedCompanyId } =
    useContext(AdminContext);
  const [companyProfiles, setCompanyProfiles] = useState([]);
  const location = useLocation();
  const pathSnippets = location.pathname.split("/").filter((i) => i);

  const getCompanyProfiles = async () => {
    try {
      const response = await api.get(`/companies`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error("Failed to fetch company profiles", error);
      return [];
    }
  };

  const loadCompanyProfiles = async () => {
    try {
      const profiles = await getCompanyProfiles();
      console.log("Company profiles:", profiles);
      setCompanyProfiles(profiles);
      if (!selectedCompanyId && profiles.length > 0) {
        setSelectedCompanyId(profiles[0].id);
      }
    } catch (error) {
      console.error("Error fetching company profiles:", error);
    }
  };

  useEffect(() => {
    loadCompanyProfiles();
  }, [selectedCompanyId]);

  const handleMenuClick = async ({ key }) => {
    await loadCompanyProfiles();
    const selectedCompany = companyProfiles[key];
    setSelectedCompanyId(selectedCompany.id);
  };

  const companyMenu = (
    <div
      style={{
        maxHeight: "200px",
        overflowY: "auto",
        border: "1px solid lightgrey",
        borderTop: "none",
        borderRadius: "0 0 4px 4px",
      }}
    >
      <Menu onClick={handleMenuClick}>
        {companyProfiles.map((company, index) => (
          <Menu.Item key={index}>{company.name}</Menu.Item>
        ))}
      </Menu>
    </div>
  );

  const breadcrumbItems = pathSnippets.map((_, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join("/")}`;
    return (
      <Breadcrumb.Item key={url}>
        <Link to={url}>{breadcrumbNameMap[url]}</Link>
      </Breadcrumb.Item>
    );
  });

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        theme="light"
        style={{
          backgroundColor: "#F5F5F5",
          height: "100vh",
          position: "sticky",
          top: 0,
        }}
      >
        <LogoText />
        <Menu
          defaultOpenKeys={["sub10", "sub20"]}
          theme="light"
          mode="inline"
          defaultSelectedKeys={["1"]}
          style={{ backgroundColor: "#F5F5F5" }}
        >
          <Menu.Item key="0" icon={<PlayCircleOutlined />}>
            <Link to="/simulations">Simulations</Link>
          </Menu.Item>

          <Menu.Item key="100" icon={<AppstoreOutlined />}>
            <Link to="/suppliers">Suppliers</Link>
          </Menu.Item>

          <SubMenu key="sub10" icon={<HomeOutlined />} title="Products">
            <Menu.Item key="11" icon={<ProfileOutlined />}>
              <Link to="/products">All Products</Link>
            </Menu.Item>
            <Menu.Item key="12" icon={<ProductOutlined />}>
              <Link to="/categories">Categories</Link>
            </Menu.Item>
            {/* <Menu.Item key="13" icon={<PlusOutlined />}>
              <Link to="/products/new">Add Product</Link>
            </Menu.Item> */}
          </SubMenu>

          <SubMenu key="sub20" icon={<DatabaseOutlined />} title="Materials">
            <Menu.Item key="21" icon={<DatabaseOutlined />}>
              <Link to="/materials">All Materials</Link>
            </Menu.Item>

            <Menu.Item key="22" icon={<BarsOutlined />}>
              <Link to="/material-categories">Categories</Link>
            </Menu.Item>
          </SubMenu>

          <Divider />

          <Menu.Item key="4" icon={<ImportOutlined />}>
            <Link to="/import">Import</Link>
          </Menu.Item>
          <Menu.Item key="5" icon={<QuestionCircleOutlined />}>
            <Link to="/help">Help & Support</Link>
          </Menu.Item>
          <Menu.Item key="6" icon={<SettingOutlined />}>
            <Link to="/settings">Settings</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Header
          style={{
            padding: "0 50px",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {isAdmin ? (
            <Dropdown
              overlay={companyMenu}
              onVisibleChange={(visible) => visible && loadCompanyProfiles()}
            >
              <Text strong style={{ fontSize: "16px", cursor: "pointer" }}>
                {companyProfiles.find(
                  (company) => company.id === selectedCompanyId
                )?.name || "Please add company"}
                <DownOutlined />
              </Text>
            </Dropdown>
          ) : (
            <Text strong style={{ fontSize: "16px", cursor: "pointer" }}>
              {
                companyProfiles.find(
                  (company) => company.id === selectedCompanyId
                )?.name
              }
            </Text>
          )}
          <Breadcrumb>
            <Breadcrumb.Item key="home">
              <Link to="/">Home</Link>
            </Breadcrumb.Item>
            {breadcrumbItems}
          </Breadcrumb>
        </Header>

        <Content
          style={{
            padding: "24px",
            margin: 0,
            minHeight: 280,
            // background: "#ecf0f1",
          }}
        >
          {children}
        </Content>
        <Footer style={{ textAlign: "center", background: "#f5f5f5" }}>
          ©{new Date().getFullYear()} Created by Group №4 (even though there are
          5 of us)
        </Footer>
      </Layout>
    </Layout>
  );
}

export default CustomLayout;
