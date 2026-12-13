declare module 'prismjs' {
  interface Grammar {
    [key: string]: unknown;
  }

  const Prism: {
    languages: Record<string, Grammar | undefined>;
    highlight: (text: string, grammar: Grammar, language: string) => string;
  };

  export default Prism;
}

declare module 'prismjs/components/*';
declare module 'prismjs/themes/*';
