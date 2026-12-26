import { Component } from '@angular/core';
import { FpButton, FpGlassPane } from '@faepoint/fp-uilib';

@Component({
  selector: 'app-contact',
  imports: [FpGlassPane, FpButton],
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  sendEmail() {
    window.location.href = 'mailto:business@faepoint.com';
  }
}
