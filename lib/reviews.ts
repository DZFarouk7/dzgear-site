export interface Review {
  author: string;
  country: string;
  rating: number;
  quote: string;
  date: string;          // order date, as recorded on the platform
  scope: string;         // what the order covered
  source: string;        // what the review came from
  avatar: string;        // illustrative avatar, not the reviewer's photo
}

// Real completed orders, copied as written — nothing invented.
// Avatars are generated illustrative portraits, NOT photos of the reviewers.
export const REVIEWS: Review[] = [
  {
    author: "zansarenee",
    country: "United States",
    rating: 5,
    quote: "Very fast and good!!!!",
    date: "2025",
    scope: "Remote setup, 1 day",
    source: "Verified order",
    avatar: "/avatars/zansarenee.png",
  },
  {
    author: "Kimi",
    country: "Belgium",
    rating: 5,
    quote: "Good work, thanks!",
    date: "2025",
    scope: "Remote setup, 4 days",
    source: "Verified order",
    avatar: "/avatars/Kimi.png",
  },
  {
    author: "nasscarjimmy",
    country: "United States",
    rating: 5,
    quote: "Fast and professional.",
    date: "2025",
    scope: "Remote setup, 1 day",
    source: "Verified order",
    avatar: "/avatars/nasscarjimmy.png",
  },
  {
    author: "charlene117",
    country: "United States",
    rating: 5,
    quote: "Awesome and knowledgeable",
    date: "2025",
    scope: "Remote setup, 1 day",
    source: "Verified order",
    avatar: "/avatars/charlene117.png",
  },
  {
    author: "Debbie Ann W.",
    country: "Jamaica",
    rating: 5,
    quote: "Knowledgeable and communication was easy.",
    date: "2023",
    scope: "Remote setup, 1 day",
    source: "Verified order",
    avatar: "/avatars/Debbie-Ann-W.png",
  },
];

export const RATING = {
  value: 5,
  count: REVIEWS.length,
};
