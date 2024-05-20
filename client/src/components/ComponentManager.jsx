import React, { useState, useEffect } from "react";
import {
  Button,
  Tree,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  message,
} from "antd";
import { PlusOutlined, DeleteOutlined, SaveOutlined } from "@ant-design/icons";
import axios from "axios";

const { TreeNode } = Tree;
const { Option } = Select;

const ComponentManager = ({ productId, setIsChanged }) => {
  const [components, setComponents] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [tempId, setTempId] = useState(-1); // Temporary ID for new components
  const [isChanged, setIsChangedInternal] = useState(false); // Track changes

  useEffect(() => {
    fetchMaterials();
    fetchComponents();
  }, []);

  useEffect(() => {
    setIsChanged(isChanged);
  }, [isChanged]);

  const fetchMaterials = async () => {
    try {
      const response = await axios.get("http://localhost:3001/api/materials");
      setMaterials(response.data);
    } catch (error) {
      message.error("Failed to fetch materials");
    }
  };

  const fetchComponents = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/products/${productId}/components`
      );
      setComponents(buildHierarchy(response.data));
    } catch (error) {
      message.error("Failed to fetch components");
    }
  };

  const buildHierarchy = (components) => {
    const map = {};
    const roots = [];

    components.forEach((component) => {
      map[component.id] = { ...component, children: [] };
    });

    components.forEach((component) => {
      if (component.parent_id) {
        if (map[component.parent_id]) {
          map[component.parent_id].children.push(map[component.id]);
        }
      } else {
        roots.push(map[component.id]);
      }
    });

    return roots;
  };

  const handleAddComponent = () => {
    const newComponent = {
      id: tempId,
      product_id: productId,
      parent_id: null,
      level: 2,
      name: "",
      quantity: null,
      weight: null,
      total_quantity_mcf: null,
      is_lowest_hierarchy: false,
      material_id: null,
      children: [],
    };
    setComponents([...components, newComponent]);
    setTempId(tempId - 1); // Decrement tempId for next new component
    setIsChangedInternal(true); // Mark as changed
  };

  const handleAddChildComponent = async (parentId) => {
    const parentComponent = findComponentById(parentId, components);
    if (!parentComponent) {
      console.error(`Parent component with id ${parentId} not found`);
      return;
    }

    // Save the parent component if it's new (id < 0)
    if (parentComponent.id < 0) {
      try {
        const response = await axios.post(
          "http://localhost:3001/api/components",
          parentComponent
        );
        parentComponent.id = response.data.id;
        setComponents([...components]);
        setIsChangedInternal(true); // Mark as changed
      } catch (error) {
        message.error("Failed to save parent component");
        return;
      }
    }

    const newChild = {
      id: tempId,
      product_id: productId,
      parent_id: parentComponent.id,
      level: parentComponent.level + 1,
      name: "",
      quantity: null,
      weight: null,
      total_quantity_mcf: null,
      is_lowest_hierarchy: false,
      material_id: null,
      children: [],
    };
    parentComponent.children.push(newChild);
    setComponents([...components]);
    setTempId(tempId - 1); // Decrement tempId for next new component
    setIsChangedInternal(true); // Mark as changed
  };

  const findComponentById = (id, components) => {
    for (const component of components) {
      if (component.id === id) {
        return component;
      }
      if (component.children) {
        const found = findComponentById(id, component.children);
        if (found) {
          return found;
        }
      }
    }
    return null;
  };

  const handleSaveComponent = async (updatedComponent) => {
    try {
      if (updatedComponent.id < 0) {
        // Handle saving of new components
        await axios.post(
          "http://localhost:3001/api/components",
          updatedComponent
        );
      } else {
        await axios.put(
          `http://localhost:3001/api/components/${updatedComponent.id}`,
          updatedComponent
        );
      }
      fetchComponents();
      setIsChangedInternal(false); // Reset change status
    } catch (error) {
      message.error("Failed to save component");
    }
  };

  const handleDeleteComponent = async (componentId) => {
    try {
      await axios.delete(`http://localhost:3001/api/components/${componentId}`);
      fetchComponents();
    } catch (error) {
      message.error("Failed to delete component");
    }
  };

  const handleGlobalSave = async () => {
    try {
      await axios.post(
        `http://localhost:3001/api/products/${productId}/components`,
        { components }
      );
      setIsChangedInternal(false);
      message.success("Components saved successfully");
    } catch (error) {
      message.error("Failed to save components");
    }
  };

  const renderComponents = (components) => {
    return components.map((component) => (
      <TreeNode
        key={component.id}
        title={
          <ComponentRow
            component={component}
            materials={materials}
            onAddChild={() => handleAddChildComponent(component.id)}
            onDelete={handleDeleteComponent}
            onChange={(updatedComponent) =>
              handleSaveComponent(updatedComponent)
            }
          />
        }
      >
        {component.children && renderComponents(component.children)}
      </TreeNode>
    ));
  };

  return (
    <div>
      <Button
        icon={<PlusOutlined />}
        onClick={handleAddComponent}
        style={{ marginBottom: "10px" }}
      >
        Add new component
      </Button>
      <Tree>{renderComponents(components)}</Tree>
      {isChanged && (
        <Button
          type="primary"
          onClick={handleGlobalSave}
          style={{ marginTop: "10px" }}
        >
          Save All Components
        </Button>
      )}
    </div>
  );
};

