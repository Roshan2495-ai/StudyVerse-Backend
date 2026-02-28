const dataUtils = require('../utils/dataUtils');

const getSitemap = (req, res) => {
    res.type('application/xml');

    // Basic Sitemap generation
    const baseUrl = process.env.FRONTEND_URL || 'https://studyverse.com';
    let sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    sitemapContent += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    sitemapContent += `  <url>\n    <loc>${baseUrl}/</loc>\n    <priority>1.0</priority>\n  </url>\n`;

    // Dynamically adding class routes
    const classes = dataUtils.getClasses();
    classes.forEach(c => {
        sitemapContent += `  <url>\n    <loc>${baseUrl}/class/${c.slug}</loc>\n    <priority>0.8</priority>\n  </url>\n`;
    });

    sitemapContent += `</urlset>`;

    res.send(sitemapContent);
};

const getRobots = (req, res) => {
    res.type('text/plain');

    const baseUrl = process.env.BASE_URL || 'https://studyverse.com';
    const robotsContent = `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml`;

    res.send(robotsContent);
};

module.exports = {
    getSitemap,
    getRobots
};
