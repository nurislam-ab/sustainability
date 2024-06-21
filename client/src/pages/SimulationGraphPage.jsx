import React from 'react';
import WaterfallChartMaterials from '../components/WaterfallChartMaterials';
import WaterfallChartComponents from '../components/WaterfallChartComponents';
import { Row, Col } from 'antd';

const SimulationGraphPage = ({ originalData, adjustedData }) => {
  return (
    <div>
      <Row gutter={16}>
        <Col span={12}>
          <WaterfallChartMaterials originalData={originalData} adjustedData={adjustedData} />
        </Col>
        <Col span={12}>
          <WaterfallChartComponents originalData={originalData} adjustedData={adjustedData} />
        </Col>
      </Row>
    </div>
  );
};

export default SimulationGraphPage;
