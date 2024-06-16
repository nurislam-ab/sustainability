import React, { useState, useEffect } from 'react';
import { Modal, Button, Input, Radio, List, message } from 'antd';
import axios from 'axios';

const ModalChooseMaterial = ({ isOpen, onClose, onSelectMaterial, selectedNode, singleView }) => {
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    const [materials, setMaterials] = useState([]);
    const [weight, setWeight] = useState("");
    const [quantity, setQuantity] = useState("");

    useEffect(() => {
        fetchMaterials();
    }, []);

    useEffect(() => {
        if (selectedNode) {
            setWeight(selectedNode.weight);
            setQuantity(selectedNode.quantity);
        }
    }, [selectedNode]);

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
            const adjustedMaterial = {
                ...selectedMaterial,
                adjustedWeight: weight,
                adjustedQuantity: quantity,
            };
            onSelectMaterial(adjustedMaterial);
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
                            {item.name} - {item.emissionCategory} - {item.factor_value} kg CO₂e per kg
                        </Radio>
                    </List.Item>
                )}
            />
            {singleView && (
            <div style={{ marginTop: '20px' }}>
                <label>Weight (kg):</label>
                <Input 
                    value={weight} 
                    onChange={(e) => setWeight(e.target.value)} 
                    style={{ marginTop: '5px', marginBottom: '10px' }} 
                />
                <label>Quantity:</label>
                <Input 
                    value={quantity} 
                    onChange={(e) => setQuantity(e.target.value)} 
                    style={{ marginTop: '5px' }} 
                />
            </div>
            )}
        </Modal>
    );
};

export default ModalChooseMaterial;