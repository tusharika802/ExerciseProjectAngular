import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DxButtonModule, DxDataGridModule, DxDrawerModule, DxDropDownBoxModule, DxListModule, DxSelectBoxModule, DxTagBoxModule, DxToolbarModule } from 'devextreme-angular';
import { RouterModule } from '@angular/router';
import { ExercisetypeComponent } from './exercisetype/exercisetype.component';
import { ExercisedisplayComponent } from './exercisedisplay/exercisedisplay.component';
import { HttpClientModule } from '@angular/common/http';
import dxSelectBox from 'devextreme/ui/select_box';
import { API_BASE_URL, ExerciseNameClient, ExerciseTypeClient } from './ApiBase';

@NgModule({
  declarations: [
    AppComponent,
    ExercisetypeComponent,
    ExercisedisplayComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    DxButtonModule,
    DxToolbarModule,
    DxListModule,
    DxDrawerModule,
    RouterModule,
    DxDataGridModule,
    DxSelectBoxModule,
    DxDropDownBoxModule,
    DxTagBoxModule,
    
    ],
providers: [
  ExerciseNameClient,
  ExerciseTypeClient, // ← Add this line
  {
    provide: API_BASE_URL,
    useValue: 'https://localhost:7010'
  }
],
  bootstrap: [AppComponent]
})
export class AppModule { }
