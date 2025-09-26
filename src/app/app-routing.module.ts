import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
    path: 'explore',
    loadChildren: () =>
      import('./features/explore/explore.module').then(m => m.ExploreModule),
  },
  {
    path: 'bookmarks',
    loadChildren: () =>
      import('./features/bookmarks/bookmarks.module').then(m => m.BookmarksModule),
  },
  {
    path: 'settings',
    loadChildren: () =>
      import('./features/settings/settings.module').then(m => m.SettingsModule),
  },
  {
    path: 'repo',
    loadChildren: () =>
      import('./features/details/details.module').then(m => m.DetailsModule),
  },
  { path: '', redirectTo: '/explore', pathMatch: 'full' },
  { path: '**', redirectTo: '/explore' } 
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
