
// CLIENT COMPONENT - Form to create new artwork listings

"use client";

import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateArtworkForm() {
  const router = useRouter();
  
  
  const createArtwork = useMutation(api.artworks.createArtwork);

  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrls, setImageUrls] = useState(["", "", ""]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      // CLIENT-SIDE VALIDATION
      if (!title.trim()) {
        throw new Error("Title is required");
      }

      const priceNum = price ? parseFloat(price) : undefined;
      if (price && (isNaN(priceNum!) || priceNum! < 0)) {
        throw new Error("Price must be a positive number");
      }

      // Filter out empty image URLs
      const validImages = imageUrls.filter((url) => url.trim() !== "");
      if (validImages.length > 3) {
        throw new Error("Maximum 3 images allowed");
      }

      // Call the Convex mutation
      await createArtwork({
        title: title.trim(),
        description: description.trim() || undefined,
        price: priceNum,
        images: validImages.length > 0 ? validImages : undefined,
        artistId: "artist-1", // Hardcoded for this task
      });

      // Redirect to feed after successful creation
      router.push("/art");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create artwork");
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter artwork title"
          required
        />
      </div>

      
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium mb-2">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Describe your artwork (optional)"
        />
      </div>

      
      <div className="mb-4">
        <label htmlFor="price" className="block text-sm font-medium mb-2">
          Price ($)
        </label>
        <input
          type="number"
          id="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          step="0.01"
          min="0"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="0.00"
        />
      </div>

      
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">
          Image URLs (up to 3)
        </label>
        {imageUrls.map((url, index) => (
          <input
            key={index}
            type="url"
            value={url}
            onChange={(e) => {
              const newUrls = [...imageUrls];
              newUrls[index] = e.target.value;
              setImageUrls(newUrls);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
            placeholder={`Image URL ${index + 1} (optional)`}
          />
        ))}
        <p className="text-xs text-gray-500 mt-1">
          Enter valid image URLs (e.g., https://example.com/image.jpg)
        </p>
      </div>

      
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Creating..." : "Create Listing"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/art")}
          className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}