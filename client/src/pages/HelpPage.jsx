import React from 'react';
import CustomLayout from '../components/CustomLayout';
import { Layout, Typography, Divider } from 'antd';
const { Header } = Layout;
const { Title, Paragraph } = Typography;

const HelpPage = () => {
  return (
   <div>
      <Header>
      <h1>Help Page</h1>
      </Header>
      <Divider />
      <Title level={2}>Frequently Asked Questions</Title>
      <Title level={3}>Question 1</Title>
      <Paragraph>
        Answer to question 1.
      </Paragraph>
      <Title level={3}>Question 2</Title>
      <Paragraph>
        Answer to question 2.
      </Paragraph>
      {/* Add more questions as needed */}
      <Divider />
      <Title level={2}>Contact</Title>
      <Paragraph>
        For further questions, please contact us at:
      </Paragraph>
      <Paragraph>
        Email: example@example.com
      </Paragraph>
      <Paragraph>
        Phone: 123-456-7890
      </Paragraph>
      </div>
  );
};

export default HelpPage;