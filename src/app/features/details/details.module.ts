import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DetailsRoutingModule } from './details-routing.module';
import { DetailsComponent } from './pages/details/details.component';
import { MarkdownModule } from 'ngx-markdown';


@NgModule({
  declarations: [
    DetailsComponent
  ],
  imports: [
    CommonModule,
    DetailsRoutingModule,
      MarkdownModule.forChild() 
  ]
})
export class DetailsModule { }
