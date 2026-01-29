
// SERVER COMPONENT - Preloads data on the server using Convex

import { preloadQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import ArtFeedClient from "@/components/ArtFeedClient";

export default async function ArtPage() {

  // SERVER-SIDE: Preload the listArtworks query
  
  const preloadedArtworks = await preloadQuery(api.artworks.listArtworks);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Art Feed</h1>
          <a
            href="/art/new"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Create New Listing
          </a>
        </div>
        
        
        <ArtFeedClient preloadedArtworks={preloadedArtworks} />
      </div>
    </div>
  );
}