import React, { useState } from "react";
import CustomLayout from "../components/CustomLayout";
import { Layout, Switch, Typography } from "antd";
import {AdminContext} from "../AdminContext";
import { useContext } from "react";
const { Header,Content } = Layout;


// different admin view function needs to be implemented

const SettingsPage = () => {
  const { isAdmin, setIsAdmin, selectedCompanyId, setSelectedCompanyId } = useContext(AdminContext);

  const handleSwitchChange = (checked) => {
    setIsAdmin(checked);
  };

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
      </div>
      </Content>
      </Layout>
  );
};

//TBD adding of new companies, also with the backend stuff

export default SettingsPage;
