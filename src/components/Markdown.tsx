'use client';
import { Children, isValidElement, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import Mermaid from './Mermaid';

const isMermaid = (className?: string) => /language-mermaid/.test(className ?? '');

const text = (node: ReactNode): string =>
  Children.toArray(node).map((c) => (typeof c === 'string' ? c : isValidElement(c) ? text((c.props as { children?: ReactNode }).children) : '')).join('');

/** Markdown with GitHub tables, syntax highlighting and Mermaid diagrams. */
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeHighlight, { detect: false, ignoreMissing: true }]]}
        components={{
          h1: ({ children: kids }) => <h2>{kids}</h2>,
          pre({ children: kids }) {
            const child = Children.toArray(kids)[0];
            if (isValidElement(child) && isMermaid((child.props as { className?: string }).className)) {
              return <Mermaid code={text((child.props as { children?: ReactNode }).children).trim()} />;
            }
            return <pre>{kids}</pre>;
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
