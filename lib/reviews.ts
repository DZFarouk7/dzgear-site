export interface Review {
  author: string;
  country: string;
  rating: number;
  quote: string;
  date: string;          // order date, as recorded on the platform
  scope: string;         // what the order covered
  source: string;        // where the review was left
}

// Real orders, copied from the Fiverr review history — nothing invented.
export const REVIEWS: Review[] = [
  {
    author: "zansarenee",
    country: "United States",
    rating: 5,
    quote: "Very fast and good!!!!",
    date: "2025",
    scope: "Remote setup, 1 day",
    source: "Fiverr",
  },
  {
    author: "Kimi",
    country: "Belgium",
    rating: 5,
    quote: "Good work, thanks!",
    date: "2025",
    scope: "Remote setup, 4 days",
    source: "Fiverr",
  },
  {
    author: "nasscarjimmy",
    country: "United States",
    rating: 5,
    quote: "Fast and professional.",
    date: "2025",
    scope: "Remote setup, 1 day",
    source: "Fiverr",
  },
  {
    author: "charlene117",
    country: "United States",
    rating: 5,
    quote: "Awesome and knowledgeable",
    date: "2025",
    scope: "Remote setup, 1 day",
    source: "Fiverr",
  },
  {
    author: "Debbie Ann W.",
    country: "Jamaica",
    rating: 5,
    quote: "Knowledgeable and communication was easy.",
    date: "2023",
    scope: "Remote setup, 1 day",
    source: "Fiverr",
  },
];

export const RATING = {
  value: 5,
  count: REVIEWS.length,
};
