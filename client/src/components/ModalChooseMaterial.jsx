/**
 * ModalChooseMaterial.jsx
 * 
 * This file defines the ModalChooseMaterial component which renders a modal for choosing an alternative material
 * for a selected component. The component allows searching, sorting, and filtering materials, and handles the selection
 * of a new material with optional weight and quantity adjustments.
 */

import React, { useState, useEffect } from 'react';
import { Modal, Button, Input, Radio, List, message, Tooltip } from 'antd';
import '../css/SimulationModal.css';
import { api } from '../utils/api';

/**
 * ModalChooseMaterial
 * 
 * Renders a modal for choosing an alternative material for a selected component.
 * 
 * @param {Object} props - The component props.
 * @param {boolean} props.isOpen - Whether the modal is open.
 * @param {function} props.onClose - Function to close the modal.
 * @param {function} props.onSelectMaterial - Function to handle the selection of a new material.
 * @param {Object} props.selectedNode - The selected component node.
 * @param {Object} props.selectedOriginalMaterial - The originally selected material.
 * @param {boolean} props.singleView - Flag indicating if the view is single or overall.
 * @returns {JSX.Element} The ModalChooseMaterial component.
 */
const ModalChooseMaterial = ({ isOpen, onClose, onSelectMaterial, selectedNode, selectedOriginalMaterial, singleView }) => {
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    const [materials, setMaterials] = useState([]);
    const [sortedMaterials, setSortedMaterials] = useState([]);
    const [filteredMaterials, setFilteredMaterials] = useState([]);
    const [weight, setWeight] = useState("");
    const [quantity, setQuantity] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    // Fetch materials when the component mounts
    useEffect(() => {
        fetchMaterials();
    }, []);
    
    // Update weight and quantity when selectedNode or selectedOriginalMaterial changes
    useEffect(() => {
        if (selectedNode || selectedOriginalMaterial) {
            setWeight(selectedNode ? selectedNode.weight : '');
            setQuantity(selectedNode ? selectedNode.quantity : '');
            sortMaterials(materials);
        } 
    }, [selectedNode, selectedOriginalMaterial, materials]);

    // Filter materials when the search term changes
    useEffect(() => {
        filterMaterials(searchTerm);
    }, [searchTerm, sortedMaterials]);

    /**
     * fetchMaterials
     * 
     * Fetches the materials from the API.
     */
    const fetchMaterials = async () => {
        try {
            const response = await api.get("/materials");
            setMaterials(response.data);
        } catch (error) {
            message.error("Failed to fetch materials");
        }
    };

    /**
     * sortMaterials
     * 
     * Sorts the materials based on the selected node or original material.
     * 
     * @param {Array} materials - The array of materials to be sorted.
     */
    const sortMaterials = (materials) => {
        if (selectedNode && selectedNode.componentMaterial) {
            const sameCategory = [];
            const otherCategory = [];
            const selectedCategoryId = selectedNode.componentMaterial.category_id;

            materials.forEach(material => {
                // Exclude the material that is the same as the selectedNode
                if (material.name === selectedNode.componentMaterial.name) {
                    return;
                } else if (material.materialCategory.id === selectedCategoryId) {
                    sameCategory.push(material);
                } else {
                    otherCategory.push(material);
                }
            });

            const sorted = [...sameCategory, ...otherCategory];
            setSortedMaterials(sorted);
            setFilteredMaterials(sorted);
        } else if (!singleView){
            const sameCategory = [];
            const otherCategory = [];
            const selectedCategoryId = selectedOriginalMaterial.category_id;

            materials.forEach(material => {
                // Exclude the material that is the same as the selectedMaterial
                if (material.name === selectedOriginalMaterial.materialName) {
                    return;
                }  else if (material.materialCategory.id === selectedCategoryId) {
                    sameCategory.push(material);
                } else {
                    otherCategory.push(material);
                }
            });

            const sorted = [...sameCategory, ...otherCategory];
            setSortedMaterials(sorted);
            setFilteredMaterials(sorted);
        } else {
            setSortedMaterials(materials);
            setFilteredMaterials(materials);
        }
    };

    /**
     * filterMaterials
     * 
     * Filters the materials based on the search term.
     * 
     * @param {string} searchTerm - The search term to filter materials.
     */
    const filterMaterials = (searchTerm) => {
        if (searchTerm) {
            const filtered = sortedMaterials.filter(material =>
                material.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredMaterials(filtered);
        } else {
            setFilteredMaterials(sortedMaterials);
        }
    };

    /**
     * handleSearch
     * 
     * Handles the search input change.
     * 
     * @param {string} value - The search input value.
     */
    const handleSearch = (value) => {
        setSearchTerm(value);
    };

    /**
     * handleOk
     * 
     * Handles the confirmation of material selection.
     */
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
            title={<div style={{ textAlign: 'center' }}>Choose an alternative material</div>}
            open={isOpen}
            onCancel={onClose}
            styles={{ maxHeight: '70vh', overflowY: 'auto' }}
            footer={[
                <Button key="cancel" onClick={onClose}>
                    Cancel
                </Button>,
                <Button key="confirm" type="primary" onClick={handleOk}>
                    Confirm
                </Button>,
            ]}
        >
            <div className="modal-content">
                <p className="modal-title">You can choose an alternative material and the adjusted product carbon footprint will be shown in the right column.</p>
                <Input.Search
                    placeholder="Search materials"
                    onSearch={handleSearch}
                    onChange={(e) => handleSearch(e.target.value)}
                    style={{ marginBottom: '20px' }}
                />
                <div className="material-list-header">
                    <div>Material</div>
                    <div>Supplier</div>
                    <div>Emission category</div>
                    <div>Mcf (kg CO₂e per kg)</div>
                    <div>Choose</div>
                </div>
                <div className="scrollable-list">
                    <List
                        dataSource={filteredMaterials}
                        renderItem={(item) => (
                            <List.Item
                                onClick={() => setSelectedMaterial(item)}
                                className={`material-list-item ${selectedMaterial?.id === item.id ? 'selected' : ''}`}
                            >
                                <div>{item.name}</div>
                                <div>{item.supplier?.name || 'Not defined'}</div>
                                <div>{item.materialCategory.name}</div>
                                <div>{item.factor_value}</div>
                                <div>
                                    <Radio checked={selectedMaterial?.id === item.id} />
                                    {(item.materialCategory.id === selectedNode?.componentMaterial.category_id || item.materialCategory.id === selectedOriginalMaterial?.category_id) && (
                                        <span className="material-category-label">Fit</span>
                                    )}
                                </div>
                            </List.Item>
                        )}
                    />
                </div>
                {singleView && (
                    <div style={{ marginTop: '20px' }}>
                        <label>Weight (kg):</label>
                        <Tooltip title="Enter weight in format 0.75">
                            <Input
                                value={weight}
                                placeholder="0.75"
                                onChange={(e) => setWeight(e.target.value)}
                                style={{ marginTop: '5px', marginBottom: '10px' }}
                            />
                        </Tooltip>
                        <label>Quantity:</label>
                        <Tooltip title="Enter quantity in format 1.5">
                            <Input
                                value={quantity}
                                placeholder="1.5"
                                onChange={(e) => setQuantity(e.target.value)}
                                style={{ marginTop: '5px' }}
                            />
                        </Tooltip>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default ModalChooseMaterial;