const ComponentRow = ({
  component,
  materials,
  onAddChild,
  onDelete,
  onChange,
}) => {
  const [form] = Form.useForm();
  const [isLowestHierarchy, setIsLowestHierarchy] = useState(
    component.is_lowest_hierarchy
  );

  const handleIsLowestHierarchyChange = (checked) => {
    setIsLowestHierarchy(checked);
    onChange({
      ...component,
      is_lowest_hierarchy: checked,
    });
  };

  const handleSave = (values) => {
    onChange({
      ...component,
      ...values,
      is_lowest_hierarchy: isLowestHierarchy,
    });
  };

  return (
    <Form
      form={form}
      layout="inline"
      initialValues={{ ...component, is_lowest_hierarchy: isLowestHierarchy }}
      onFinish={handleSave}
    >
      <Form.Item
        name="name"
        rules={[{ required: true, message: "Please input component name!" }]}
      >
        <Input placeholder="Component Name" />
      </Form.Item>
      <Form.Item
        name="quantity"
        rules={[{ required: true, message: "Please input quantity!" }]}
      >
        <InputNumber placeholder="Quantity" />
      </Form.Item>
      <Form.Item
        name="weight"
        rules={[{ required: true, message: "Please input weight!" }]}
      >
        <InputNumber placeholder="Weight" />
      </Form.Item>
      <Form.Item
        name="total_quantity_mcf"
        rules={[
          { required: true, message: "Please input total quantity MCF!" },
        ]}
      >
        <InputNumber placeholder="Total Quantity MCF" />
      </Form.Item>
      <Form.Item name="is_lowest_hierarchy" valuePropName="checked">
        <Switch
          checked={isLowestHierarchy}
          onChange={handleIsLowestHierarchyChange}
        />
      </Form.Item>
      {isLowestHierarchy && (
        <Form.Item
          name="material_id"
          rules={[{ required: true, message: "Please select a material!" }]}
        >
          <Select showSearch placeholder="Select Material">
            {materials.map((material) => (
              <Option key={material.id} value={material.id}>
                {material.name}
              </Option>
            ))}
          </Select>
        </Form.Item>
      )}
      {!isLowestHierarchy && (
        <Button type="dashed" icon={<PlusOutlined />} onClick={onAddChild} />
      )}
      <Button
        type="danger"
        icon={<DeleteOutlined />}
        onClick={() => onDelete(component.id)}
      />
      <Button type="primary" htmlType="submit" icon={<SaveOutlined />} />
    </Form>
  );
};

export default ComponentManager;
