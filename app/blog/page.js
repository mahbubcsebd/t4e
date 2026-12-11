import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogGridSection from "@/components/sections/blog/BlogGridSection";
import { getAllPosts } from "@/lib/markdown";
import { getBlogIndexMetadata } from "@/lib/metadata";

export const metadata = getBlogIndexMetadata("en");

export default function BlogPage() {
  const posts = getAllPosts('en');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <BlogGridSection posts={posts} currentLang="en" />
      </main>
      <Footer />
    </div>
  );
}
