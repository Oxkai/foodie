import React from "react";

export function useHotelReview() {
  
  // Mock data for foodie app - simulating restaurant reviews
  const getAllReviews = async () => {
    try {
      console.log("📖 Fetching all restaurant reviews...");
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock restaurant review data
      const reviews = [
        {
          hotel: "Gourmet Bistro",
          reviewer: "0xa1b2c3d4e5f6789012345678901234567890abcd",
          reviewText: "Amazing pasta and great atmosphere! The chef really knows how to make authentic Italian cuisine.",
          ipfsHash: "QmbabLjL5TYJteMXUEfVwZTAuTToNFfgHfiCUJ6M1Kbbbw",
          rating: 4.5,
          likes: 1234,
          location: "New York"
        },
        {
          hotel: "Coastal Kitchen",
          reviewer: "0xb2c3d4e5f6789012345678901234567890abcdef",
          reviewText: "Fresh seafood and beautiful ocean views. Perfect for a romantic dinner by the coast.",
          ipfsHash: "QmYwZTAuTToNFfgHfiCUJ6M1KbbbwQmbabLjL5TYJteMXUE",
          rating: 4.2,
          likes: 987,
          location: "Los Angeles"
        },
        {
          hotel: "Pasta Palace",
          reviewer: "0xc3d4e5f6789012345678901234567890abcdef12",
          reviewText: "Best Italian food in the city! The carbonara is absolutely divine and the service is excellent.",
          ipfsHash: "QmTToNFfgHfiCUJ6M1KbbbwQmbabLjL5TYJteMXUEfVwZ",
          rating: 4.8,
          likes: 2156,
          location: "Chicago"
        },
        {
          hotel: "Sushi Master",
          reviewer: "0xd4e5f6789012345678901234567890abcdef1234",
          reviewText: "Incredible sushi and sashimi. The chef's knife skills are mesmerizing to watch.",
          ipfsHash: "QmNFfgHfiCUJ6M1KbbbwQmbabLjL5TYJteMXUEfVwZTAu",
          rating: 4.7,
          likes: 1876,
          location: "San Francisco"
        },
        {
          hotel: "BBQ Heaven",
          reviewer: "0xe5f6789012345678901234567890abcdef123456",
          reviewText: "Smoky, tender brisket that melts in your mouth. The ribs are fall-off-the-bone perfect!",
          ipfsHash: "QmHfiCUJ6M1KbbbwQmbabLjL5TYJteMXUEfVwZTAuTToN",
          rating: 4.6,
          likes: 1456,
          location: "Austin"
        }
      ];

      console.log("✅ Mock reviews generated:", reviews);

      return reviews.map((review: any, index: number) => ({
        id: index,
        hotelAddress: review.hotel || "Unknown Restaurant",
        reviewer: review.reviewer || "Unknown",
        reviewText: review.reviewText || "No review text",
        ipfsHash: review.ipfsHash || "No IPFS hash",
        rating: review.rating ? Number(review.rating) : 0,
        likes: review.likes ? Number(review.likes) : 0,
        hotel: review.hotel,
        location: review.location
      }));
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("❌ Failed to fetch restaurant reviews:", error.message);
      } else {
        console.error("❌ Unknown error occurred during review fetch:", error);
      }
      return [];
    }
  };
  
  return {
    getAllReviews,
    address: "0x1234567890abcdef1234567890abcdef12345678", // Mock address
    isConnected: true, // Mock connection
  };
}
