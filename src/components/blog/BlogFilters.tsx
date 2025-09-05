// components/blog/BlogFilters.tsx
"use client";

import React, { useState, useCallback, useMemo } from "react";
import {
  Box,
  Text,
  VStack,
  Stack,
  Select,
  Badge,
  IconButton,
  Flex,
  Separator,
  Collapsible,
} from "@chakra-ui/react";
import { Search, ChevronDown, ChevronUp, Filter, X } from "lucide-react";
import { ICategory, ITag } from "@/types";
import { BlogFilters } from "./BlogSection";
import { useDebounce } from "@/hooks/useDebounce";
import { useColorModeValue } from "../ui/color-mode";
import { Input } from "@chakra-ui/react";
import { InputGroup } from "@/components/ui/input-group";
import { SelectRoot } from "../ui/select";
import { createListCollection } from "@chakra-ui/react";
import { Checkbox } from "../ui/checkbox";
import { useDisclosure } from "@chakra-ui/react";

const sortByCollection = createListCollection({
  items: [
    { value: "date", label: "Date Published" },
    { value: "title", label: "Title" },
    { value: "author", label: "Author" },
  ],
});

const sortOrderCollection = createListCollection({
  items: [
    { value: "desc", label: "Descending" },
    { value: "asc", label: "Ascending" },
  ],
});

interface BlogFiltersProps {
  categories: ICategory[];
  tags: ITag[];
  totalPosts?: number;
  onFiltersChange?: (filters: BlogFilters) => void;
  "data-testid"?: string;
}

