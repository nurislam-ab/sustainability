import React, { useState } from "react";

import { Layout, Menu } from "antd";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import { Footer, Header } from "antd/es/layout/layout";

import HelpPage from "./pages/HelpPage";
import AdminContext from "./AdminContext";
import SettingsPage from "./pages/Settings";
import { AdminProvider } from "./AdminContext";
import CategoryPage from "./pages/CategoryPage";
import MaterialsPage from "./pages/MaterialsPage";
import ProductAddPage from "./pages/ProductAddPage";
import CategoryList from "./components/CategoryList";
import CategoryView from "./components/CategoryView";
import CustomLayout from "./components/CustomLayout";
import ProductListPage from "./pages/ProductsListPage";
import ImportPreviewPage from "./pages/ImportPreviewPage";
import ProductImportPage from "./pages/ProductImportPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import MaterialCategoryPage from "./pages/MaterialCategoryPage";
import Simulation2 from "./pages/SimulationStackedBar";
import Simulation3 from "./pages/SimulationWaterfall";
import Simulation4 from "./pages/SimulationStart";
import PageToPrint from './pages/PageToPrint'; 

import "./css/index.css";
import SimulationOverviewPage from "./pages/SimulationOverviewPage";


const { Content } = Layout;

function App() {
  return (
    <AdminProvider>
      <Router>
        <CustomLayout>
          <Content style={{ margin: "24px 16px 0", overflow: "initial" }}>
            <div className="site-layout-content">
              <Routes>
                <Route path="/categories" element={<CategoryPage />} />
                <Route
                  path="/material-categories"
                  element={<MaterialCategoryPage />}
                />
                <Route path="/materials" element={<MaterialsPage />} />
                <Route path="/products" element={<ProductListPage />} />
                <Route path="/products/testm" element={<ProductImportPage />} />
                <Route path="/products/:id" element={<ProductDetailsPage />} />
                <Route path="/products/new" element={<ProductAddPage />} />
                <Route
                  path="/products/import"
                  element={<ProductImportPage />}
                />
                <Route path="/import" element={<ImportPreviewPage />} />

                <Route path="/help" element={<HelpPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                
                <Route path="/simulation2" element={<Simulation2 />} />
                <Route path="/simulation3" element={<Simulation3 />} />
                <Route path="/simulation4" element={<Simulation4 />} />
                <Route path="/simulations" element={<SimulationOverviewPage />} />
                <Route path="/page-to-print" element={<PageToPrint />} /> 
              </Routes>
            </div>
          </Content>
        </CustomLayout>
      </Router>
    </AdminProvider>
  );
}

export default App;
