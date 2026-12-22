export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  origin: { name: string };
  location: { name: string };
}
export interface ApiInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}
export interface CharactersResponse {
  info: ApiInfo;
  results: Character[];
}
