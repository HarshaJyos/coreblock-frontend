// components/blog/BlogCard.tsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Box,
  Text,
  Flex,
  Badge,
  HStack,
  VStack,
  IconButton,
} from "@chakra-ui/react";
import { Clock, Share2, Bookmark } from "lucide-react";
import { IBlogPost, ICategory, ITag } from "@/types";
import { useColorModeValue } from "@/components/ui/color-mode";
import { generateSlugUrl } from "@/utils/urlUtils";
import { Tooltip } from "@/components/ui/tooltip";
import { Avatar } from "@/components/ui/avatar";
import { formatDate, formatRelativeTime } from "@/utils/dateUtils";

interface BlogCardProps {
  post: IBlogPost;
  priority?: boolean;
  onShare?: (post: IBlogPost) => void;
  onBookmark?: (post: IBlogPost) => void;
  "data-testid"?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  post,
  priority = false,
  onShare,
  onBookmark,
  "data-testid": testId = "blog-card",
}) => {
  const bgColor = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const textColor = useColorModeValue("gray.900", "white");
  const mutedColor = useColorModeValue("gray.600", "gray.300");

  const blogUrl = generateSlugUrl("/blog", post.slug);

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onShare?.(post);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onBookmark?.(post);
  };

  return (
    <Link href={blogUrl} passHref>
      <Box
        as="article"
        bg={bgColor}
        rounded="xl"
        overflow="hidden"
        shadow="sm"
        border="1px"
        borderColor={borderColor}
        transition="all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
        _hover={{
          shadow: "lg",
          transform: "translateY(-4px)",
          borderColor: "blue.200",
        }}
        h="full"
        display="flex"
        flexDirection="column"
        cursor="pointer"
        data-testid={testId}
        role="article"
        aria-labelledby={`${testId}-title`}
      >
        {/* Cover Image */}
        <Box position="relative" h="220px" overflow="hidden" bg="gray.100">
          {post.metadata.coverImage ? (
            <Image
              src={post.metadata.coverImage}
              alt={post.title}
              fill
              style={{ objectFit: "cover" }}
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
            />
          ) : (
            <Box
              w="full"
              h="full"
              bg="gradient-to-br"
              bgGradient="linear(to-br, blue.400, purple.500)"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Text color="white" fontSize="2xl" fontWeight="bold">
                {post.title.charAt(0)}
              </Text>
            </Box>
          )}

          {/* Reading Time Overlay */}
          <Box
            position="absolute"
            top={3}
            right={3}
            bg="blackAlpha.700"
            color="white"
            px={2}
            py={1}
            rounded="md"
            fontSize="xs"
            display="flex"
            alignItems="center"
            gap={1}
          >
            <Clock size={12} />
            {post.metadata.readingTimeMinutes || 5} min
          </Box>

          {/* Status Badge */}
          {post.status !== "published" && (
            <Box
              position="absolute"
              top={3}
              left={3}
              bg="orange.500"
              color="white"
              px={2}
              py={1}
              rounded="md"
              fontSize="xs"
              textTransform="capitalize"
            >
              {post.status}
            </Box>
          )}

          {/* Action Buttons */}
          <Box position="absolute" bottom={3} right={3}>
            <HStack gap={1}>
              {onShare && (
                <Tooltip
                  content="Share post"
                  positioning={{ placement: "top" }}
                >
                  <IconButton
                    aria-label="Share post"
                    size="sm"
                    variant="solid"
                    bg="whiteAlpha.900"
                    color="gray.700"
                    _hover={{ bg: "white" }}
                    onClick={handleShare}
                  >
                    <Share2 size={14} />
                  </IconButton>
                </Tooltip>
              )}
              {onBookmark && (
                <Tooltip
                  content="Bookmark post"
                  positioning={{ placement: "top" }}
                >
                  <IconButton
                    aria-label="Bookmark post"
                    size="sm"
                    variant="solid"
                    bg="whiteAlpha.900"
                    color="gray.700"
                    _hover={{ bg: "white" }}
                    onClick={handleBookmark}
                  >
                    <Bookmark size={14} />
                  </IconButton>
                </Tooltip>
              )}
            </HStack>
          </Box>
        </Box>

        {/* Content */}
        <VStack p={6} align="stretch" flex="1" gap={4}>
          {/* Categories */}
          <HStack flexWrap="wrap" gap={2}>
            {post.categories.slice(0, 2).map((category, index) => (
              <Badge
                key={`${(category as ICategory)._id || (category as string) || index}-${index}`}
                colorScheme="blue"
                variant="subtle"
                fontSize="xs"
              >
                {(category as ICategory).name ||
                  (category as string) ||
                  `Category ${index + 1}`}
              </Badge>
            ))}
            {post.categories.length > 2 && (
              <Badge variant="outline" fontSize="xs">
                +{post.categories.length - 2}
              </Badge>
            )}
          </HStack>

          {/* Title */}
          <Text
            id={`${testId}-title`}
            fontSize="xl"
            fontWeight="bold"
            lineHeight="1.4"
            color={textColor}
            _hover={{ color: "blue.500" }}
            transition="color 0.2s"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: "2",
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.title}
          </Text>

          {/* Excerpt */}
          <Text
            color={mutedColor}
            lineHeight="1.6"
            flex="1"
            fontSize="sm"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: "3",
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.excerpt}
          </Text>

          {/* Tags */}
          <HStack flexWrap="wrap" gap={2} minH="20px">
            {post.tags.slice(0, 3).map((tag, index) => (
              <Badge
                key={`${(tag as ITag)._id || (tag as string) || index}-${index}`}
                variant="outline"
                colorScheme="gray"
                fontSize="xs"
              >
                #{(tag as ITag).name || (tag as string) || `Tag ${index + 1}`}
              </Badge>
            ))}
            {post.tags.length > 3 && (
              <Text fontSize="xs" color={mutedColor}>
                +{post.tags.length - 3} more
              </Text>
            )}
          </HStack>

          {/* Author & Date */}
          <Flex align="center" justify="space-between" mt="auto" pt={2}>
            <Flex align="center" minW={0}>
              <Avatar
                size="sm"
                name={post.author.name}
                src={post.author.avatarUrl}
                mr={3}
                loading="lazy"
              />
              <Box minW={0} flex="1">
                <Text
                  fontSize="sm"
                  fontWeight="medium"
                  color={textColor}
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {post.author.name}
                </Text>

                <Text
                  fontSize="xs"
                  color={mutedColor}
                  style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  @{post.author.username}
                </Text>
              </Box>
            </Flex>
            <VStack align="end" gap={0} minW="fit-content">
              <Text fontSize="xs" color={mutedColor}>
                {formatRelativeTime(post.publishedAt || post.createdAt)}
              </Text>
              <Text fontSize="xs" color={mutedColor}>
                {formatDate(post.publishedAt || post.createdAt, "short")}
              </Text>
            </VStack>
          </Flex>
        </VStack>
      </Box>
    </Link>
  );
};

export default React.memo(BlogCard);
