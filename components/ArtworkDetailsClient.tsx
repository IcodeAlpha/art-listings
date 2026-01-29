
// CLIENT COMPONENT - Uses preloaded query to display artwork details

"use client";

import { usePreloadedQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Preloaded } from "convex/nextjs";
import { useState } from "react";

export default function ArtworkDetailsClient({
  preloadedArtwork,
}: {
  preloadedArtwork: Preloaded<typeof api.artworks.getArtworkById>;
}) {
  
  const artwork = usePreloadedQuery(preloadedArtwork);
  
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  
  if (artwork === null) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Artwork Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          The artwork you're looking for doesn't exist or has been removed.
        </p>
        <a
          href="/art"
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition"
        >
          Browse All Artworks
        </a>
      </div>
    );
  }

  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Image Gallery */}
      {artwork.images && artwork.images.length > 0 ? (
        <div>
          
          <div className="aspect-video bg-gray-200 overflow-hidden">
            <img
              src={artwork.images[selectedImageIndex]}
              alt={artwork.title}
              className="w-full h-full object-contain"
            />
          </div>

          
          {artwork.images.length > 1 && (
            <div className="flex gap-2 p-4 bg-gray-50">
              {artwork.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`w-20 h-20 rounded overflow-hidden border-2 transition ${
                    selectedImageIndex === index
                      ? "border-blue-500"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${artwork.title} - ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        
        <div className="aspect-video bg-gray-200 flex items-center justify-center">
          <span className="text-gray-400 text-6xl">🖼️</span>
        </div>
      )}

      
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">{artwork.title}</h1>

        
        {artwork.price !== undefined && (
          <div className="mb-4">
            <span className="text-2xl font-semibold text-green-600">
              ${artwork.price.toFixed(2)}
            </span>
          </div>
        )}

        
        {artwork.description && (
          <div className="mb-4">
            <h2 className="text-lg font-semibold mb-2">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">
              {artwork.description}
            </p>
          </div>
        )}

        
        <div className="text-sm text-gray-500 mt-6">
          <p>
            Listed on {new Date(artwork.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}