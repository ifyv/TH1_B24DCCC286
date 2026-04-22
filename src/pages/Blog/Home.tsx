import React, { useState, useEffect, useCallback } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Input, Row, Col, Pagination, Spin, Tag, Typography, Empty, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import debounce from 'lodash/debounce';
import { getPosts, getTags } from '../../services/Blog/blog';
import type { Post, Tag as TagType } from '../../services/Blog/typings';
import PostCard from './components/PostCard';

const { Title, Text } = Typography;

const BlogHome: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [tags, setTags] = useState<TagType[]>([]);
  const [loading, setLoading] = useState(false);
  
  const [current, setCurrent] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 9;
  
  const [keyword, setKeyword] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      const { success, data } = await getTags();
      if (success && data) {
        setTags(data);
      }
    } catch (error) {}
  };

  const fetchPosts = async (params: { current: number; pageSize: number; title?: string; tag?: string; status?: string }) => {
    setLoading(true);
    try {
      const { success, data, total: t } = await getPosts(params);
      if (success && data) {
        setPosts(data);
        if (t !== undefined) setTotal(t);
      }
    } catch (error) {}
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetch = useCallback(
    debounce((k: string, t: string | null, c: number) => {
      fetchPosts({
        current: c,
        pageSize,
        title: k || undefined,
        tag: t || undefined,
        status: 'Published' // Only fetching published posts
      });
    }, 300),
    []
  );

  useEffect(() => {
    debouncedFetch(keyword, selectedTag, current);
    // Cleanup debounce
    return () => debouncedFetch.cancel();
  }, [keyword, selectedTag, current, debouncedFetch]);

  return (
    <PageContainer title={false}>
      <div style={{ padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48, marginTop: 24 }}>
          <Title level={1} style={{ fontSize: 42, color: '#1890ff', marginBottom: 16 }}>Khám Phá Blog</Title>
          <Text type="secondary" style={{ fontSize: 18 }}>Chia sẻ kiến thức, kinh nghiệm và hành trình lập trình của tôi.</Text>
        </div>

        <Row gutter={24}>
          <Col xs={24} md={6}>
            <div style={{ background: '#fff', padding: 24, borderRadius: 12, position: 'sticky', top: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <Title level={4} style={{ marginBottom: 16 }}>Tìm Kiếm</Title>
              <Input
                placeholder="Nhập từ khóa..."
                prefix={<SearchOutlined style={{ color: '#ccc' }} />}
                size="large"
                onChange={(e) => {
                  setKeyword(e.target.value);
                  setCurrent(1); 
                }}
                style={{ borderRadius: 8, marginBottom: 24 }}
              />

              <Title level={4} style={{ marginBottom: 16 }}>Chủ Đề</Title>
              <Space size={[0, 8]} wrap>
                <Tag.CheckableTag
                  checked={selectedTag === null}
                  onChange={() => { setSelectedTag(null); setCurrent(1); }}
                  style={{ fontSize: 14, padding: '6px 14px', border: '1px solid #d9d9d9', borderRadius: 16 }}
                >
                  Tất cả
                </Tag.CheckableTag>
                {tags.map(tag => (
                  <Tag.CheckableTag
                    key={tag.id}
                    checked={selectedTag === tag.id}
                    onChange={() => { setSelectedTag(tag.id); setCurrent(1); }}
                    style={{ fontSize: 14, padding: '6px 14px', border: '1px solid #d9d9d9', borderRadius: 16 }}
                  >
                    {tag.name} ({tag.usageCount})
                  </Tag.CheckableTag>
                ))}
              </Space>
            </div>
          </Col>
          
          <Col xs={24} md={18}>
            <Spin spinning={loading} size="large">
              {posts.length > 0 ? (
                <div style={{ minHeight: '500px' }}>
                  <Row gutter={[24, 24]}>
                    {posts.map(post => (
                      <Col xs={24} sm={12} lg={8} key={post.id}>
                         <PostCard post={post} onTagClick={(tid) => { setSelectedTag(tid); setCurrent(1); }} />
                      </Col>
                    ))}
                  </Row>
                  <div style={{ textAlign: 'center', marginTop: 48, marginBottom: 32 }}>
                    <Pagination
                      current={current}
                      pageSize={pageSize}
                      total={total}
                      onChange={(page) => setCurrent(page)}
                      showSizeChanger={false}
                    />
                  </div>
                </div>
              ) : (
                <div style={{ background: '#fff', padding: 64, borderRadius: 12, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <Empty description="Không tìm thấy bài viết nào phù hợp." />
                </div>
              )}
            </Spin>
          </Col>
        </Row>
      </div>
    </PageContainer>
  );
};

export default BlogHome;
