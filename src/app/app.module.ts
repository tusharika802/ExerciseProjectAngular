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
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
