import React from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Row, Col, Typography, Avatar, Card, Tag, Divider, Space, Button } from 'antd';
import { GithubOutlined, LinkedinOutlined, TwitterOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const About: React.FC = () => {
  const skills = ['ReactJS', 'UmiJS', 'Ant Design', 'TypeScript', 'Node.js', 'Express', 'MongoDB'];
  
  return (
    <PageContainer title={false}>
      <div style={{ maxWidth: 1000, margin: '0 auto', background: '#fff', padding: '48px', borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Row gutter={48} align="middle">
          <Col xs={24} md={8} style={{ textAlign: 'center' }}>
            <Avatar 
              src="https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png" 
              size={200} 
              style={{ boxShadow: '0 8px 16px rgba(0,0,0,0.1)' }}
            />
            <Title level={3} style={{ marginTop: 24 }}>Nguyễn Văn A</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>Senior Frontend Developer</Text>
            
            <Space size="large" style={{ marginTop: 24 }}>
              <Button type="text" icon={<GithubOutlined style={{ fontSize: 24, color: '#333' }} />} />
              <Button type="text" icon={<LinkedinOutlined style={{ fontSize: 24, color: '#0077b5' }} />} />
              <Button type="text" icon={<TwitterOutlined style={{ fontSize: 24, color: '#1da1f2' }} />} />
              <Button type="text" icon={<MailOutlined style={{ fontSize: 24, color: '#ea4335' }} />} />
            </Space>
          </Col>
          
          <Col xs={24} md={16}>
            <Title level={2}>Về Tôi</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              Xin chào! Tôi là một lập trình viên đam mê với việc xây dựng các ứng dụng web tối ưu và giao diện người dùng đẹp mắt. Tôi có hơn 5 năm kinh nghiệm làm việc với các hệ sinh thái JavaScript/TypeScript, đặc biệt là ReactJS.
            </Paragraph>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              Blog này được tạo ra để lưu trữ và chia sẻ những kiến thức tôi đã và đang học được trên hành trình theo đuổi công nghệ. Hy vọng nó sẽ mang lại những giá trị hữu ích cho cộng đồng.
            </Paragraph>
            
            <Divider />
            
            <Title level={4}>Kỹ Năng</Title>
            <Space wrap size={[0, 8]}>
              {skills.map(skill => (
                <Tag color="blue" key={skill} style={{ padding: '6px 12px', fontSize: 14 }}>
                  {skill}
                </Tag>
              ))}
            </Space>
            
            <Divider />
            
            <Title level={4}>Dự Án Cá Nhân</Title>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Card hoverable style={{ background: '#fafafa', borderRadius: 8 }}>
                  <Text strong>Personal Blog</Text>
                  <Paragraph type="secondary" style={{ marginTop: 8, marginBottom: 0 }}>
                    Hệ thống Blog xây dựng trên UmiJS & Ant Design với đầy đủ chức năng quản trị.
                  </Paragraph>
                </Card>
              </Col>
              <Col xs={24} sm={12}>
                <Card hoverable style={{ background: '#fafafa', borderRadius: 8 }}>
                  <Text strong>Travel Planner</Text>
                  <Paragraph type="secondary" style={{ marginTop: 8, marginBottom: 0 }}>
                    Ứng dụng quản lý lịch trình du lịch thông minh với biểu đồ trực quan.
                  </Paragraph>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </PageContainer>
  );
};

export default About;
