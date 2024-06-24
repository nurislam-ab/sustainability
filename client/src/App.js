import React from "react";
import { Layout } from "antd";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  Navigate,
} from "react-router-dom";

import HelpPage from "./pages/HelpPage";
import SettingsPage from "./pages/Settings";
import { AdminProvider } from "./AdminContext";
import CategoryPage from "./pages/CategoryPage";
import MaterialsPage from "./pages/MaterialsPage";
import ProductAddPage from "./pages/ProductAddPage";
import CustomLayout from "./components/CustomLayout";
import ProductListPage from "./pages/ProductsListPage";
import ImportPreviewPage from "./pages/ImportPreviewPage";
import ProductImportPage from "./pages/ProductImportPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import MaterialCategoryPage from "./pages/MaterialCategoryPage";
import Simulation2 from "./pages/SimulationStackedBar";
import Simulation3 from "./pages/SimulationWaterfall";
import Simulation4 from "./pages/SimulationStart";
import SimulationOverviewPage from "./pages/SimulationOverviewPage";
import PdfReportPage from "./pages/PdfReportPage";

import "./css/index.css";
import SupplierList from "./components/Supplier/SupplierList";

const { Content } = Layout;

const App = () => {
  return (
    <AdminProvider>
      <Router>
        <Routes>
          {/* Routes without CustomLayout */}
          <Route path="/pdf/:simulation_id" element={<PdfReportPage />} />

          {/* Routes with CustomLayout */}
          <Route
            path="*"
            element={
              <CustomLayout>
                <Content style={{ margin: "24px 16px 0", overflow: "initial" }}>
                  <div className="site-layout-content">
                    <Routes>
                      <Route
                        path="/"
                        element={<Navigate replace to="/simulations" />}
                      />
                      <Route path="/categories" element={<CategoryPage />} />
                      <Route
                        path="/material-categories"
                        element={<MaterialCategoryPage />}
                      />
                      <Route path="/materials" element={<MaterialsPage />} />
                      <Route path="/products" element={<ProductListPage />} />
                      <Route
                        path="/products/testm"
                        element={<ProductImportPage />}
                      />
                      <Route
                        path="/products/:id"
                        element={<ProductDetailsPage />}
                      />
                      <Route
                        path="/products/new"
                        element={<ProductAddPage />}
                      />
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
                      <Route
                        path="/simulations"
                        element={<SimulationOverviewPage />}
                      />
                      <Route path="/suppliers" element={<SupplierList />} />
                    </Routes>
                  </div>
                </Content>
              </CustomLayout>
            }
          />
        </Routes>
      </Router>
    </AdminProvider>
  );
};

export default App;
