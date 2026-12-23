import { type ChangeEvent, useCallback, useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { fetchCharacters } from '../api/rickAndMortyApi';
import { CharacterList } from '../components/CharacterList';
import { Pagination } from '../components/Pagination';
import { useAsyncFetch } from '../hooks/useAsyncFetch';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const search = searchParams.get('search') ?? '';

  useEffect(() => {
    if (!searchParams.get('page')) {
      setSearchParams({ page: '1', ...(search ? { search } : {}) }, { replace: true });
    }
  }, [searchParams, setSearchParams, search]);

  const fetcher = useCallback(
    (signal: AbortSignal) => fetchCharacters(page, search, signal),
    [page, search],
  );
  const { data, error, isLoading } = useAsyncFetch(`${page}:${search}`, fetcher);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchParams({ page: '1', ...(value ? { search: value } : {}) });
  };

  const changePage = (nextPage: number) => {
    setSearchParams({ page: String(nextPage), ...(search ? { search } : {}) });
  };

  return (
    <div>
      <input
        type="search"
        placeholder="Search characters..."
        value={search}
        onChange={handleSearch}
      />
      {isLoading && <p>Loading characters...</p>}
      {error && <p>{error}</p>}
      {!isLoading && !error && data && (
        <>
          <CharacterList characters={data.results} searchParamsString={searchParams.toString()} />
          <Pagination page={page} totalPages={data.info.pages} onPageChange={changePage} />
        </>
      )}
      <Outlet />
    </div>
  );
}
