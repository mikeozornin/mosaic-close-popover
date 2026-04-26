import { Component } from '@angular/core';

interface DemoFormValue {
  name: string;
  comment: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  isPopoverOpen = false;

  formValue: DemoFormValue = {
    name: 'Alice',
    comment: 'Draft comment'
  };

  draftValue: DemoFormValue = {
    name: '',
    comment: ''
  };

  lastSavedValue: DemoFormValue = {
    name: 'Alice',
    comment: 'Draft comment'
  };

  openPopover(): void {
    this.draftValue = { ...this.formValue };
    this.isPopoverOpen = true;
  }

  cancelEdit(): void {
    this.isPopoverOpen = false;
  }

  saveEdit(): void {
    this.formValue = { ...this.draftValue };
    this.lastSavedValue = { ...this.formValue };
    this.isPopoverOpen = false;
  }
}
