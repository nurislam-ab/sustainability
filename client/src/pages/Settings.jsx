import React, { useState } from "react";
import CustomLayout from "../components/CustomLayout";
import { Switch, Typography } from "antd";
import {AdminContext} from "../AdminContext";
import { useContext } from "react";

const { Title } = Typography;

// different admin view function needs to be implemented

const SettingsPage = () => {
  const { isAdmin, setIsAdmin, selectedCompanyId, setSelectedCompanyId } = useContext(AdminContext);

  const handleSwitchChange = (checked) => {
    setIsAdmin(checked);
  };

  return (
    <div>
      <Title>Settings</Title>
      <div>
        <Switch checked={isAdmin} onChange={handleSwitchChange} />
        <span style={{ marginLeft: 8 }}>
          {isAdmin ? "Admin View" : "User View"}
        </span>
      </div>
      </div>
  );
};

//TBD adding of new companies, also with the backend stuff

export default SettingsPage;
