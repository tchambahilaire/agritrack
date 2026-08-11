import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://agritrack.com', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: 'https://agritrack.com/products', lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: 'https://agritrack.com/dashboard', lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
    { url: 'https://agritrack.com/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: 'https://agritrack.com/faq', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: 'https://agritrack.com/contact', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: 'https://agritrack.com/terms', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
  ]
}
