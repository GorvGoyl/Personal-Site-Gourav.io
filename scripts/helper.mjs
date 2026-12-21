import { readFileSync } from 'node:fs';
import path from 'node:path';

export const homeUrl = 'https://gourav.io';
export const getPublishedPostsFrontmatter = () => {
    const cacheFilePath = path.join(process.cwd(), 'frontmatterOfPublishedAndPreviewPosts.json');
    const data = readFileSync(cacheFilePath);

    // @ts-expect-error
    const FrontmatterBlogIndexArr = JSON.parse(data);
    const publishedPostsFrontmatter = FrontmatterBlogIndexArr.filter((fm) => {
        return fm.published && fm.date <= new Date().toISOString();
    });

    return publishedPostsFrontmatter;
};

export const getPublishedPostsSlugs = () => {
    const FrontmatterBlogIndexArr = getPublishedPostsFrontmatter();
    const publishedPostsSlugs = FrontmatterBlogIndexArr.map((fm) => {
        return `/blog/${fm.slug}`;
    });

    return publishedPostsSlugs;
};
