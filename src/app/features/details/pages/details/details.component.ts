import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GithubService } from '../../../../core/services/github.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent implements OnInit {
  owner = '';
  repoName = '';
  readme = '';
  contributors: any[] = [];
  issues: any[] = [];

  constructor(private route: ActivatedRoute, private github: GithubService) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.owner = params.get('owner')!;
      this.repoName = params.get('repo')!;

      // README
      this.github.getRepoReadme(this.owner, this.repoName).subscribe((res: any) => {
        if (typeof res === 'string') {
          this.readme = res;
        } else if (res.content && res.encoding === 'base64') {
          this.readme = atob(res.content);
        }
      });

      // Contributors
      this.github.getContributors(this.owner, this.repoName).subscribe(data => {
        this.contributors = data.slice(0, 5); // top 5
      });

      // Issues
      this.github.getIssues(this.owner, this.repoName).subscribe(data => {
        this.issues = data.slice(0, 5); // latest 5
      });
    });
  }
}
