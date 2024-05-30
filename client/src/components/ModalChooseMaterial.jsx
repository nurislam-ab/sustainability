import React, { useState } from 'react';
import { Modal, Button, Input, Radio, List, message } from 'antd';
import { useEffect } from 'react';
import axios from 'axios';


const ModalChooseMaterial = ({ isOpen, onClose, onSelectMaterial }) => {
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [materials, setMaterial] = useState(null);

const [loading, setLoading] = useState(false); 
useEffect(() => {
  
  fetchMaterial();

}, [materials]);

const fetchMaterial = async () => {
  try {
    const response = await axios.get(
      "http://localhost:3001/api/materials"
    );
    setMaterial(response.data);
  } catch (error) {
    message.error("Failed to fetch materials");
  }
};
const handleConfirm = () => {
    onSelectMaterial(selectedMaterial);
    onClose();
  }

  return (
    <Modal
      title="Choose an alternative material"
      visible={isOpen}
      onCancel={onClose}
      footer={[
        <Button key="confirm" type="primary" onClick={handleConfirm}>
          Confirm
        </Button>,
      ]}
    >
      <p>You can choose an alternative material and the adjusted product carbon footprint will be shown in the right column.</p>
      <Input.Search placeholder="Search" style={{ marginBottom: '20px' }} />
      <List
        dataSource={materials}
        renderItem={item => (
          <List.Item>
            <Radio.Group onChange={() => setSelectedMaterial(item)}>
              <Radio value={item.name}>
                {item.name} - {item.emissionCategory} - {item.mcf} kg CO₂e per kg
              </Radio>
            </Radio.Group>
          </List.Item>
        )}
      />
    </Modal>
  );
};

export default ModalChooseMaterial;


