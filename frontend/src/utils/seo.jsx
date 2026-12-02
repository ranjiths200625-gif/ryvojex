import { useEffect } from 'react';

export const SEO = ({
  title,
  description = 'RYVOJEX is a Creative Digital Studio offering Website Development, Poster Design, Logo Design, Photo Editing, and Video Editing worldwide.',
}) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | RYVOJEX — Creative Digital Studio`
      : 'RYVOJEX | Creative Digital Studio — Your Vision, Our Creation.';
    document.title = fullTitle;

    const updateMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          el.setAttribute('property', selector.match(/property="([^"]+)"/)[1]);
        } else {
          el.setAttribute('name', selector.match(/name="([^"]+)"/)[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', fullTitle);
    updateMeta('meta[property="og:description"]', 'content', description);
  }, [title, description]);

  return null;
};

export default SEO;
