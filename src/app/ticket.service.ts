import { Injectable } from '@angular/core';
import { Ticket } from './ticket';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private tickets: Ticket[] = [
    { id: 1, title: 'Sample Task', description: 'Demo task', assignee: 'User', status: 'To Do' }
  ];

  getTickets(): Ticket[] {
    return this.tickets;
  }

  addTicket(ticket: Ticket) {
    this.tickets.push(ticket);
  }

  updateTicket(ticket: Ticket) {
    const idx = this.tickets.findIndex((t: Ticket) => t.id === ticket.id);
    if (idx > -1) this.tickets[idx] = { ...ticket };
  }

  deleteTicket(id: number) {
    this.tickets = this.tickets.filter((t: Ticket) => t.id !== id);
  }
}
