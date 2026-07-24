import React, { useEffect } from 'react';

interface PageMetaProps {
  title: string;
  description?: string;
  canonicalPath?: string;
  noindex?: boolean;
}

export const PageMeta: React.FC<PageMetaProps> = ({ 
  title, 
  description,
  canonicalPath,
  noindex = false
}) => {
  useEffect(() => {
    // 1. Title
    document.title = title;

    // Helper to update or create meta tags
    const setMetaTag = (selector: string, attr: string, attrValue: string, content: string) => {
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    // 2. Description
    if (description) {
      setMetaTag('meta[name="description"]', 'name', 'description', description);
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    }
    
    // 3. OG Title
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);

    // 4. Canonical
    if (canonicalPath) {
      const fullUrl = `${window.location.origin}${canonicalPath.startsWith('/') ? '' : '/'}${canonicalPath}`;
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', fullUrl);
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', fullUrl);
    }

    // 5. Robots
    if (noindex) {
      setMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
    } else {
      // Remove noindex if it exists from a previous page
      const robotsTag = document.querySelector('meta[name="robots"]');
      if (robotsTag && robotsTag.getAttribute('content')?.includes('noindex')) {
        setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');
      }
    }

  }, [title, description, canonicalPath, noindex]);

  return null;
};
