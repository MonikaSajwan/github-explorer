import { RepoFilterPipe } from './repo-filter.pipe';
import { Repo } from '../../core/models/repository.model';

describe('RepoFilterPipe', () => {
  let pipe: RepoFilterPipe;
  let mockRepos: Repo[];

  beforeEach(() => {
    pipe = new RepoFilterPipe();
    mockRepos = [
      {
        id: 1,
        name: 'repo1',
        full_name: 'user/repo1',
        description: 'Test repo 1',
        stargazers_count: 1500,
        forks_count: 10,
        owner: { login: 'user', avatar_url: 'avatar1.jpg' },
        language: 'JavaScript'
      },
      {
        id: 2,
        name: 'repo2',
        full_name: 'user/repo2',
        description: 'Test repo 2',
        stargazers_count: 500,
        forks_count: 5,
        owner: { login: 'user', avatar_url: 'avatar2.jpg' },
        language: 'TypeScript'
      },
      {
        id: 3,
        name: 'repo3',
        full_name: 'user/repo3',
        description: 'Test repo 3',
        stargazers_count: 15000,
        forks_count: 100,
        owner: { login: 'user', avatar_url: 'avatar3.jpg' },
        language: 'Python'
      }
    ];
  });

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return all repos when no filters applied', () => {
    const result = pipe.transform(mockRepos);
    expect(result).toEqual(mockRepos);
  });

  it('should filter by language', () => {
    const result = pipe.transform(mockRepos, 'JavaScript');
    expect(result.length).toBe(1);
    expect(result[0].language).toBe('JavaScript');
  });

  it('should filter by stars >1000', () => {
    const result = pipe.transform(mockRepos, '', '>1000');
    expect(result.length).toBe(2);
    expect(result.every(repo => repo.stargazers_count > 1000)).toBeTruthy();
  });

  it('should filter by stars >10000', () => {
    const result = pipe.transform(mockRepos, '', '>10000');
    expect(result.length).toBe(1);
    expect(result[0].stargazers_count).toBe(15000);
  });

  it('should combine language and stars filters', () => {
    const result = pipe.transform(mockRepos, 'JavaScript', '>1000');
    expect(result.length).toBe(1);
    expect(result[0].language).toBe('JavaScript');
    expect(result[0].stargazers_count).toBe(1500);
  });

  it('should return empty array when no repos match filters', () => {
    const result = pipe.transform(mockRepos, 'Go', '>50000');
    expect(result.length).toBe(0);
  });

  it('should handle null/undefined repos', () => {
    expect(pipe.transform(null as any)).toEqual([]);
    expect(pipe.transform(undefined as any)).toEqual([]);
  });
});
