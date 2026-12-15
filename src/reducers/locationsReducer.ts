import type { SavedLocation } from '../types/weather';

export type LocationAction =
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; id: string }
  | { type: 'REFETCH_START'; id: string }
  | {
      type: 'REFETCH_SUCCESS';
      id: string;
      weather: { tempC: number; code: number; fetchedAt: number };
    }
  | { type: 'REFETCH_ERROR'; id: string; error: string };

export function locationsReducer(state: SavedLocation[], action: LocationAction): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION': {
      if (state.some((item) => item.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    }

    case 'REMOVE_LOCATION': {
      return state.filter((item) => item.id !== action.id);
    }

    case 'REFETCH_START': {
      return state.map((item) => {
        if (item.id === action.id) {
          return { ...item, status: 'loading', error: undefined };
        }
        return item;
      });
    }

    case 'REFETCH_SUCCESS': {
      return state.map((item) => {
        if (item.id === action.id) {
          return {
            ...item,
            status: 'success',
            weather: action.weather,
            error: undefined,
          };
        }
        return item;
      });
    }

    case 'REFETCH_ERROR': {
      return state.map((item) => {
        if (item.id === action.id) {
          return { ...item, status: 'error', error: action.error };
        }
        return item;
      });
    }

    default:
      return state;
  }
}
