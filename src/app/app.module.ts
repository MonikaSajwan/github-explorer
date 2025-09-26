import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MetaReducer, StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { CoreModule } from './core/core.module';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MarkdownModule } from 'ngx-markdown';
import { favoritesReducer } from './store/favorites/favorites.reducer';
import { localStorageMetaReducer } from './store/local-storage.metareducer';
import { LayoutComponent } from './layout/layout.component';
export const metaReducers: MetaReducer[] = [localStorageMetaReducer];
@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    StoreModule.forRoot({}, {}),
    EffectsModule.forRoot([]),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() }),
    CoreModule,
    HttpClientModule  ,
    MarkdownModule.forRoot({ loader: HttpClient }), 
    StoreModule.forRoot({ favorites: favoritesReducer }, { metaReducers }),
    StoreDevtoolsModule.instrument({ maxAge: 25 }) 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
