/* eslint-disable @typescript-eslint/no-explicit-any */
// components/blog/GoogleAdsBlock.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Box, Text, Spinner } from '@chakra-ui/react';
import { TriangleAlert } from 'lucide-react';
import { Alert } from '@/components/ui/alert';

interface GoogleAdsBlockProps {
  slot: string | number;
  format?: 'rectangle' | 'banner' | 'square' | 'responsive';
  style?: React.CSSProperties;
  lazy?: boolean;
  'data-testid'?: string;
}

const GoogleAdsBlock: React.FC<GoogleAdsBlockProps> = ({ 
  slot,
  format = 'rectangle',
  style,
  lazy = true,
  'data-testid': testId = 'google-ads-block'
}) => {
  const adRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(!lazy);
  const [adLoaded, setAdLoaded] = useState(false);
  const [adError, setAdError] = useState(false);

  const getAdSize = () => {
    switch (format) {
      case 'banner':
        return { width: 728, height: 90 };
      case 'square':
        return { width: 300, height: 300 };
      case 'responsive':
        return { width: '100%', height: 'auto' };
      default:
        return { width: 336, height: 280 };
    }
  };

  const adSize = getAdSize();

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!lazy || isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (adRef.current) {
      observer.observe(adRef.current);
    }

    return () => observer.disconnect();
  }, [lazy, isVisible]);

  // Load AdSense script and initialize ad
  useEffect(() => {
    if (!isVisible) return;

    const loadAd = async () => {
      try {
        // Check if AdSense is available
        if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
          // Push ad to AdSense queue
          ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
          setAdLoaded(true);
        } else {
          // AdSense not loaded, show placeholder
          setTimeout(() => setAdLoaded(true), 1000);
        }
      } catch (error) {
        console.error('AdSense error:', error);
        setAdError(true);
      }
    };

    loadAd();
  }, [isVisible]);

  if (adError) {
    return (
      <Box
        ref={adRef}
        minH="280px"
        display="flex"
        alignItems="center"
        justifyContent="center"
        data-testid={`${testId}-error`}
      >
        <Alert status="warning" size="sm">
          <TriangleAlert />
          Ad could not be loaded
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      ref={adRef}
      bg="white"
      rounded="xl"
      shadow="sm"
      p={4}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minH={typeof adSize.height === 'string' ? '280px' : `${adSize.height}px`}
      border="1px"
      borderColor="gray.200"
      position="relative"
      style={style}
      data-testid={testId}
    >
      {!isVisible ? (
        <Spinner size="md" color="blue.500" />
      ) : !adLoaded ? (
        <>
          <Spinner size="sm" color="blue.500" mb={2} />
          <Text fontSize="xs" color="gray.500">Loading ad...</Text>
        </>
      ) : (
        <>
          <Text
            fontSize="lg"
            fontWeight="bold"
            color="gray.800"
            mb={2}
            textAlign="center"
          >
            Google
          </Text>
          <Text
            fontSize="lg"
            fontWeight="bold"
            color="gray.800"
            mb={2}
            textAlign="center"
          >
            advertisement
          </Text>
          <Text
            fontSize="md"
            color="gray.600"
            textAlign="center"
          >
            block{slot}
          </Text>
          
          {/* Production AdSense Code - Uncomment when ready */}
          {/*
          <ins
            className="adsbygoogle"
            style={{
              display: 'block',
              width: adSize.width,
              height: adSize.height
            }}
            data-ad-client="ca-pub-8810989724086854"
            data-ad-slot={`${slot}`}
            data-ad-format={format === 'responsive' ? 'auto' : 'rectangle'}
            data-full-width-responsive={format === 'responsive' ? 'true' : 'false'}
          />
          */}
        </>
      )}
    </Box>
  );
};

export default React.memo(GoogleAdsBlock);