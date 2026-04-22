import React, { useState, useEffect } from 'react';
import { useParams, history } from 'umi';
import { PageContainer } from '@ant-design/pro-layout';
import { Row, Col, Typography, Avatar, Tag, Spin, Button, Divider, Space } from 'antd';
import { ArrowLeftOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import moment from 'moment';
import { getPostBySlug, incrementPostView, getPosts } from '../../services/Blog/blog';
import type { Post } from '../../services/Blog/typings';
import PostCard from './components/PostCard';
import './post-content.less'; // Custom styling for Markdown

const { Title, Text, Paragraph } = Typography;

const PostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchPostDetails(slug);
    }
  }, [slug]);

  const fetchPostDetails = async (postSlug: string) => {
    setLoading(true);
    incrementPostView(postSlug); // Fire and forget request to increase views

    try {
      const { success, data } = await getPostBySlug(postSlug);
      if (success && data) {
        setPost(data);
        fetchRelatedPosts(data);
      } else {
        history.push('/blog/home');
      }
    } catch (error) {
       history.push('/blog/home');
    }
    setLoading(false);
  };

  const fetchRelatedPosts = async (currentPost: Post) => {
    // Basic logic: Fetch posts with the first tag of this post
    if (currentPost.tags && currentPost.tags[0]) {
      try {
        const { success, data } = await getPosts({
           current: 1, 
           pageSize: 3, 
           tag: currentPost.tags[0],
           excludeSlug: currentPost.slug,
           status: 'Published'
        });
        if (success && data) {
          setRelatedPosts(data);
        }
      } catch (error) {}
    }
  };

  if (loading) {
     return <div style={{ textAlign: 'center', padding: '100px 0' }}><Spin size="large" /></div>;
  }

  if (!post) {
      return null;
  }

  return (
    <PageContainer title={false}>
      <div style={{ maxWidth: 1000, margin: '0 auto', background: '#fff', padding: '24px 48px', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <Button 
           type="link" 
           icon={<ArrowLeftOutlined />} 
           onClick={() => history.goBack()}
           style={{ marginBottom: 24, padding: 0 }}
        >
          Quay lại danh sách
        </Button>
        
        <Title level={1} style={{ marginBottom: 24 }}>{post.title}</Title>
        
        <Row align="middle" justify="space-between" style={{ marginBottom: 32 }}>
           <Col>
              <Space size={16}>
                <Avatar src={post.author?.avatar} size={48} />
                <div>
                   <Text strong style={{ fontSize: 16 }}>{post.author?.name}</Text>
                   <br/>
                   <Space size={16} style={{ color: '#8c8c8c' }}>
                      <Space size={4}><CalendarOutlined /> <span>{moment(post.createdAt).format('DD/MM/YYYY HH:mm')}</span></Space>
                      <Space size={4}><EyeOutlined /> <span>{post.views + 1} Lượt xem</span></Space>
                   </Space>
                </div>
              </Space>
           </Col>
        </Row>
        
        <div style={{ marginBottom: 32 }}>
           {post.tagsDetail?.map(tag => (
              <Tag color="cyan" key={tag.id} style={{ fontSize: 14, padding: '4px 12px' }}>
                {tag.name}
              </Tag>
           ))}
        </div>

        {post.avatarUrl && (
            <img 
               src={post.avatarUrl} 
               alt={post.title} 
               style={{ width: '100%', maxHeight: 400, objectFit: 'cover', borderRadius: 12, marginBottom: 48 }}
            />
        )}

        <div className="markdown-body" style={{ fontSize: 16, lineHeight: 1.8 }}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
        
        <Divider style={{ margin: '48px 0' }} />
        
        {/* Author Bio Section */}
        <div style={{ background: '#f9f9f9', padding: 24, borderRadius: 12, display: 'flex', gap: 24 }}>
           <Avatar src={post.author?.avatar} size={84} />
           <div>
              <Title level={4} style={{ marginBottom: 8 }}>{post.author?.name}</Title>
              <Paragraph type="secondary">
                 Đam mê viết lách, lập trình viên frontend thích chia sẻ những kiến thức công nghệ hiện đại. Hy vọng bài viết mang lại giá trị cho bạn.
              </Paragraph>
              <Button type="primary" onClick={() => history.push('/blog/about')}>Xem thông tin tác giả</Button>
           </div>
        </div>

        {/* Related Posts Section */}
        {relatedPosts.length > 0 && (
           <div style={{ marginTop: 64 }}>
              <Title level={3} style={{ marginBottom: 24 }}>Bài viết liên quan</Title>
              <Row gutter={[24, 24]}>
                 {relatedPosts.map(rp => (
                    <Col xs={24} md={8} key={rp.id}>
                       <PostCard post={rp} />
                    </Col>
                 ))}
              </Row>
           </div>
        )}
      </div>
    </PageContainer>
  );
};

export default PostDetail;
