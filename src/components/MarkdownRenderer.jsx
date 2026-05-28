import React, { useState, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import { Check, Copy } from 'lucide-react';

/**
 * Renders a code block with syntax highlighting and a copy button.
 */
function CodeBlock({ className, children, ...props }) {
  const [copied, setCopied] = useState(false);
  const codeText = String(children).replace(/\n$/, '');
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : '';

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = codeText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [codeText]);

  return (
    <div className="relative group">
      {/* Language badge & copy button */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-[#161b22]">
        <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider font-[var(--font-mono)]">
          {language || 'code'}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200 cursor-pointer"
          aria-label="Copy code"
          id="copy-code-button"
        >
          {copied ? (
            <>
              <Check size={13} className="text-[var(--success)]" />
              <span className="text-[var(--success)]">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <code className={className} {...props}>
        {children}
      </code>
    </div>
  );
}

/**
 * Detects image URLs in content and renders them as images.
 */
function ImageRenderer({ src, alt }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[var(--bg-tertiary)] border border-white/5 text-[var(--text-muted)] text-sm">
        <span>🖼️</span>
        <span>Image failed to load</span>
      </div>
    );
  }

  return (
    <div className="relative my-2 inline-block max-w-full">
      {!loaded && (
        <div className="w-full h-48 rounded-xl animate-shimmer" />
      )}
      <img
        src={src}
        alt={alt || 'Generated image'}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`rounded-xl max-w-full shadow-lg transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0 absolute inset-0'
        }`}
        style={{ maxHeight: '400px' }}
      />
    </div>
  );
}

/**
 * Renders markdown content with syntax highlighting, GFM support,
 * and custom components for code blocks and images.
 */
export default function MarkdownRenderer({ content }) {
  return (
    <div className="markdown-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
        components={{
          code({ className, children, ...props }) {
            const isBlock = className?.includes('hljs') || className?.includes('language-');
            if (isBlock) {
              return <CodeBlock className={className} {...props}>{children}</CodeBlock>;
            }
            return <code className={className} {...props}>{children}</code>;
          },
          img({ src, alt }) {
            return <ImageRenderer src={src} alt={alt} />;
          },
          // Open links in new tab
          a({ href, children }) {
            return (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
