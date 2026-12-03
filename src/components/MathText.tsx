import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface Segment {
  type: 'text' | 'inline' | 'display';
  content: string;
}

function parseLatexSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  const len = input.length;

  while (i < len) {
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        segments.push({
          type: 'display',
          content: input.slice(i + 2, end),
        });
        i = end + 2;
        continue;
      }
    }
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        segments.push({
          type: 'inline',
          content: input.slice(i + 1, end),
        });
        i = end + 1;
        continue;
      }
    }

    // Consume plain text until next $
    let nextDollar = input.indexOf('$', i);
    if (nextDollar === -1) nextDollar = len;
    if (nextDollar === i) {
      // Unmatched single $, emit literally
      segments.push({ type: 'text', content: '$' });
      i += 1;
    } else {
      segments.push({ type: 'text', content: input.slice(i, nextDollar) });
      i = nextDollar;
    }
  }

  return segments;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const rendered = useMemo(() => {
    const segments = parseLatexSegments(text);
    return segments.map((seg, idx) => {
      if (seg.type === 'text') {
        return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
      }
      const html = katex.renderToString(seg.content, {
        displayMode: seg.type === 'display',
        throwOnError: false,
        strict: false,
      });
      if (seg.type === 'display') {
        return (
          <span
            key={idx}
            className="block my-1.5 overflow-x-auto max-w-full"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      return (
        <span
          key={idx}
          className="inline-block align-baseline"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    });
  }, [text]);

  return <span className={className}>{rendered}</span>;
};
