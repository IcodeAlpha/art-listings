


"use client";

import { usePreloadedQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Preloaded } from "convex/nextjs";
import Link from "next/link";

export default function ArtFeedClient({
  preloadedArtworks,
}: {
  preloadedArtworks: Preloaded<typeof api.artworks.listArtworks>;
}) {
  
  const artworks = usePreloadedQuery(preloadedArtworks);

  
  if (artworks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg mb-4">No artworks yet</p>
        <Link
          href="/art/new"
          className="text-blue-500 hover:text-blue-600 underline"
        >
          Create the first listing
        </Link>
      </div>
    );
  }

  // Display artworks in a grid
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {artworks.map((artwork) => (
        <Link
          key={artwork._id}
          href={`/art/${artwork._id}`}
          className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
        >
          
          {artwork.images && artwork.images.length > 0 ? (
            <div className="aspect-square bg-gray-200 overflow-hidden">
              <img
                src={artwork.images[0]}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-square bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-4xl">🖼️</span>
            </div>
          )}

          
          <div className="p-4">
            <h2 className="text-xl font-semibold mb-2 line-clamp-2">
              {artwork.title}
            </h2>
            {artwork.price !== undefined && (
              <p className="text-green-600 font-semibold text-lg">
                ${artwork.price.toFixed(2)}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}