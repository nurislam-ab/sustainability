// import React, { useState } from "react";
// import { Form, Input, InputNumber, Button, Select, Switch } from "antd";
// import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";

// const { Option } = Select;

// const ComponentRow = ({
//   component,
//   materials,
//   onAddChild,
//   onDelete,
//   onChange,
// }) => {
//   const [isLowestHierarchy, setIsLowestHierarchy] = useState(
//     component.is_lowest_hierarchy
//   );

//   const handleIsLowestHierarchyChange = (checked) => {
//     setIsLowestHierarchy(checked);
//     onChange();
//   };

//   const handleSave = (values) => {
//     onChange({
//       ...component,
//       ...values,
//       is_lowest_hierarchy: isLowestHierarchy,
//     });
//   };

//   return (
//     <Form
//       layout="inline"
//       initialValues={{ ...component, is_lowest_hierarchy: isLowestHierarchy }}
//       onFinish={handleSave}
//     >
//       <Form.Item
//         name="name"
//         rules={[{ required: true, message: "Please input component name!" }]}
//       >
//         <Input placeholder="Component Name" />
//       </Form.Item>
//       <Form.Item
//         name="quantity"
//         rules={[{ required: true, message: "Please input quantity!" }]}
//       >
//         <InputNumber placeholder="Quantity" />
//       </Form.Item>
//       <Form.Item
//         name="weight"
//         rules={[{ required: true, message: "Please input weight!" }]}
//       >
//         <InputNumber placeholder="Weight" />
//       </Form.Item>
//       <Form.Item
//         name="total_quantity_mcf"
//         rules={[
//           { required: true, message: "Please input total quantity MCF!" },
//         ]}
//       >
//         <InputNumber placeholder="Total Quantity MCF" />
//       </Form.Item>
//       <Form.Item name="is_lowest_hierarchy" valuePropName="checked">
//         <Switch
//           checked={isLowestHierarchy}
//           onChange={handleIsLowestHierarchyChange}
//         />
//       </Form.Item>
//       {isLowestHierarchy && (
//         <Form.Item
//           name="material_id"
//           rules={[{ required: true, message: "Please select a material!" }]}
//         >
//           <Select showSearch placeholder="Select Material">
//             {materials.map((material) => (
//               <Option key={material.id} value={material.id}>
//                 {material.name}
//               </Option>
//             ))}
//           </Select>
//         </Form.Item>
//       )}
//       {!isLowestHierarchy && (
//         <Button type="dashed" icon={<PlusOutlined />} onClick={onAddChild} />
//       )}
//       <Button
//         type="danger"
//         icon={<DeleteOutlined />}
//         onClick={() => onDelete(component.id)}
//       />
//     </Form>
//   );
// };

// export default ComponentRow;
