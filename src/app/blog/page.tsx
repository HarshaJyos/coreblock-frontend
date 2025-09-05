// app/blog/page.tsx
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import BlogSection, { BlogFilters } from '@/components/blog/BlogSection';
import { IBlogPost, ICategory, ITag } from '@/types';

const POSTS_PER_PAGE = 12;

export default function BlogPage() {
  const [posts, setPosts] = useState<IBlogPost[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [tags, setTags] = useState<ITag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  
  const searchParams = useSearchParams();
  const router = useRouter();

  // API functions
  const fetchPosts = useCallback(async (filters: BlogFilters, page: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: POSTS_PER_PAGE.toString(),
        categories: filters.selectedCategories.join(','),
        tags: filters.selectedTags.join(','),
        search: filters.searchQuery || '',
        sortBy: filters.sortBy || 'date',
        sortOrder: filters.sortOrder || 'desc',
      });

      const response = await fetch(`/api/blogs?${queryParams}`); // Updated to /api/blogs
      
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      
      const data = await response.json();
      
      setPosts(data.data?.posts || []); // Updated to access data.data.posts
      setTotalPages(data.data?.totalPages || 1);
      setTotalPosts(data.data?.totalPosts || 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchFiltersData = useCallback(async () => {
    try {
      const [categoriesRes, tagsRes] = await Promise.all([
        fetch('/api/categories'),
        fetch('/api/tags')
      ]);

      if (categoriesRes.ok && tagsRes.ok) {
        const [categoriesData, tagsData] = await Promise.all([
          categoriesRes.json(),
          tagsRes.json()
        ]);
        
        setCategories(categoriesData.data || []); // Updated to access data.data
        setTags(tagsData.data || []);
      }
    } catch (err) {
      console.error('Error fetching filters data:', err);
    }
  }, []);

  // Initialize data
  useEffect(() => {
    fetchFiltersData();
  }, [fetchFiltersData]);

  // Handle URL parameters
  useEffect(() => {
    const page = parseInt(searchParams.get('page') || '1');
    const categories = searchParams.get('categories')?.split(',').filter(Boolean) || [];
    const tags = searchParams.get('tags')?.split(',').filter(Boolean) || [];
    const search = searchParams.get('search') || '';
    const sortBy = searchParams.get('sortBy') as BlogFilters['sortBy'] || 'date';
    const sortOrder = searchParams.get('sortOrder') as BlogFilters['sortOrder'] || 'desc';

    setCurrentPage(page);

    const filters: BlogFilters = {
      selectedCategories: categories,
      selectedTags: tags,
      searchQuery: search,
      sortBy,
      sortOrder
    };

    fetchPosts(filters, page);
  }, [searchParams, fetchPosts]);

  const handleFiltersChange = useCallback((filters: BlogFilters) => {
    const params = new URLSearchParams();
    
    if (filters.selectedCategories.length > 0) {
      params.set('categories', filters.selectedCategories.join(','));
    }
    if (filters.selectedTags.length > 0) {
      params.set('tags', filters.selectedTags.join(','));
    }
    if (filters.searchQuery) {
      params.set('search', filters.searchQuery);
    }
    if (filters.sortBy) {
      params.set('sortBy', filters.sortBy);
    }
    if (filters.sortOrder) {
      params.set('sortOrder', filters.sortOrder);
    }
    
    params.set('page', '1');
    
    router.push(`/blog?${params.toString()}`, { scroll: false });
  }, [router]);

  const handlePageChange = useCallback((page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    router.push(`/blog?${params.toString()}`, { scroll: false });
  }, [searchParams, router]);

  return (
    <BlogSection
      posts={posts}
      categories={categories}
      tags={tags}
      loading={loading}
      error={error}
      showFilters={true}
      showAds={true}
      adSlots={[1, 2, 3]}
      postsPerPage={POSTS_PER_PAGE}
      currentPage={currentPage}
      totalPages={totalPages}
      totalPosts={totalPosts}
      onPageChange={handlePageChange}
      onFiltersChange={handleFiltersChange}
    />
  );
}