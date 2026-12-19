// Shared in-memory data. Already filled in, you do not need to change it.
export interface Book {
  id: number;
  title: string;
  author: string;
  genre: "web" | "backend" | "design";
  year: number;
}

export const books: Book[] = [
  { id: 1, title: "Learning React", author: "Alex Banks", genre: "web", year: 2020 },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke", genre: "web", year: 2018 },
  { id: 3, title: "Node.js Design Patterns", author: "Mario Casciaro", genre: "backend", year: 2020 },
  { id: 4, title: "Refactoring UI", author: "Adam Wathan", genre: "design", year: 2018 },
  { id: 5, title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", genre: "backend", year: 2017 },
  { id: 6, title: "The Design of Everyday Things", author: "Don Norman", genre: "design", year: 2013 },
  { id: 7, title: "React Up and Running", author: "Stoyan Stefanov", genre: "web", year: 2021 },
  { id: 8, title: "You Don't Know JS Yet", author: "Kyle Simpson", genre: "web", year: 2019 },
  { id: 9, title: "Building Microservices", author: "Sam Newman", genre: "backend", year: 2021 },
  { id: 10, title: "Don't Make Me Think", author: "Steve Krug", genre: "design", year: 2014 },
  { id: 11, title: "Fullstack React", author: "Anthony Accomazzo", genre: "web", year: 2017 },
  { id: 12, title: "Clean Architecture", author: "Robert Martin", genre: "backend", year: 2017 },
];
