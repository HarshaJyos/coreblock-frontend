// components/blog/ErrorBoundary.tsx
'use client';

import React from 'react';
import { Box, Button, VStack, Text } from '@chakra-ui/react';
import {Alert} from "@/components/ui/alert";
import { TriangleAlert } from "lucide-react";

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error; resetError: () => void }>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Blog section error:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return <FallbackComponent error={this.state.error} resetError={this.resetError} />;
      }

      return (
        <Box p={8}>
          <Alert status="error" borderRadius="xl">
            <TriangleAlert />
            <VStack align="start" gap={2}>
              <Text fontWeight="bold">Something went wrong</Text>
              <Text fontSize="sm">
                {this.state.error?.message || 'An unexpected error occurred while loading the blog section.'}
              </Text>
              <Button size="sm" colorScheme="red" variant="outline" onClick={this.resetError}>
                Try Again
              </Button>
            </VStack>
          </Alert>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;