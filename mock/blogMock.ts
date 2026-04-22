import { Request, Response } from 'express';

// Initial Mock Data
let tags = [
  { id: '1', name: 'React' },
  { id: '2', name: 'JavaScript' },
  { id: '3', name: 'UmiJS' },
  { id: '4', name: 'Frontend' },
  { id: '5', name: 'Ant Design' },
];

let posts = Array.from({ length: 25 }).map((_, i) => ({
  id: `${i + 1}`,
  title: `Bài viết số ${i + 1} về công nghệ Frontend`,
  slug: `bai-viet-so-${i + 1}`,
  excerpt: `Đây là đoạn tóm tắt cho bài viết số ${i + 1}. Tìm hiểu chi tiết các công nghệ hiện đại.`,
  content: `## Tiêu đề bài viết ${i + 1}\n\nNội dung chi tiết của bài viết sẽ được viết bằng **Markdown**.\n\n- ReactJS\n- UmiJS\n- Ant Design\n\n> Đây là một trích dẫn!\n\nĐoạn văn tiếp theo để kiểm tra hiển thị.`,
  avatarUrl: `https://picsum.photos/seed/${i + 1}/800/400`,
  tags: [tags[i % tags.length].id, tags[(i + 1) % tags.length].id],
  status: i % 5 === 0 ? 'Draft' : 'Published',
  views: Math.floor(Math.random() * 1000),
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  author: {
    name: 'Admin',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
  }
}));

export default {
  'GET /api/blog/posts': (req: Request, res: Response) => {
    const { current = 1, pageSize = 9, title, tag, status, excludeSlug } = req.query as any;
    let filteredPosts = [...posts];

    if (title) {
        filteredPosts = filteredPosts.filter(p => p.title.toLowerCase().includes(title.toLowerCase()));
    }
    if (tag) {
        filteredPosts = filteredPosts.filter(p => p.tags.includes(tag));
    }
    if (status) {
        filteredPosts = filteredPosts.filter(p => p.status === status);
    }
    if (excludeSlug) {
        filteredPosts = filteredPosts.filter(p => p.slug !== excludeSlug);
    }
    
    // Sort by Date descending
    filteredPosts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const total = filteredPosts.length;
    const start = (Number(current) - 1) * Number(pageSize);
    const paginated = filteredPosts.slice(start, start + Number(pageSize));

    // Populate tags
    const data = paginated.map(p => ({
        ...p,
        tagsDetail: p.tags.map(tid => tags.find(t => t.id === tid)).filter(Boolean),
    }));

    res.send({
        success: true,
        data,
        total,
    });
  },

  'GET /api/blog/posts/:slug': (req: Request, res: Response) => {
    const { slug } = req.params;
    const post = posts.find(p => p.slug === slug);
    if (!post) {
       return res.status(404).send({ success: false, message: 'Not found' });
    }
    const data = {
        ...post,
        tagsDetail: post.tags.map(tid => tags.find(t => t.id === tid)).filter(Boolean),
    };
    res.send({ success: true, data });
  },

  'POST /api/blog/posts': (req: Request, res: Response) => {
    const newPost = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        views: 0,
        author: {
            name: 'Admin',
            avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
        },
        ...req.body,
    };
    posts.unshift(newPost);
    res.send({ success: true, message: 'Thêm bài viết thành công!' });
  },
  
  'PUT /api/blog/posts/:id': (req: Request, res: Response) => {
      const { id } = req.params;
      posts = posts.map(p => p.id === id ? { ...p, ...req.body } : p);
      res.send({ success: true, message: 'Cập nhật thành công!' });
  },

  'DELETE /api/blog/posts/:id': (req: Request, res: Response) => {
      const { id } = req.params;
      posts = posts.filter(p => p.id !== id);
      res.send({ success: true, message: 'Xóa thành công!' });
  },

  'POST /api/blog/posts/:slug/view': (req: Request, res: Response) => {
      const { slug } = req.params;
      const postIndex = posts.findIndex(p => p.slug === slug);
      if (postIndex > -1) {
          posts[postIndex].views += 1;
      }
      res.send({ success: true });
  },

  'GET /api/blog/tags': (req: Request, res: Response) => {
      // Calculate usage count dynamically
      const tagUsage: Record<string, number> = {};
      posts.forEach(p => {
          if (p.tags) {
              p.tags.forEach((tid: string) => {
                  tagUsage[tid] = (tagUsage[tid] || 0) + 1;
              });
          }
      });
      
      const updatedTags = tags.map(t => ({
          ...t,
          usageCount: tagUsage[t.id] || 0
      }));

      res.send({ success: true, data: updatedTags });
  },
  
  'POST /api/blog/tags': (req: Request, res: Response) => {
      const newTag = {
          id: Date.now().toString(),
          ...req.body,
      };
      tags.push(newTag);
      res.send({ success: true, message: 'Thêm thẻ thành công!', data: newTag });
  },

  'PUT /api/blog/tags/:id': (req: Request, res: Response) => {
      const { id } = req.params;
      tags = tags.map(t => t.id === id ? { ...t, ...req.body } : t);
      res.send({ success: true, message: 'Cập nhật thẻ thành công!' });
  },

  'DELETE /api/blog/tags/:id': (req: Request, res: Response) => {
      const { id } = req.params;
      tags = tags.filter(t => t.id !== id);
      // Remove tag from posts
      posts = posts.map(p => ({
          ...p,
          tags: p.tags.filter((tid: string) => tid !== id)
      }));
      res.send({ success: true, message: 'Xóa thẻ thành công!' });
  }
};
