/*import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";

type PostItem = { title: string; date: string; slug: string };

export default function BlogPage() {
  const postsDir = path.join(process.cwd(), "posts");
  const filenames = fs.readdirSync(postsDir);

  const posts: PostItem[] = filenames.map((filename) => {
    const filePath = path.join(postsDir, filename);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(fileContent);
    return {
      title: data.title || filename,
      date: data.date || "",
      slug: filename.replace(".md", ""),
    };
  });

  return (
    <div>
      <h1>Blog</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} style={{ marginBottom: 12 }}>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            <div style={{ color: "#666", fontSize: 13 }}>{post.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
*/
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";

type PostItem = { title: string; date: string; slug: string };

export default function BlogPage() {
  const postsDir = path.join(process.cwd(), "posts");
  const filenames = fs.readdirSync(postsDir);

  const posts: PostItem[] = filenames.map((filename) => {
    const filePath = path.join(postsDir, filename);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(fileContent);
    return {
      title: data.title || filename,
      date: data.date || "",
      slug: filename.replace(".md", ""),
    };
  });

  return (
    <div>
      <h1>Blog</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} style={{ marginBottom: 12 }}>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            <div style={{ color: "#666", fontSize: 13 }}>{post.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
