import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBlog, fetchBlogById } from "@/api/blogApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function EditBlog({ blogId, children }) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    coverImage: "",
    content: "",
  });

  // Fetch blog data when dialog opens
  useEffect(() => {
    if (open && blogId) {
      setLoading(true);
      fetchBlogById(blogId)
        .then((blog) => {
          setForm({
            title: blog.title || "",
            description: blog.description || "",
            category: blog.category?.join(", ") || "",
            coverImage: blog.coverImage || "",
            content: blog.content || "",
          });
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    }
  }, [open, blogId]);

  const mutation = useMutation({
    mutationFn: ({ id, blog }) => updateBlog(id, blog),
    onSuccess: () => {
      queryClient.invalidateQueries(["blogs"]);
      queryClient.invalidateQueries(["myBlogs"]);
      queryClient.invalidateQueries(["blog", blogId]);
      setOpen(false);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    mutation.mutate({
      id: blogId,
      blog: {
        ...form,
        category: form.category.split(",").map((c) => c.trim()).filter(Boolean),
        date: new Date().toISOString(),
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Blog</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="py-8 text-center text-gray-500">Loading...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-3">
            <Input
              placeholder="Blog Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />

            <Input
              placeholder="Categories (comma separated)"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />

            <Input
              placeholder="Cover Image URL"
              value={form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            />

            <Textarea
              placeholder="Short Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <Textarea
              placeholder="Full Blog Content"
              rows={6}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />

            <Button type="submit" className="w-full" disabled={mutation.isPending}>
              {mutation.isPending ? "Updating..." : "Update Blog"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
