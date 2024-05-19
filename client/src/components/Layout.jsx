import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { Layout, Menu, Breadcrumb, Dropdown, Typography } from 'antd';
import { HomeOutlined, AppstoreOutlined, FileTextOutlined, QuestionCircleOutlined, SettingOutlined, DownOutlined } from '@ant-design/icons';

const { Header, Footer, Sider, Content } = Layout;
const { Text } = Typography;

function getItem(label, key, icon, path) {
    return {
        key,
        icon,
        label,
        path,
    };
}

const mainItems = [
    getItem('Product', '1', <HomeOutlined />, '/products'),
    getItem('Simulation', '2', <AppstoreOutlined />),
    getItem('Material', '3', <HomeOutlined />, '/materials'),
];

const secondaryItems = [
    getItem('Help & Support', '4', <QuestionCircleOutlined />,),
    getItem('Settings', '5', <SettingOutlined />)
];

const bottomItem = getItem('Name', '6', <HomeOutlined />);

const companyMenu = (
    <Menu>
        <Menu.Item key="1">Company 1</Menu.Item>
        <Menu.Item key="2">Company 2</Menu.Item>
    </Menu>
);

function CustomLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)} theme="light" style={{ backgroundColor: '#F5F5F5', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                    <div style={{  alignItems: 'center', justifyContent: 'center', }}>
                        <img src="/Blue.png" alt="Logo" style={{ padding: '30px 0px 30px '}} />
                    </div>
                    <Menu theme="light" defaultSelectedKeys={['3']} mode="inline" style={{ backgroundColor: '#F5F5F5' }}>
                        {mainItems.map(item => (
                            <Menu.Item key={item.key} icon={item.icon}>
                                <Link to={item.path}>
                                    {item.label}
                                </Link>
                            </Menu.Item>
                        ))}
                        <div style={{ borderBottom: '1px solid #d9d9d9', margin: '16px 0' }}></div>
                        {secondaryItems.map(item => (
                            <Menu.Item key={item.key} icon={item.icon}>
                                <Link to={item.path}>
                                    {item.label}
                                </Link>
                            </Menu.Item>
                        ))}
                    </Menu>
                </div>
                <Menu theme="light" mode="inline" style={{ backgroundColor: '#F5F5F5' }}>
                    <Menu.Item key={bottomItem.key} icon={bottomItem.icon}>
                        {bottomItem.label}
                    </Menu.Item>
                </Menu>
            </Sider>
            <Layout>
                <Header style={{ padding: '0 50px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '16px', paddingRight: '16px' }}>
                    <Dropdown overlay={companyMenu}>
                        <Text strong style={{ fontSize: '16px', cursor: 'pointer' }}>
                            Company name <DownOutlined />
                        </Text>
                    </Dropdown>
                    <Breadcrumb>
                        <Breadcrumb.Item>Simulation</Breadcrumb.Item>
                        <Breadcrumb.Item>Overview</Breadcrumb.Item>
                    </Breadcrumb>
                </Header>
                <Content style={{ padding: '0 50px', background: '#fff' }}>
                    <div style={{ padding: 24, minHeight: 360, background: '#fff' }}>
                        {children} {/* Hier wird der spezifische Inhalt jeder Seite gerendert */}
                    </div>
                </Content>
                <Footer style={{ margin: '0', textAlign: 'center', background: '#fff' }}>
                    Ant Design ©{new Date().getFullYear()} Created by Ant UED
                </Footer>
            </Layout>
        </Layout>
    );
}

export default CustomLayout;
