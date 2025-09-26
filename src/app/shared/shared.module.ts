import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RepoCardComponent } from './components/repo-card/repo-card.component';
import { RouterModule } from '@angular/router';
import { BookmarkFilterPipe } from './pipes/bookmarks-filter.pipe';
import { RepoFilterPipe } from './pipes/repo-filter.pipe';



@NgModule({
  declarations: [
    RepoCardComponent,
    BookmarkFilterPipe,
    RepoFilterPipe
  ],
  imports: [
    CommonModule,
    RouterModule 
  ],
    exports: [
    RepoCardComponent,
    BookmarkFilterPipe,
    RepoFilterPipe
  ]
})
export class SharedModule { }
