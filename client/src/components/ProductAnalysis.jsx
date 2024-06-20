import React from 'react';
import { Row, Col, Card, Button, Table, Progress, Space } from 'antd';
import CustomLayout from './Layout';


const dataSource = [
  {
    key: '1',
    partName: 'Motor',
    componentNumber: 'P1141701',
    material: 'Steel',
    emissionCategory: '1.27 kg CO₂e',
    quantity: 1,
    materialCarbonFootprint: '1.27 kg CO₂e',
  },
  // Fügen Sie hier mehr Daten hinzu...
];

const columns = [
  {
    title: 'Part Name',
    dataIndex: 'partName',
    key: 'partName',
  },
  {
    title: 'Component Number',
    dataIndex: 'componentNumber',
    key: 'componentNumber',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Material',
    dataIndex: 'material',
    key: 'material',
  },
  {
    title: 'Emission category',
    dataIndex: 'emissionCategory',
    key: 'emissionCategory',
  },
  {
    title: 'Quantity',
    dataIndex: 'quantity',
    key: 'quantity',
  },
  {
    title: 'Material carbon footprint',
    dataIndex: 'materialCarbonFootprint',
    key: 'materialCarbonFootprint',
  },
];


const ProductAnalysis = () => {
  return (
    <CustomLayout>
      <Row gutter={16}>
        <Col span={24}>
        <Card title={
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Labeling machine</span>
              <Space>
                <Button type="primary" style={{ marginRight: 8 }}>Edit product</Button>
                <Button>Add simulation</Button>
              </Space>
            </div>
          } />
        </Col>
        <Col span={12}>
          <Card title="Product Carbon Footprint">
            <h1>7,016.56 kg CO₂e</h1>
            <p>3.29 kg CO₂e/kg for the material of the machine</p>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Product information">
            <img src="path/to/labeling-machine.jpg" alt="Labeling machine" style={{ width: '100%' }} />
            <p>Part list entries: 20.737</p>
            <p>Purchase time: 2022</p>
            <p>Weight: 2.13t</p>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Top emission part lists">
            {/* Progress and Button components go here */}
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Product emission by scope">
            {/* Content goes here */}
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Telusio PCF Report">
            {/* Content goes here */}
          </Card>
        </Col>
        <Col span={24}>
          <Card title="Detailed part lists">
            <Table dataSource={dataSource} columns={columns} />
          </Card>
        </Col>
      </Row>
    </CustomLayout>
  );
};

export default ProductAnalysis;