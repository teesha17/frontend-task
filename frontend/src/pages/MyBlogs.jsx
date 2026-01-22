import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchMyBlogs, deleteBlog } from "@/api/blogApi";
import BlogDetail from "@/components/BlogDetail";
import CreateBlog from "@/components/CreateBlog";
import EditBlog from "@/components/EditBlog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Trash2, Edit } from "lucide-react";

export default function MyBlogs() {
  const [selectedId, setSelectedId] = useState(null);
  const queryClient = useQueryClient();

  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ["myBlogs"],
    queryFn: fetchMyBlogs,
  });

  // Auto-select first blog when data loads
  useEffect(() => {
    if (blogs?.length && selectedId === null) {
      const firstBlogId = blogs[0]._id || blogs[0].id;
      setSelectedId(firstBlogId);
    }
  }, [blogs, selectedId]);

  // Delete blog mutation
  const deleteBlogMutation = useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries(["myBlogs"]);
      queryClient.invalidateQueries(["blogs"]);
      // Clear selection if deleted blog was selected
      setSelectedId(null);
    },
  });

  const handleDeleteBlog = (blogId) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      deleteBlogMutation.mutate(blogId);
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
        <div className="md:col-span-2">
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="text-red-600">Error loading your blogs</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Left Panel */}
      <div className="space-y-6">
        <CreateBlog />
        <div className="space-y-3 h-[520px] overflow-y-auto pr-2">
          {blogs?.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>You haven't created any blogs yet.</p>
              <p className="text-sm mt-2">Create your first blog above!</p>
            </div>
          ) : (
            blogs?.map((blog) => {
              const blogId = blog._id || blog.id;
              return (
                <Card
                  key={blogId}
                  onClick={() => setSelectedId(blogId)}
                  className={`cursor-pointer transition border hover:shadow-md ${
                    selectedId === blogId
                      ? "border-blue-500 bg-blue-50 shadow-sm"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-xs text-blue-600 font-semibold">
                          {blog.category?.join(" • ") || "Uncategorized"}
                        </p>
                        <h3 className="font-semibold mt-1">{blog.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                          {blog.description}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1">
                        <EditBlog blogId={blogId}>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </EditBlog>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteBlog(blogId);
                          }}
                          disabled={deleteBlogMutation.isPending}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>

      {/* Right Panel */}
      <div className="md:col-span-2 bg-white rounded-xl p-6 shadow-sm">
        <BlogDetail blogId={selectedId} />
      </div>
    </div>
  );
}
