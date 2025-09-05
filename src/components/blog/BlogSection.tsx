// components/blog/BlogSection.tsx
"use client";

import React, { useMemo, useCallback } from "react";
import { Box, Container, Grid, GridItem, Text } from "@chakra-ui/react";
import { IBlogPost, ICategory, ITag } from "@/types";
import BlogFilters from "./BlogFilters";
import BlogCard from "./BlogCard";
import GoogleAdsBlock from "./GoogleAdsBlock";
import BlogPagination from "./BlogPagination";
import BlogSkeleton from "./BlogSkeleton";
import ErrorBoundary from "./ErrorBoundary";
import { Alert } from "../ui/alert";
import { TriangleAlert } from "lucide-react";

interface BlogSectionProps {
  posts: IBlogPost[];
  categories: ICategory[];
  tags: ITag[];
  loading?: boolean;
  error?: string | null;
  showFilters?: boolean;
  showAds?: boolean;
  adSlots?: number[];
  postsPerPage?: number;
  currentPage?: number;
  totalPages?: number;
  totalPosts?: number;
  onPageChange?: (page: number) => void;
  onFiltersChange?: (filters: BlogFilters) => void;
  className?: string;
  "data-testid"?: string;
}

export interface BlogFilters {
  selectedCategories: string[];
  selectedTags: string[];
  searchQuery?: string;
  sortBy?: "date" | "title" | "author";
  sortOrder?: "asc" | "desc";
}

const BlogSection: React.FC<BlogSectionProps> = ({
  posts,
  categories,
  tags,
  loading = false,
  error = null,
  showFilters = true,
  showAds = true,
  adSlots = [1, 2, 3],
  postsPerPage = 6,
  currentPage = 1,
  totalPages = 1,
  totalPosts = 0,
  onPageChange,
  onFiltersChange,
  className,
  "data-testid": testId = "blog-section",
}) => {
  // Memoize posts with ads insertion for performance
  const postsWithAds = useMemo(() => {
    const elements: React.ReactNode[] = [];

    posts.forEach((post, index) => {
      elements.push(
        <GridItem key={`post-${post.id}`} colSpan={{ base: 1 }}>
          <BlogCard
            post={post}
            priority={index < 3} // LCP optimization for first 3 posts
          />
        </GridItem>
      );

      // Insert ads after specific post positions (every 3rd post)
      if (
        showAds &&
        (index + 1) % 3 === 0 &&
        adSlots.length > Math.floor(index / 3)
      ) {
        const adSlotIndex = Math.floor(index / 3);
        elements.push(
          <GridItem key={`ad-${adSlotIndex}`} colSpan={{ base: 1 }}>
            <GoogleAdsBlock
              slot={adSlots[adSlotIndex]}
              format="rectangle"
              lazy={index > 2} // Lazy load ads not in viewport
            />
          </GridItem>
        );
      }
    });

    return elements;
  }, [posts, showAds, adSlots]);

  // Optimized filter change handler
  const handleFiltersChange = useCallback(
    (filters: BlogFilters) => {
      onFiltersChange?.(filters);
    },
    [onFiltersChange]
  );

  // Optimized page change handler
  const handlePageChange = useCallback(
    (page: number) => {
      onPageChange?.(page);
      // Smooth scroll to top on page change
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [onPageChange]
  );

  // Loading state
  if (loading) {
    return (
      <Box py={8} bg="gray.50" minH="100vh" data-testid={`${testId}-loading`}>
        <Container maxW="7xl">
          <Grid
            templateColumns={{
              base: "1fr",
              lg: showFilters ? "300px 1fr" : "1fr",
            }}
            gap={8}
          >
            {showFilters && (
              <GridItem>
                <BlogSkeleton variant="filters" />
              </GridItem>
            )}
            <GridItem>
              <Grid
                templateColumns={{
                  base: "1fr",
                  md: "repeat(2, 1fr)",
                  xl: "repeat(3, 1fr)",
                }}
                gap={6}
              >
                {Array.from({ length: postsPerPage }, (_, i) => (
                  <GridItem key={i}>
                    <BlogSkeleton variant="card" />
                  </GridItem>
                ))}
              </Grid>
            </GridItem>
          </Grid>
        </Container>
      </Box>
    );
  }

  // Error state
  if (error) {
    return (
      <Box py={8} bg="gray.50" minH="100vh" data-testid={`${testId}-error`}>
        <Container maxW="7xl">
          <Alert status="error" borderRadius="xl">
            <TriangleAlert />
            <Box>
              <Text fontWeight="bold">Error loading blog posts</Text>
              <Text fontSize="sm" mt={1}>
                {error}
              </Text>
            </Box>
          </Alert>
        </Container>
      </Box>
    );
  }

  // Empty state
  if (!loading && posts.length === 0) {
    return (
      <Box py={8} bg="gray.50" minH="100vh" data-testid={`${testId}-empty`}>
        <Container maxW="7xl">
          <Box textAlign="center" py={12}>
            <Text fontSize="xl" fontWeight="semibold" color="gray.600" mb={2}>
              No blog posts found
            </Text>
            <Text color="gray.500">
              Try adjusting your filters or check back later for new content.
            </Text>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <ErrorBoundary>
      <Box
        py={8}
        bg="gray.50"
        minH="100vh"
        className={className}
        data-testid={testId}
      >
        <Container maxW="7xl">
          <Grid
            templateColumns={{
              base: "1fr",
              lg: showFilters ? "300px 1fr" : "1fr",
            }}
            gap={8}
          >
            {/* Filters Sidebar */}
            {showFilters && (
              <GridItem>
                <Box position="sticky" top="20px">
                  <BlogFilters
                    categories={categories}
                    tags={tags}
                    onFiltersChange={handleFiltersChange}
                    totalPosts={totalPosts}
                  />
                </Box>
              </GridItem>
            )}

            {/* Main Content */}
            <GridItem>
              {/* Results Summary */}
              {totalPosts > 0 && (
                <Box mb={6}>
                  <Text color="gray.600" fontSize="sm">
                    Showing {posts.length} of {totalPosts} posts
                    {currentPage > 1 &&
                      ` • Page ${currentPage} of ${totalPages}`}
                  </Text>
                </Box>
              )}

              {/* Posts Grid */}
              <Grid
                templateColumns={{
                  base: "1fr",
                  md: "repeat(2, 1fr)",
                  xl: "repeat(3, 1fr)",
                }}
                gap={6}
                data-testid={`${testId}-grid`}
              >
                {postsWithAds}
              </Grid>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box mt={12} display="flex" justifyContent="center">
                  <BlogPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    totalPosts={totalPosts}
                    postsPerPage={postsPerPage}
                  />
                </Box>
              )}
            </GridItem>
          </Grid>
        </Container>
      </Box>
    </ErrorBoundary>
  );
};

export default React.memo(BlogSection);
