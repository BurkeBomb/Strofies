export type Poet = { id: string; name: string; slug: string; bio?: string; verified?: boolean }
export type Poem = {
  id: string; title: string; slug: string; body: string;
  year?: number; tags: string[]; language: 'Afrikaans'|'English'|'Other';
  poet: { id: string; name: string; slug: string };
  license?: 'original'|'cc'|'excerpt'; sourceAttribution?: string;
}
