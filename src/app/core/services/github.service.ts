import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Repo } from '../models/repository.model';

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private api = 'https://api.github.com';

  constructor(private http: HttpClient) {}

  searchRepos(q: string, page = 1, per_page = 10): Observable<{ items: Repo[]; total_count: number }> {
    const params = new HttpParams()
      .set('q', q)
      .set('page', `${page}`)
      .set('per_page', `${per_page}`);

    const headers = new HttpHeaders({ Accept: 'application/vnd.github.v3+json' });

    return this.http.get<{ items: Repo[]; total_count: number }>(
      `${this.api}/search/repositories`,
      { params, headers }
    );
  }
  getRepoReadme(owner: string, repo: string) {
  return this.http.get<any>(
    `${this.api}/repos/${owner}/${repo}/readme`,
    { headers: new HttpHeaders({ Accept: 'application/vnd.github.v3+json' }) }
  );
}
getRepo(owner: string, repo: string) {
  return this.http.get<any>(`${this.api}/repos/${owner}/${repo}`);
}
getContributors(owner: string, repo: string) {
  return this.http.get<any[]>(`${this.api}/repos/${owner}/${repo}/contributors`, {
    headers: new HttpHeaders({ Accept: 'application/vnd.github.v3+json' })
  });
}

getIssues(owner: string, repo: string) {
  return this.http.get<any[]>(`${this.api}/repos/${owner}/${repo}/issues`, {
    headers: new HttpHeaders({ Accept: 'application/vnd.github.v3+json' })
  });
}

}
