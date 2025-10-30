export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/', '/admin/'],
    },
    sitemap: 'https://nike-redesign.vercel.app/sitemap.xml', // Replace with your actual domain
  };
}
