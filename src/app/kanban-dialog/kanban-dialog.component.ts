import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-kanban-dialog',
  templateUrl: './kanban-dialog.component.html',
  styleUrls: ['./kanban-dialog.component.scss'],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, FormsModule],
})
export class KanbanDialogComponent {
  form = {
    title: '',
    description: '',
    assignee: ''
  };

  constructor(
    public dialogRef: MatDialogRef<KanbanDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data.ticket) {
      this.form = { ...data.ticket };
    }
  }

  onSave() {
    this.dialogRef.close(this.form);
  }

  onCancel() {
    this.dialogRef.close();
  }
}
