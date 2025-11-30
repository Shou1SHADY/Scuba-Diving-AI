'use client';

import { useEffect } from 'react';

export default function Blog() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const blogPosts = [
    {
      title: 'Top 10 Marine Life Species to Spot This Season',
      excerpt: 'Discover the incredible underwater creatures you can encounter during your dives with us this season.',
      image: 'https://images.unsplash.com/photo-1544551763-6b7f2650f3f3?q=80&w=600&auto=format&fit=crop',
      date: '15 Nov 2024',
      author: 'Sarah Mitchell',
      category: 'Marine Life',
      readTime: '5 min read'
    },
    {
      title: 'Beginner\'s Guide to Scuba Diving Safety',
      excerpt: 'Essential safety tips and best practices for new divers to ensure a safe and enjoyable experience.',
      image: 'https://images.unsplash.com/photo-1542762933-3f2b4f6aae98?q=80&w=600&auto=format&fit=crop',
      date: '10 Nov 2024',
      author: 'Carlos Rodriguez',
      category: 'Safety',
      readTime: '7 min read'
    },
    {
      title: 'Coral Reef Conservation: How Divers Can Help',
      excerpt: 'Learn about the importance of coral reef ecosystems and how divers can contribute to their preservation.',
      image: 'https://images.unsplash.com/photo-1514944288352-4b406f152fab?q=80&w=600&auto=format&fit=crop',
      date: '5 Nov 2024',
      author: 'Emma Thompson',
      category: 'Conservation',
      readTime: '6 min read'
    },
    {
      title: 'Night Diving: A Complete Guide',
      excerpt: 'Everything you need to know about night diving, from equipment to techniques and amazing nocturnal marine life.',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899ef405?q=80&w=600&auto=format&fit=crop',
      date: '1 Nov 2024',
      author: 'Marcus Chen',
      category: 'Techniques',
      readTime: '8 min read'
    },
    {
      title: 'Underwater Photography Tips for Beginners',
      excerpt: 'Capture stunning underwater photos with these essential tips for beginner underwater photographers.',
      image: 'https://images.unsplash.com/photo-1544551763-6b7f2650f3f3?q=80&w=600&auto=format&fit=crop',
      date: '28 Oct 2024',
      author: 'Lisa Anderson',
      category: 'Photography',
      readTime: '5 min read'
    },
    {
      title: 'The Benefits of Getting PADI Certified',
      excerpt: 'Why getting PADI certified is worth it - from safety and skills to global diving opportunities.',
      image: 'https://images.unsplash.com/photo-1527686365684-54d1c2a6ec82?q=80&w=600&auto=format&fit=crop',
      date: '25 Oct 2024',
      author: 'David Kim',
      category: 'Certification',
      readTime: '4 min read'
    }
  ];

  return (
    <section id="blog" className="py-20">
      <div className="section">
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <h2 className="text-4xl font-bold mb-4">Latest News & Tips</h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Stay updated with diving tips, marine life insights, and center news
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article key={index} className="blog-card card overflow-hidden animate-on-scroll opacity-0">
              <div className="relative h-48">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                <div className="blog-date">{post.date.split(' ')[0]} {post.date.split(' ')[1]}</div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge">{post.category}</span>
                  <span className="text-sm text-muted">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                <p className="text-muted mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted">
                    By {post.author}
                  </div>
                  <button className="text-primary hover:text-primary-600 font-semibold text-sm">
                    Read More →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12 animate-on-scroll opacity-0">
          <button className="cta">View All Articles</button>
        </div>
      </div>
    </section>
  );
}
