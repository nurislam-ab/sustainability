/**
 * SimulationGraphPage.jsx
 * 
 * This file defines the SimulationGraphPage component which renders two waterfall charts side by side.
 * One chart shows the CO₂e emissions per material, and the other shows the CO₂e emissions per component.
 */

import React from 'react';
import WaterfallChartMaterials from '../components/WaterfallChartMaterials';
import WaterfallChartComponents from '../components/WaterfallChartComponents';
import { Row, Col } from 'antd';

/**
 * SimulationGraphPage
 * 
 * Renders two waterfall charts side by side: one for materials and one for components.
 * 
 * @param {Object} props - The component props.
 * @param {Array} props.materialOriginalData - The original data for materials.
 * @param {Array} props.materialAdjustedData - The adjusted data for materials.
 * @param {Array} props.componentOriginalData - The original data for components.
 * @param {Array} props.componentAdjustedData - The adjusted data for components.
 * @returns {JSX.Element} The SimulationGraphPage component.
 */
const SimulationGraphPage = ({ materialOriginalData, materialAdjustedData, componentOriginalData, componentAdjustedData }) => {
  return (
    <div>
      <Row gutter={16}>
        <Col span={12}>
          <WaterfallChartMaterials originalData={materialOriginalData} adjustedData={materialAdjustedData} />
        </Col>
        <Col span={12}>
          <WaterfallChartComponents originalData={componentOriginalData} adjustedData={componentAdjustedData} />
        </Col>
      </Row>
    </div>
  );
};

export default SimulationGraphPage;
