import React from 'react';
import { Card, Avatar, Tag, Typography, Space } from 'antd';
import { CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import { history } from 'umi';
import type { Post } from '../../../services/Blog/typings';
import moment from 'moment';

const { Title, Paragraph, Text } = Typography;

interface PostCardProps {
  post: Post;
  onTagClick?: (tagId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onTagClick }) => {
  return (
    <Card
      hoverable
      style={{ borderRadius: 12, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column', transition: 'all 0.3s ease' }}
      bodyStyle={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '20px' }}
      cover={
        <img
          alt={post.title}
          src={post.avatarUrl || 'https://via.placeholder.com/400x200'}
          style={{ height: 200, objectFit: 'cover' }}
          onClick={() => history.push(`/blog/post/${post.slug}`)}
        />
      }
    >
      <div style={{ marginBottom: 12 }}>
        {post.tagsDetail?.map((tag) => (
          <Tag 
            color="blue" 
            key={tag.id} 
            style={{ cursor: 'pointer', borderRadius: 4 }}
            onClick={(e) => {
              e.stopPropagation();
              if (onTagClick) onTagClick(tag.id);
            }}
          >
            {tag.name}
          </Tag>
        ))}
      </div>

      <Title 
        level={4} 
        style={{ marginTop: 0, marginBottom: 12, cursor: 'pointer' }}
        onClick={() => history.push(`/blog/post/${post.slug}`)}
      >
        {post.title}
      </Title>

      <Paragraph type="secondary" ellipsis={{ rows: 3 }} style={{ flex: 1 }}>
        {post.excerpt}
      </Paragraph>

      <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Space>
          <Avatar src={post.author?.avatar} size="small" />
          <Text strong style={{ fontSize: 12 }}>{post.author?.name}</Text>
        </Space>
        
        <Space size={16} style={{ color: '#8c8c8c', fontSize: 13 }}>
          <Space size={4}>
            <CalendarOutlined />
            <span>{moment(post.createdAt).format('DD/MM/YYYY')}</span>
          </Space>
          <Space size={4}>
            <EyeOutlined />
            <span>{post.views}</span>
          </Space>
        </Space>
      </div>
    </Card>
  );
};

export default PostCard;
