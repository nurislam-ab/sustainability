import React, { useState, useEffect } from 'react';
import { Modal, Button, Input, Radio, List, message } from 'antd';
import axios from 'axios';

const ModalChooseMaterial = ({ isOpen, onClose, onSelectMaterial }) => {
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    const [materials, setMaterials] = useState([]);

    useEffect(() => {
        fetchMaterials();
    }, []);

    const fetchMaterials = async () => {
        try {
            const response = await axios.get("http://localhost:3001/api/materials");
            setMaterials(response.data);
        } catch (error) {
            message.error("Failed to fetch materials");
        }
    };

    const handleOk = () => {
        if (selectedMaterial) {
            onSelectMaterial(selectedMaterial);
        } else {
            message.error("Please select a material");
        }
    };

    return (
        <Modal
            title="Choose an alternative material"
            visible={isOpen}
            onCancel={onClose}
            footer={[
                <Button key="cancel" onClick={onClose}>
                    Cancel
                </Button>,
                <Button key="confirm" type="primary" onClick={handleOk}>
                    Confirm
                </Button>,
            ]}
        >
            <p>You can choose an alternative material and the adjusted product carbon footprint will be shown in the right column.</p>
            <Input.Search placeholder="Search" style={{ marginBottom: '20px' }} />
            <List
                dataSource={materials}
                renderItem={item => (
                    <List.Item
                        onClick={() => setSelectedMaterial(item)}
                        style={{ background: selectedMaterial?.id === item.id ? '#e6f7ff' : 'transparent', cursor: 'pointer' }}
                    >
                        <Radio checked={selectedMaterial?.id === item.id}>
                            {item.name} - {item.emissionCategory} - {item.mcf} kg CO₂e per kg
                        </Radio>
                    </List.Item>
                )}
            />
        </Modal>
    );
};

export default ModalChooseMaterial;
