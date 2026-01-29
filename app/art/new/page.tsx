
// Page for creating new artwork listings

import CreateArtworkForm from "@/components/CreateArtworkForm";

export default function NewArtPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <a
            href="/art"
            className="text-blue-500 hover:text-blue-600 mb-4 inline-block"
          >
            ← Back to Feed
          </a>
          <h1 className="text-3xl font-bold">Create New Artwork Listing</h1>
        </div>
        
        <CreateArtworkForm />
      </div>
    </div>
  );
}