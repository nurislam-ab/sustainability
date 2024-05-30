import React, { useState } from 'react';
import { Modal, Button, Input, Radio, List, message } from 'antd';
import { useEffect } from 'react';
import axios from 'axios';


const ModalChooseMaterial = ({ isOpen, onClose, materials, onSelectMaterial }) => {
  const [selectedMaterial, setSelectedMaterial] = useState(null);

const [loading, setLoading] = useState(false); 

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


<ModalChooseMaterial 
        isOpen={isChooseModalOpen} 
        onClose={() => setChooseModalOpen(false)} 
        materials={materials} 
        onSelectMaterial={(material) => console.log('Selected Material:', material)}
      />