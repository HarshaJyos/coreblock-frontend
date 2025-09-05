"use client";

import { Box, Flex, Input, Stack } from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { InputGroup } from "@/components/ui/input-group";
import { LinkButton } from "@/components/ui/link-button";

const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navItems = [
    { label: "Categories", href: "/categories" },
    { label: "Tags", href: "/tags" },
  ];

  return (
    <Box
      as="header"
      bgGradient="linear(to-r, sky.50, slate.50, sky.100)"
      py={{ base: 2, md: 2, lg: 2 }}
      px={{ base: 4, md: 6, lg: 8 }}
      boxShadow="sm"
      borderBottom="1px"
      borderBottomColor="sky.100"
      position="sticky"
      top={0}
      zIndex={1000}
      backdropFilter="blur(8px)"
      bg="rgba(240, 249, 255, 0.95)"
    >
      <Flex
        maxW={{ base: "100%", md: "container.lg", lg: "container.xl" }}
        mx="auto"
        align="center"
        justify="space-between"
        gap={{ base: 3, md: 6, lg: 8 }}
        minH={{ base: "48px", md: "56px", lg: "64px" }}
      >
        {/* Logo */}
        <Box flexShrink={0} zIndex={1010}>
          <Link href="/">
            <Box
              px={{ base: 2, md: 3, lg: 4 }}
              py={{ base: 1, md: 2 }}
              borderRadius="lg"
              position="relative"
              display="flex"
              alignItems="center"
              _hover={{
                transform: "translateY(-1px)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                _before: { opacity: 1 },
              }}
              _before={{
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bg: "linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(59, 130, 246, 0.1))",
                borderRadius: "lg",
                opacity: 0,
                transition: "opacity 0.3s ease",
              }}
              transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            >
              <Image
                src="/logo.png" // Replace with your actual logo path
                alt="Company Logo"
                width={120} // Adjust width as needed
                height={40} // Adjust height as needed
                priority
                style={{
                  width: "auto",
                  height: "auto",
                  maxWidth: "120px",
                  maxHeight: "40px",
                }}
                className="logo-image"
              />
            </Box>
          </Link>
        </Box>

        {/* Search Bar */}
        <Box
          flex={{ base: "1", md: "1", lg: "1" }}
          maxW={{ base: "240px", md: "400px", lg: "500px" }}
          mx={{ base: 2, md: 4, lg: 6 }}
          zIndex={1010}
        >
          <form onSubmit={handleSearch}>
            <InputGroup>
              <Box position="relative" w="full">
                <Input
                  type="text"
                  placeholder="Search for anything..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  bg="white"
                  borderColor="slate.200"
                  _hover={{
                    borderColor: "sky.300",
                    boxShadow: "0 0 0 1px rgba(14, 165, 233, 0.2)",
                  }}
                  _focus={{
                    borderColor: "sky.400",
                    boxShadow:
                      "0 0 0 3px rgba(14, 165, 233, 0.1), 0 1px 3px rgba(0, 0, 0, 0.1)",
                    outline: "none",
                  }}
                  borderRadius="xl"
                  size={{ base: "md", md: "md", lg: "lg" }}
                  pr={{ base: 10, md: 12, lg: 12 }}
                  pl={{ base: 4, md: 4, lg: 5 }}
                  py={{ base: 2, md: 3, lg: 3 }}
                  fontSize={{ base: "sm", md: "md", lg: "md" }}
                  fontWeight="400"
                  color="slate.700"
                  _placeholder={{
                    color: "slate.400",
                    fontWeight: "400",
                  }}
                  transition="all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
                  boxShadow="0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)"
                />
                <Box
                  position="absolute"
                  right={{ base: 3, md: 4, lg: 4 }}
                  top="50%"
                  transform="translateY(-50%)"
                  pointerEvents="none"
                  zIndex={1020}
                >
                  <SearchIcon
                    color="slate.400"
                    boxSize={{ base: 4, md: 5, lg: 5 }}
                    transition="color 0.2s ease"
                  />
                </Box>
              </Box>
            </InputGroup>
          </form>
        </Box>

        {/* Navigation Items */}
        <Stack
          direction="row"
          gap={4}
          display={{ base: "none", md: "flex" }}
          flexShrink={0}
          zIndex={1010}
        >
          {navItems.map((item) => (
            <LinkButton
              key={item.label}
              href={item.href}
              variant="solid"
              bg="sky.500"
              color="white"
              size={{ base: "sm", md: "md", lg: "md" }}
              px={{ base: 4, md: 5, lg: 6 }}
              py={{ base: 2, md: 2.5, lg: 3 }}
              fontSize={{ base: "sm", md: "sm", lg: "md" }}
              fontWeight="500"
              borderRadius="lg"
              boxShadow="0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)"
              _hover={{
                bg: "sky.600",
                transform: "translateY(-1px)",
                boxShadow:
                  "0 4px 12px rgba(14, 165, 233, 0.4), 0 2px 4px rgba(0, 0, 0, 0.1)",
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                _before: { left: "100%" },
              }}
              _active={{
                bg: "sky.700",
                transform: "translateY(0)",
                boxShadow:
                  "0 1px 2px rgba(14, 165, 233, 0.6), inset 0 1px 2px rgba(0, 0, 0, 0.1)",
                transition: "all 0.1s ease",
              }}
              transition="all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
              position="relative"
              overflow="hidden"
              _before={{
                content: '""',
                position: "absolute",
                top: 0,
                left: "-100%",
                width: "100%",
                height: "100%",
                background:
                  "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
                transition: "left 0.5s ease",
              }}
            >
              {item.label}
            </LinkButton>
          ))}
        </Stack>

        {/* Mobile Navigation Indicator */}
        <Box
          display={{ base: "block", md: "none" }}
          w="6px"
          h="6px"
          borderRadius="full"
          bg="sky.400"
          flexShrink={0}
        />
      </Flex>
    </Box>
  );
};

export default Header;