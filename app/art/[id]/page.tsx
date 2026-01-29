
// SERVER COMPONENT - Preloads artwork details on the server

import { preloadQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import ArtworkDetailsClient from "@/components/ArtworkDetailsClient";

export default async function ArtworkDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  // SERVER-SIDE: Preload the getArtworkById query
  
  const preloadedArtwork = await preloadQuery(api.artworks.getArtworkById, {
    id: id as Id<"artworks">,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <a
          href="/art"
          className="text-blue-500 hover:text-blue-600 mb-6 inline-block"
        >
          ← Back to Feed
        </a>
        
        
        <ArtworkDetailsClient preloadedArtwork={preloadedArtwork} />
      </div>
    </div>
  );
}