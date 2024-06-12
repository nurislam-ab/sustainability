import React, { useState, useEffect } from 'react';
import { Modal, Button, Input, Radio, List, message, InputNumber } from 'antd'; // Import InputNumber
import axios from 'axios';

const ModalChooseMaterial = ({ isOpen, onClose, onSelectMaterial }) => {
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    const [materials, setMaterials] = useState([]);
    const [weight, setWeight] = useState(0); // State for weight
    const [quantity, setQuantity] = useState(0); // State for quantity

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
            onSelectMaterial(selectedMaterial, weight, quantity); // Pass weight and quantity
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
            <div style={{ marginTop: '20px' }}>
                <div style={{ marginBottom: '10px' }}>
                    <span>Weight (kg): </span>
                    <InputNumber min={0} value={weight} onChange={(value) => setWeight(value)} />
                </div>
                <div>
                    <span>Quantity: </span>
                    <InputNumber min={0} value={quantity} onChange={(value) => setQuantity(value)} />
                </div>
            </div>
        </Modal>
    );
};

export default ModalChooseMaterial;