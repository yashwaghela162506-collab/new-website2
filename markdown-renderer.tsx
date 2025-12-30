import { useMemo } from "react";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className = "" }: MarkdownRendererProps) {
  const rendered = useMemo(() => {
    let html = content;

    html = html.replace(/^### (.+)$/gm, '<h3 class="text-base font-semibold mt-4 mb-2 text-foreground">$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2 class="text-lg font-semibold mt-4 mb-2 text-foreground">$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1 class="text-xl font-bold mt-4 mb-3 text-foreground">$1</h1>');

    html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

    html = html.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-muted-foreground/10 text-sm font-mono">$1</code>');

    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
      return `<pre class="my-3 p-3 rounded-lg bg-muted-foreground/10 overflow-x-auto"><code class="text-sm font-mono whitespace-pre">${code.trim()}</code></pre>`;
    });

    const lines = html.split('\n');
    let inList = false;
    let listType: 'ul' | 'ol' | null = null;
    const processedLines: string[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const bulletMatch = line.match(/^[\s]*[-•]\s+(.+)$/);
      const numberMatch = line.match(/^[\s]*(\d+)\.\s+(.+)$/);

      if (bulletMatch) {
        if (!inList || listType !== 'ul') {
          if (inList) processedLines.push(listType === 'ol' ? '</ol>' : '</ul>');
          processedLines.push('<ul class="my-2 ml-4 space-y-1">');
          inList = true;
          listType = 'ul';
        }
        processedLines.push(`<li class="flex items-start gap-2"><span class="text-primary mt-1.5 text-xs">●</span><span>${bulletMatch[1]}</span></li>`);
      } else if (numberMatch) {
        if (!inList || listType !== 'ol') {
          if (inList) processedLines.push(listType === 'ol' ? '</ol>' : '</ul>');
          processedLines.push('<ol class="my-2 ml-4 space-y-1 list-decimal list-inside">');
          inList = true;
          listType = 'ol';
        }
        processedLines.push(`<li class="text-foreground"><span class="font-medium text-primary">${numberMatch[1]}.</span> ${numberMatch[2]}</li>`);
      } else {
        if (inList) {
          processedLines.push(listType === 'ol' ? '</ol>' : '</ul>');
          inList = false;
          listType = null;
        }

        if (line.includes('|') && line.trim().startsWith('|')) {
          const cells = line.split('|').filter(c => c.trim());
          if (cells.every(c => /^[-:]+$/.test(c.trim()))) {
            continue;
          }
          const isHeader = i + 1 < lines.length && lines[i + 1].includes('---');
          if (isHeader) {
            processedLines.push(`<div class="my-2 overflow-x-auto"><table class="w-full text-sm"><thead><tr class="border-b border-border">${cells.map(c => `<th class="py-2 px-3 text-left font-semibold text-foreground">${c.trim()}</th>`).join('')}</tr></thead><tbody>`);
          } else if (processedLines[processedLines.length - 1]?.includes('<tbody>')) {
            processedLines.push(`<tr class="border-b border-border/50">${cells.map(c => `<td class="py-2 px-3">${c.trim()}</td>`).join('')}</tr>`);
          } else {
            processedLines.push(`<div class="my-2 grid gap-1 font-mono text-sm bg-muted/50 rounded-lg p-3">${line}</div>`);
          }
        } else if (line.match(/^[A-Z]{2,}.*:/)) {
          processedLines.push(`<div class="mt-3 mb-1 font-semibold text-primary text-sm tracking-wide">${line}</div>`);
        } else if (line.match(/^\$[\d,]+/) || line.match(/^[A-Z]{2,5}:\s*\$/)) {
          processedLines.push(`<div class="font-mono text-sm py-0.5">${line}</div>`);
        } else if (line.trim() === '') {
          processedLines.push('<div class="h-2"></div>');
        } else {
          processedLines.push(`<p class="leading-relaxed">${line}</p>`);
        }
      }
    }

    if (inList) {
      processedLines.push(listType === 'ol' ? '</ol>' : '</ul>');
    }

    return processedLines.join('');
  }, [content]);

  return (
    <div
      className={`prose-sm max-w-none ${className}`}
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  );
}
