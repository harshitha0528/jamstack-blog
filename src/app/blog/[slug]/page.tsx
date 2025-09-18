/*import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const postsDir = path.join(process.cwd(), "posts");
  const filePath = path.join(postsDir, `${params.slug}.md`);
  if (!fs.existsSync(filePath)) {
    return (
      <div>
        <h1>Not found</h1>
        <p>Post not found: {params.slug}</p>
      </div>
    );
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  const processed = await remark().use(html).process(content);
  const contentHtml = processed.toString();

  return (
    <article>
      <h1>{data.title}</h1>
      <div style={{ color: "#666", marginBottom: 16 }}>{data.date}</div>
      <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </article>
  );
}
*/
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

interface BlogPostProps {
  params: { slug: string };
}

export default async function BlogPost(props: BlogPostProps) {
  // Await the params
  const { params } = await props;

  const postsDir = path.join(process.cwd(), "posts");
  const filePath = path.join(postsDir, `${params.slug}.md`);

  if (!fs.existsSync(filePath)) {
    return (
      <div>
        <h1>Not found</h1>
        <p>Post not found: {params.slug}</p>
      </div>
    );
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  const processedContent = await remark().use(html).process(content);
  const contentHtml = processedContent.toString();

  return (
    <main style={{ padding: 20 }}>
      <h1>{data.title}</h1>
      <p style={{ color: "#666" }}>{data.date}</p>
      <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </main>
  );
}