const BlogFiltersComponent: React.FC<BlogFiltersProps> = ({
  categories,
  tags,
  totalPosts = 0,
  onFiltersChange,
  "data-testid": testId = "blog-filters",
}) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<BlogFilters["sortBy"]>("date");
  const [sortOrder, setSortOrder] = useState<BlogFilters["sortOrder"]>("desc");

  const { open: isCategoriesOpen, onToggle: onCategoriesToggle } =
    useDisclosure({ defaultOpen: true });

  const { open: isTagsOpen, onToggle: onTagsToggle } = useDisclosure({
    defaultOpen: true,
  });

  const bgColor = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.600");

  // Debounce search query for better performance
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Memoize active filters count for performance
  const activeFiltersCount = useMemo(() => {
    return (
      selectedCategories.length +
      selectedTags.length +
      (debouncedSearchQuery ? 1 : 0)
    );
  }, [selectedCategories.length, selectedTags.length, debouncedSearchQuery]);

  // Notify parent of filter changes
  const notifyFiltersChange = useCallback(() => {
    const filters: BlogFilters = {
      selectedCategories,
      selectedTags,
      searchQuery: debouncedSearchQuery,
      sortBy,
      sortOrder,
    };
    onFiltersChange?.(filters);
  }, [
    selectedCategories,
    selectedTags,
    debouncedSearchQuery,
    sortBy,
    sortOrder,
    onFiltersChange,
  ]);

  // Effect to notify parent when filters change
  React.useEffect(() => {
    notifyFiltersChange();
  }, [notifyFiltersChange]);

  const handleCategoryChange = useCallback(
    (categoryId: string, checked: boolean) => {
      setSelectedCategories((prev) =>
        checked ? [...prev, categoryId] : prev.filter((id) => id !== categoryId)
      );
    },
    []
  );

  const handleTagChange = useCallback((tagId: string, checked: boolean) => {
    setSelectedTags((prev) =>
      checked ? [...prev, tagId] : prev.filter((id) => id !== tagId)
    );
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedCategories([]);
    setSelectedTags([]);
    setSearchQuery("");
    setSortBy("date");
    setSortOrder("desc");
  }, []);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
    },
    []
  );

  return (
    <Box
      bg={bgColor}
      p={6}
      rounded="xl"
      shadow="sm"
      border="1px"
      borderColor={borderColor}
      position="sticky"
      top="20px"
      data-testid={testId}
    >
      <VStack align="stretch" gap={6}>
        {/* Header */}
        <Box>
          <Flex justify="space-between" align="center" mb={4}>
            <Flex align="center" gap={2}>
              <Filter size={18} />
              <Text fontSize="lg" fontWeight="bold" color="gray.900">
                FILTERS
              </Text>
              {activeFiltersCount > 0 && (
                <Badge colorScheme="blue" variant="solid">
                  {activeFiltersCount}
                </Badge>
              )}
            </Flex>
            {activeFiltersCount > 0 && (
              <IconButton
                aria-label="Clear all filters"
                size="sm"
                variant="ghost"
                onClick={handleClearFilters}
              >
                <X size={16} />
              </IconButton>
            )}
          </Flex>

          {totalPosts > 0 && (
            <Text fontSize="sm" color="gray.600">
              {totalPosts} posts available
            </Text>
          )}
        </Box>

        {/* Search */}
        <Box>
          <InputGroup startElement={<Search color="gray.400" size={16} />}>
            <Input
              placeholder="Search posts..."
              value={searchQuery}
              onChange={handleSearchChange}
              bg="gray.50"
              border="1px"
              borderColor="gray.200"
              _focus={{
                borderColor: "blue.400",
                bg: "white",
              }}
            />
          </InputGroup>
        </Box>

        {/* Sort Options */}
        <Box>
          <Text fontSize="sm" fontWeight="semibold" mb={2} color="gray.800">
            Sort By
          </Text>
          <Stack gap={2}>
            {/* Sort By */}
            <SelectRoot
              value={sortBy ? [sortBy] : []}
              onValueChange={(e) =>
                setSortBy(e.value[0] as BlogFilters["sortBy"])
              }
              collection={sortByCollection}
            >
              <Select.Trigger>
                <Select.ValueText placeholder="Sort by..." />
              </Select.Trigger>
              <Select.Positioner>
                <Select.Content>
                  <Select.Item
                    item={{ value: "date", label: "Date Published" }}
                  />
                  <Select.Item item={{ value: "title", label: "Title" }} />
                  <Select.Item item={{ value: "author", label: "Author" }} />
                </Select.Content>
              </Select.Positioner>
            </SelectRoot>

            {/* Sort Order */}
            <SelectRoot
              value={sortOrder ? [sortOrder] : []}
              onValueChange={(e) =>
                setSortOrder(e.value[0] as BlogFilters["sortOrder"])
              }
              collection={sortOrderCollection}
            >
              <Select.Trigger>
                <Select.ValueText placeholder="Order" />
              </Select.Trigger>
              <Select.Positioner>
                <Select.Content>
                  <Select.Item item={{ value: "desc", label: "Descending" }} />
                  <Select.Item item={{ value: "asc", label: "Ascending" }} />
                </Select.Content>
              </Select.Positioner>
            </SelectRoot>
          </Stack>
        </Box>

        <Separator />

        {/* Categories */}
        <Box>
          <Flex
            justify="space-between"
            align="center"
            cursor="pointer"
            onClick={onCategoriesToggle}
            mb={3}
            p={2}
            rounded="md"
            _hover={{ bg: "gray.50" }}
          >
            <Text fontSize="md" fontWeight="semibold" color="gray.800">
              Categories ({categories.length})
            </Text>
            {isCategoriesOpen ? (
              <ChevronUp size={18} />
            ) : (
              <ChevronDown size={18} />
            )}
          </Flex>

          <Collapsible.Root open={isCategoriesOpen}>
            <Collapsible.Content>
              <Stack gap={2} maxH="200px" overflowY="auto" pr={2}>
                {categories.map((category) => (
                  <Checkbox
                    key={category._id || category.slug}
                    checked={selectedCategories.includes(
                      category._id || category.slug
                    )}
                    onCheckedChange={(details) =>
                      handleCategoryChange(
                        category._id || category.slug,
                        details.checked === true
                      )
                    }
                    colorPalette="blue"
                    size="sm"
                  >
                    {category.name}
                  </Checkbox>
                ))}

                {categories.length === 0 && (
                  <Text fontSize="sm" color="gray.500" fontStyle="italic">
                    No categories available
                  </Text>
                )}
              </Stack>
            </Collapsible.Content>
          </Collapsible.Root>
        </Box>

        <Separator />

        {/* Tags */}
        <Box>
          <Flex
            justify="space-between"
            align="center"
            cursor="pointer"
            onClick={onTagsToggle}
            mb={3}
            p={2}
            rounded="md"
            _hover={{ bg: "gray.50" }}
          >
            <Text fontSize="md" fontWeight="semibold" color="gray.800">
              Tags ({tags.length})
            </Text>
            {isTagsOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </Flex>
          <Collapsible.Root open={isTagsOpen}>
            <Collapsible.Content>
              <Stack gap={2} maxH="250px" overflowY="auto" pr={2}>
                {tags.map((tag) => (
                  <Checkbox
                    key={tag._id || tag.slug}
                    checked={selectedTags.includes(tag._id || tag.slug)}
                    onCheckedChange={(details) =>
                      handleTagChange(
                        tag._id || tag.slug,
                        details.checked === true
                      )
                    }
                    colorPalette="blue"
                    size="sm"
                  >
                    <Text fontSize="sm" color="gray.700">
                      {tag.name}
                    </Text>
                  </Checkbox>
                ))}

                {tags.length === 0 && (
                  <Text fontSize="sm" color="gray.500" fontStyle="italic">
                    No tags available
                  </Text>
                )}
              </Stack>
            </Collapsible.Content>
          </Collapsible.Root>
        </Box>
      </VStack>
    </Box>
  );
};

export default React.memo(BlogFiltersComponent);
