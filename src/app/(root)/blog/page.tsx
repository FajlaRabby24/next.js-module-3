import Link from "next/link";

const blogPosts = [
  {
    id: 1,
    title: "Learn Next.js",
    slug: "nextjs-course",
    from: "homepage",
  },
  {
    id: 2,
    title: "Tailwind css guide",
    slug: "tailwind-guide",
    from: "newsletter",
  },
  {
    id: 3,
    title: "Master React Hooks",
    slug: "react-hooks",
    from: "twitter",
  },
];

const BlogPage = () => {
  return (
    <div>
      <h1 className="text-semibold mb-4 text-2xl">Blog Posts</h1>
      {blogPosts.map((post) => (
        <li key={post.id}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
    </div>
  );
};

export default BlogPage;
