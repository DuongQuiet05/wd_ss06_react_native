import type { Post } from "../components/PostItem";

export const initialData: Post[] = [
  {
    id: "1",
    title: "React Native là gì?",
    author: "John Doe",
    date: "2021-09-01",
  },
  {
    id: "2",
    title: "Làm quen với Redux",
    author: "Jane Smith",
    date: "2021-09-05",
  },
  {
    id: "3",
    title: "Giới thiệu về JavaScript",
    author: "Alice Johnson",
    date: "2021-09-10",
  },
  {
    id: "4",
    title: "Hướng dẫn CSS Flexbox",
    author: "Bob Brown",
    date: "2021-09-12",
  },
  {
    id: "5",
    title: "Học lập trình web từ đâu?",
    author: "Charlie Davis",
    date: "2021-09-15",
  },
];

function generatePage(startId: number, size: number): Post[] {
  const authors = ["Luna", "Milo", "Ethan", "Ava", "Noah", "Emma"];
  const topics = [
    "TypeScript Tips",
    "React Navigation",
    "Performance Tuning",
    "Testing Library",
    "State Management",
    "UI Patterns",
  ];

  const arr: Post[] = [];
  for (let i = 0; i < size; i++) {
    const idNum = startId + i;
    arr.push({
      id: String(idNum),
      title: `${topics[idNum % topics.length]} #${idNum}`,
      author: authors[idNum % authors.length],
      date: `2021-10-${String((idNum % 28) + 1).padStart(2, "0")}`,
    });
  }
  return arr;
}

export type FetchPostsParams = { page: number; pageSize: number };

export async function fetchPosts({
  page,
  pageSize,
}: FetchPostsParams): Promise<{
  items: Post[];
  total: number;
  hasMore: boolean;
}> {
  await new Promise((r) => setTimeout(r, 800));

  const TOTAL = 40;
  const startId = 6 + (page - 1) * pageSize;
  let items: Post[];

  if (page === 1) {
    const remaining = Math.max(0, pageSize - initialData.length);
    items = [...initialData, ...generatePage(6, remaining)];
  } else {
    items = generatePage(startId, pageSize);
  }

  const produced = (page - 1) * pageSize + items.length;
  const hasMore = produced < TOTAL;

  const over = Math.max(0, produced - TOTAL);
  if (over > 0) items = items.slice(0, items.length - over);

  return { items, total: TOTAL, hasMore };
}
