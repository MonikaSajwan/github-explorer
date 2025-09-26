import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  name: string = 'John Doe';
  email: string = 'john.doe@example.com';
  theme: string = 'light';
}
