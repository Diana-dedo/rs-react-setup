import { useCallback } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { fetchCharacterById } from '../api/rickAndMortyApi';
import { useAsyncFetch } from '../hooks/useAsyncFetch';

export function CharacterDetails() {
  const { characterId = '' } = useParams();
  const [searchParams] = useSearchParams();

  const fetcher = useCallback(
    (signal: AbortSignal) => fetchCharacterById(characterId, signal),
    [characterId],
  );

  const { data: character, error, isLoading } = useAsyncFetch(characterId, fetcher);
  const closeUrl = `/characters?${searchParams.toString()}`;

  if (isLoading)
    return (
      <aside>
        <p>Loading details...</p>
      </aside>
    );
  if (error)
    return (
      <aside>
        <p>{error}</p>
        <Link to={closeUrl}>Close</Link>
      </aside>
    );
  if (!character) return null;

  return (
    <aside>
      <Link to={closeUrl}>Close</Link>
      <h2>{character.name}</h2>
      <img src={character.image} alt={character.name} />
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Origin: {character.origin.name}</p>
      <p>Location: {character.location.name}</p>
    </aside>
  );
}
