import type { Metadata } from "next";
import BlogArticlePage, {
  generateStaticParams,
} from "../blog/[slug]/page";
import { getSeoArticle } from "../../lib/data/blog-posts";
import { defaultOgImages } from "@/lib/og";

type RootArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export { generateStaticParams };

export async function generateMetadata({
  params,
}: RootArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getSeoArticle(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: `/blog/${article.slug}/`,
    },
    openGraph: {
    images: defaultOgImages,
      title: article.metaTitle,
      description: article.metaDescription,
      url: `/blog/${article.slug}/`,
    },
  };
}

export default BlogArticlePage;
