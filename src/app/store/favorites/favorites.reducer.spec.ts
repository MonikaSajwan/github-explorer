import { favoritesReducer, initialState, FavoritesState } from './favorites.reducer';
import * as FavoritesActions from './favorites.actions';
import { Repo } from '../../core/models/repository.model';

describe('Favorites Reducer', () => {
  const mockRepo: Repo = {
  id: 1,
  name: 'test',
  full_name: 'test/repo',
  description: 'A test repo',
  stargazers_count: 42,
  forks_count: 10,   // 👈 added to satisfy Repo interface
  owner: {
    login: 'testuser',
    avatar_url: 'http://example.com/avatar.png'
  },
  language: 'TypeScript'
};


  it('should return the initial state by default', () => {
    const action = { type: 'Unknown' } as any;
    const state = favoritesReducer(undefined, action);
    expect(state).toBe(initialState);
  });

  it('should add a repo to favorites', () => {
    const action = FavoritesActions.addFavorite({ repo: mockRepo });
    const state = favoritesReducer(initialState, action);

    expect(state.ids).toContain(mockRepo.id);
    expect(state.entities[mockRepo.id]).toEqual(mockRepo);
  });

  it('should remove a repo from favorites', () => {
    const addedState: FavoritesState = favoritesReducer(initialState, FavoritesActions.addFavorite({ repo: mockRepo }));
    const removedState = favoritesReducer(addedState, FavoritesActions.removeFavorite({ id: mockRepo.id }));

    expect(removedState.ids).not.toContain(mockRepo.id);
    expect(removedState.entities[mockRepo.id]).toBeUndefined();
  });

  it('should load favorites from storage', () => {
    const storedState: FavoritesState = {
      ids: [mockRepo.id],
      entities: { [mockRepo.id]: mockRepo }
    };

    const action = FavoritesActions.loadFavorites({ favorites: storedState });
    const state = favoritesReducer(initialState, action);

    expect(state).toEqual(storedState);
  });
});
