import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TicketService } from '../ticket.service';
import { Ticket } from '../ticket';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { KanbanDialogComponent } from '../kanban-dialog/kanban-dialog.component';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule, DragDropModule, MatDialogModule, MatFormFieldModule, MatInputModule],
  templateUrl: './kanban-board.html',
  styleUrls: ['./kanban-board.scss'],
  providers: [TicketService]
})
export class KanbanBoardComponent {
  statuses = ['To Do', 'In Progress', 'In Review', 'Done'];
  ticketsByStatus: { [key: string]: Ticket[] } = {};
  connectedDropLists: string[] = this.statuses.map(s => s + '-list');

  constructor(private ticketService: TicketService, private dialog: MatDialog, private cdr: ChangeDetectorRef) {
    this.refreshTickets();
  }

  refreshTickets() {
    this.ticketsByStatus = {};
    for (const status of this.statuses) {
      this.ticketsByStatus[status] = this.ticketService.getTickets().filter((t: Ticket) => t.status === status);
    }
  }

  drop(event: CdkDragDrop<Ticket[]>, status: string) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const ticket = event.previousContainer.data[event.previousIndex];
      ticket.status = status;
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      this.ticketService.updateTicket(ticket);
    }
    this.refreshTickets();
  }

  addTicket(status: string) {
    const dialogRef = this.dialog.open(KanbanDialogComponent, {
      data: { mode: 'add', status }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.ticketService.addTicket({
          id: Date.now(),
          title: result.title,
          description: result.description,
          assignee: result.assignee,
          status
        });
        this.refreshTickets();
        this.cdr.detectChanges();
      }
    });
  }

  editTicket(ticket: Ticket) {
    const dialogRef = this.dialog.open(KanbanDialogComponent, {
      data: { mode: 'edit', ticket: { ...ticket } }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        ticket.title = result.title;
        ticket.description = result.description;
        ticket.assignee = result.assignee;
        this.ticketService.updateTicket(ticket);
        this.refreshTickets();
        this.cdr.detectChanges();
      }
    });
  }

  deleteTicket(ticket: Ticket) {
    if (confirm('Delete this ticket?')) {
      this.ticketService.deleteTicket(ticket.id);
      this.refreshTickets();
    }
  }
}
