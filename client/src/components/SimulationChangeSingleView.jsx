import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Tree, Button, message } from 'antd';
import { DownOutlined } from '@ant-design/icons';

const ComponentTree = ({ product }) => {
    const [components, setComponents] = useState([]);

    useEffect(() => {
        fetchProductComponents(product.id);
    }, [product.id]);

    const fetchProductComponents = async (productId) => {
        try {
            const response = await axios.get(`http://localhost:3001/api/products/${productId}/components`);
            const fetchedComponents = response.data.map((component) => ({
                ...component,
                key: component.id,
            }));
            setComponents(fetchedComponents);
            console.log("Components:", fetchedComponents);
        } catch (error) {
            message.error("Failed to fetch product components");
        }
    };

    const parseTreeData = (node) => {
        return {
            title: (
                <span>
                    {node.name}
                    {node.is_lowest_hierarchy && <Button size="small" style={{ marginLeft: 8 }}>Adjust</Button>}
                </span>
            ),
            key: node.id,
            children: node.children ? node.children.map(parseTreeData) : []
        };
    };

    const treeData = components.length > 0 ? components.map(parseTreeData) : [];

    return (
        <Tree
            showLine
            defaultExpandAll
            switcherIcon={<DownOutlined />}
            treeData={treeData}
        />
    );
};

export default ComponentTree;
