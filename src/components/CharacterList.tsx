import { Link } from 'react-router';
import type { Character } from '../types/character';

interface CharacterListProps {
  characters: Character[];
  searchParamsString: string;
}

export function CharacterList({ characters, searchParamsString }: CharacterListProps) {
  if (characters.length === 0) {
    return <p>No characters found.</p>;
  }

  return (
    <ul>
      {characters.map((item) => (
        <li key={item.id}>
          <Link to={`/characters/${item.id}?${searchParamsString}`}>
            <img src={item.image} alt={item.name} width={50} height={50} />
            <span>{item.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
