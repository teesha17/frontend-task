import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "@/api/blogApi";
import { Skeleton } from "@/components/ui/skeleton";

export default function BlogDetail({ blogId }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => fetchBlogById(blogId),
    enabled: !!blogId,
  });

  if (!blogId)
    return <p className="text-gray-400">Select a blog to read</p>;

  if (isLoading) return <Skeleton className="h-96 w-full" />;

  if (error)
    return (
      <div className="text-center py-8">
        <p className="text-red-600">Error loading blog</p>
        <p className="text-sm text-gray-500 mt-2">
          {error.response?.data?.message || "Please try again later"}
        </p>
      </div>
    );

  if (!data)
    return <p className="text-gray-400">Blog not found</p>;

  return (
    <div className="space-y-4">
      {data.coverImage && (
        <img
          src={data.coverImage}
          alt={data.title}
          className="rounded-xl w-full h-60 object-cover"
        />
      )}

      <p className="text-sm text-blue-600 font-semibold">
        {data.category?.join(" • ") || "Uncategorized"}
      </p>

      <h1 className="text-2xl font-bold">{data.title}</h1>

      <p className="text-gray-500 text-sm">
        {data.date ? new Date(data.date).toDateString() : ""}
      </p>

      <div 
        className="leading-relaxed text-gray-700 whitespace-pre-line"
        style={{ whiteSpace: 'pre-line' }}
      >
        {data.content?.replace(/\\n/g, '\n') || data.content}
      </div>
    </div>
  );
}
