import { ActionReducer, INIT, UPDATE } from '@ngrx/store';
import * as FavoritesActions from './favorites/favorites.actions';

export function localStorageMetaReducer(reducer: ActionReducer<any>): ActionReducer<any> {
  return (state, action) => {
    if ([INIT.toString(), UPDATE.toString()].includes(action.type)) {
      const stored = localStorage.getItem('favorites');
      if (stored) {
        const favorites = JSON.parse(stored);
        return reducer(state, FavoritesActions.loadFavorites({ favorites }));
      }
    }

    const nextState = reducer(state, action);

    if (nextState?.favorites) {
      localStorage.setItem('favorites', JSON.stringify(nextState.favorites));
    }

    return nextState;
  };
}
