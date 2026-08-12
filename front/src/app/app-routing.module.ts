import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientLookHistoryComponent } from './components/client-look-history/client-look-history.component';
import { ClientsComponent } from './components/clients/clients.component';
import { EmergencyPinConfigurationComponent } from './components/emergency-pin-configuration/emergency-pin-configuration.component';
import { EmergencyPinHistoryComponent } from './components/emergency-pin-history/emergency-pin-history.component';

const routes: Routes = [
  { path: '', redirectTo: 'clients', pathMatch: 'full' },
  { path: 'clients', component: ClientsComponent },
  { path: 'client-look-history', component: ClientLookHistoryComponent },
  {
    path: 'emergency-pin-configuration',
    component: EmergencyPinConfigurationComponent,
  },
  { path: 'emergency-pin-history', component: EmergencyPinHistoryComponent },
  {
    path: '**',
    redirectTo: 'clients',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
