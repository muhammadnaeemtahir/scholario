const proseContentClasses =
  "prose prose-lg max-w-none dark:prose-invert prose-pre:overflow-x-auto prose-img:rounded-lg prose-code:rounded-sm prose-code:bg-accent-soft prose-code:px-1 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:rounded-none [&_table]:block [&_table]:overflow-x-auto dark:prose-pre:ring-1 dark:prose-pre:ring-border mt-8";

export function ProseContent({ html }: { html: string }) {
  return (
    <div
      className={proseContentClasses}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
