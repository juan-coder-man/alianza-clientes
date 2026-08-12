import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ClientsComponent } from './components/clients/clients.component';
import { ClientLookHistoryComponent } from './components/client-look-history/client-look-history.component';
import { EmergencyPinConfigurationComponent } from './components/emergency-pin-configuration/emergency-pin-configuration.component';
import { EmergencyPinHistoryComponent } from './components/emergency-pin-history/emergency-pin-history.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ModalClientComponent } from './components/modal-client/modal-client.component';

@NgModule({
  declarations: [
    AppComponent,
    ClientsComponent,
    ClientLookHistoryComponent,
    EmergencyPinConfigurationComponent,
    EmergencyPinHistoryComponent,
    SidebarComponent,
    ModalClientComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    NgbModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
