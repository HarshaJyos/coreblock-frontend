// components/blog/BlogSkeleton.tsx
"use client";

import React from "react";
import {
  Box,
  VStack,
  HStack,
  Skeleton,
  SkeletonText,
  SkeletonCircle,
} from "@chakra-ui/react";

interface BlogSkeletonProps {
  variant: "card" | "filters";
  "data-testid"?: string;
}

const BlogSkeleton: React.FC<BlogSkeletonProps> = ({
  variant,
  "data-testid": testId = "blog-skeleton",
}) => {
  if (variant === "filters") {
    return (
      <Box
        bg="white"
        p={6}
        rounded="xl"
        shadow="sm"
        border="1px"
        borderColor="gray.200"
        data-testid={`${testId}-filters`}
      >
        <VStack align="stretch" gap={6}>
          <Skeleton height="24px" width="120px" />
          <Skeleton height="40px" />
          <VStack align="stretch" gap={3}>
            <Skeleton height="20px" width="100px" />
            {Array.from({ length: 5 }, (_, i) => (
              <HStack key={i} gap={3}>
                <Skeleton width="16px" height="16px" />
                <Skeleton height="16px" flex="1" />
              </HStack>
            ))}
          </VStack>
          <VStack align="stretch" gap={3}>
            <Skeleton height="20px" width="60px" />
            {Array.from({ length: 8 }, (_, i) => (
              <HStack key={i} gap={3}>
                <Skeleton width="16px" height="16px" />
                <Skeleton height="16px" flex="1" />
              </HStack>
            ))}
          </VStack>
        </VStack>
      </Box>
    );
  }

  return (
    <Box
      bg="white"
      rounded="xl"
      overflow="hidden"
      shadow="sm"
      border="1px"
      borderColor="gray.200"
      data-testid={`${testId}-card`}
    >
      {/* Image skeleton */}
      <Skeleton height="220px" />

      {/* Content skeleton */}
      <VStack p={6} align="stretch" gap={4}>
        {/* Categories */}
        <HStack gap={2}>
          <Skeleton height="20px" width="60px" />
          <Skeleton height="20px" width="80px" />
        </HStack>

        {/* Title */}
        <SkeletonText noOfLines={2} gap={2} height="20px" />

        {/* Excerpt */}
        <SkeletonText noOfLines={3} gap={2} height="16px" />

        {/* Tags */}
        <HStack gap={2}>
          <Skeleton height="16px" width="40px" />
          <Skeleton height="16px" width="50px" />
          <Skeleton height="16px" width="35px" />
        </HStack>

        {/* Author */}
        <HStack justify="space-between">
          <HStack>
            <SkeletonCircle size="8" />
            <VStack align="start" gap={1}>
              <Skeleton height="16px" width="100px" />
              <Skeleton height="12px" width="80px" />
            </VStack>
          </HStack>
          <VStack align="end" gap={1}>
            <Skeleton height="12px" width="60px" />
            <Skeleton height="12px" width="80px" />
          </VStack>
        </HStack>
      </VStack>
    </Box>
  );
};

export default React.memo(BlogSkeleton);
