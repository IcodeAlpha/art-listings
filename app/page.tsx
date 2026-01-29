
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">Art Listings</h1>
        <div className="space-x-4">
          <Link
            href="/art"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Browse Artworks
          </Link>
          <Link
            href="/art/new"
            className="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Create Listing
          </Link>
        </div>
      </div>
    </div>
  );
}