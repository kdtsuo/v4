'use client';
import DOMPurify from 'dompurify';

/**
 * Renders an HTML description from Rubric. It comes from a third party, so scripts and
 * event handlers are stripped first. Browser only: render it after the data is fetched.
 */
export function RubricHtml({ html }: { html: string }) {
  return (
    <div
      className='rubric-description'
      dangerouslySetInnerHTML={{
        __html: DOMPurify.sanitize(html, { ADD_ATTR: ['target'] }),
      }}
    />
  );
}
