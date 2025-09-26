export interface Owner {
  login: string;
  avatar_url: string;
}

export interface Repo {
  id: number;
  name: string;
  full_name: string;
  description?: string;
  stargazers_count: number;
  forks_count: number;
  owner: Owner;
  language?: string; 
}

