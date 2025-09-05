// components/blog/BlogPagination.tsx
"use client";

import React from "react";
import {
  HStack,
  Button,
  Text,
  IconButton,
  Box,
  Flex,
  createListCollection,
} from "@chakra-ui/react";
import { Select } from "@chakra-ui/react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  totalPosts?: number;
  postsPerPage?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  showPageSizeSelector?: boolean;
  showStats?: boolean;
  "data-testid"?: string;
}

const pageSizeCollection = createListCollection({
  items: [
    { value: "6", label: "6" },
    { value: "12", label: "12" },
    { value: "24", label: "24" },
    { value: "48", label: "48" },
  ],
});

const BlogPagination: React.FC<BlogPaginationProps> = ({
  currentPage,
  totalPages,
  totalPosts = 0,
  postsPerPage = 10,
  onPageChange,
  onPageSizeChange,
  showPageSizeSelector = false,
  showStats = true,
  "data-testid": testId = "blog-pagination",
}) => {
  const getVisiblePages = () => {
    const delta = 2;
    const range: number[] = [];
    const rangeWithDots: (number | string)[] = [];

    // Calculate range
    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    // Add first page
    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    // Add middle pages
    rangeWithDots.push(...range);

    // Add last page
    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const startIndex = (currentPage - 1) * postsPerPage + 1;
  const endIndex = Math.min(currentPage * postsPerPage, totalPosts);

  return (
    <Box data-testid={testId}>
      {/* Stats */}
      {showStats && totalPosts > 0 && (
        <Flex justify="space-between" align="center" mb={4}>
          <Text fontSize="sm" color="gray.600">
            Showing {startIndex}-{endIndex} of {totalPosts} posts
          </Text>

          {showPageSizeSelector && onPageSizeChange && (
            <Select.Root
              collection={pageSizeCollection}
              value={[String(postsPerPage)]}
              onValueChange={(details) =>
                onPageSizeChange(parseInt(details.value[0]))
              }
            >
              <Flex align="center" gap={2}>
                <Select.Label>
                  <Text fontSize="sm" color="gray.600">
                    Posts per page:
                  </Text>
                </Select.Label>

                <Select.Control>
                  <Select.Trigger>
                    <Select.ValueText placeholder="Select..." />
                  </Select.Trigger>
                </Select.Control>
              </Flex>

              <Select.Positioner>
                <Select.Content>
                  {pageSizeCollection.items.map((item) => (
                    <Select.Item key={item.value} item={item}>
                      {item.label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Positioner>
            </Select.Root>
          )}
        </Flex>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <HStack gap={1} justify="center">
          {/* First page */}
          <IconButton
            aria-label="Go to first page"
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => onPageChange?.(1)}
          >
            <ChevronsLeft size={16} />
          </IconButton>

          {/* Previous page */}
          <IconButton
            aria-label="Go to previous page"
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => onPageChange?.(currentPage - 1)}
          >
            <ChevronLeft size={16} />
          </IconButton>

          {/* Page numbers */}
          {getVisiblePages().map((page, index) => (
            <React.Fragment key={index}>
              {page === "..." ? (
                <Text px={2} fontSize="sm" color="gray.500">
                  ...
                </Text>
              ) : (
                <Button
                  variant={currentPage === page ? "solid" : "outline"}
                  colorScheme={currentPage === page ? "blue" : "gray"}
                  onClick={() => onPageChange?.(page as number)}
                  size="sm"
                  minW="40px"
                  fontSize="sm"
                >
                  {page}
                </Button>
              )}
            </React.Fragment>
          ))}

          {/* Next page */}
          <IconButton
            aria-label="Go to next page"
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange?.(currentPage + 1)}
          >
            <ChevronRight size={16} />
          </IconButton>

          {/* Last page */}
          <IconButton
            aria-label="Go to last page"
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange?.(totalPages)}
          >
            <ChevronsRight size={16} />
          </IconButton>
        </HStack>
      )}
    </Box>
  );
};

export default React.memo(BlogPagination);
