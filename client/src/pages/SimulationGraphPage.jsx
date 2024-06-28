import React from 'react';
import WaterfallChartMaterials from '../components/WaterfallChartMaterials';
import WaterfallChartComponents from '../components/WaterfallChartComponents';
import { Row, Col } from 'antd';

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
