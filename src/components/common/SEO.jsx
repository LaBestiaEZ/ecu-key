import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SEO = ({ title, description, keywords, canonical, noIndex = false }) => {
  const location = useLocation();
  const baseUrl = 'https://www.ecu-key.es';
  
  useEffect(() => {
    // Update title
    if (title) {
      document.title = title;
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
      document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
      document.querySelector('meta[name="title"]')?.setAttribute('content', title);
    }
    
    // Update description
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
      document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
    }
    
    // Update keywords
    if (keywords) {
      document.querySelector('meta[name="keywords"]')?.setAttribute('content', keywords);
    }
    
    // Update canonical URL
    const canonicalUrl = canonical || `${baseUrl}${location.pathname}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;
    
    // Update Open Graph URL
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[name="twitter:url"]')?.setAttribute('content', canonicalUrl);

    // Update robots directives
    const robotsContent = noIndex ? 'noindex, nofollow' : 'index, follow';
    document.querySelector('meta[name="robots"]')?.setAttribute('content', robotsContent);
    document.querySelector('meta[name="googlebot"]')?.setAttribute('content', robotsContent);
  }, [title, description, keywords, canonical, location, noIndex]);
  
  return null;
};

export default SEO;
