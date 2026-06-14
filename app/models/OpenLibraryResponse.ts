import { OpenLibraryBook } from "./OpenLibraryBook";

export interface OpenLibraryResponse {
  docs: OpenLibraryBook[];
  numFound: number;
}
