import { Button } from "antd";
import styled from "styled-components";

const ButtonsWrapper = styled.div`
  display: flex;
  gap: 15px;
`;

const ChangeButton = styled(Button)`
  background-color: transparent !important;
  border: 2px solid #002766 !important;

  &:hover {
    background-color: #002766 !important;
    color: #fff !important;
  }
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;

  background: #fff;
  padding: 5px 20px;
  align-items: center;
  color: #002766;
  border-radius: 5px;
`;

const FooterContainer = styled.div`
  position: sticky;
  color: white;
  padding: 18px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1000;
  transition: height 0.3s;
  max-width: 768px;
  margin: 0 auto;
  bottom: 15px;
  left: 0;
  right: 0;
  border-radius: 10px;
`;

const FooterContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;
  width: 100%;
`;

const FooterButton = styled(Button)`
  background-color: #ff4d4f !important;
  color: #fff !important;
  padding: 25px 10px;
  display: flex;
  align-items: center;
  border: 2px solid transparent;

  &:hover {
    color: #ff4d4f !important;
    background-color: #fff !important;
    border-color: #ff4d4f !important;
    border: 2px solid #ff4d4f;
  }
`;

const DeleteButton = styled(Button)`
  color: #ff4d4f !important;
  padding: 0;
  display: flex;
  align-items: center;
  border: 2px solid transparent;
  transition: 0.3s;
  border-radius: 0;

  &:hover {
    color: #fff !important;
    border-bottom: 2px solid #ff4d4f !important;
    background-color: transparent !important;
  }
`;

const ClpExpButton = styled(Button)`
  color: #fff !important;
  padding: 0;
  display: flex;
  align-items: center;
  border: 2px solid transparent;
  transition: 0.3s;
  border-radius: 0;

  &:hover {
    color: #fff !important;
    border-bottom: 2px solid #fff !important;
    background-color: transparent !important;
  }
`;

const ExpandedContent = styled.div`
  margin-top: 10px;
  display: block;
  padding: 10px;
  width: 100%;
  max-width: 768px;
  max-height: 360px;
  overflow-y: auto;
  background: rgba(0, 39, 102, 0.062); // semi-transparent background
  backdrop-filter: blur(10px); // blur effect
  border-radius: 5px;
`;

const ExpandedItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
  list-style: none;
  color: #2c3e50;
  border-bottom: 1px solid rgba(0, 39, 102, 0.1);
  padding-bottom: 5px;
`;

const CollapseWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: #002766;
  padding: 10px;
  margin-left: 10px;
  border-radius: 5px;
`;

const MaterialListContainer = styled.div`
  position: relative;
  margin: 0 auto;
`;

const CategoryListContainer = styled.div`
  position: relative;
  margin: 0 auto;
`;

const MaterialCategoryListContainer = styled.div`
  position: relative;
  margin: 0 auto;
`;

const SupplierListContainer = styled.div`
  position: relative;
  margin: 0 auto;
`;

export {
  SupplierListContainer,
  CategoryListContainer,
  MaterialListContainer,
  MaterialCategoryListContainer,
  ButtonsWrapper,
  PageHeader,
  ChangeButton,
  FooterContainer,
  FooterContent,
  FooterButton,
  DeleteButton,
  ClpExpButton,
  ExpandedContent,
  ExpandedItem,
  CollapseWrapper,
};
