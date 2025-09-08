import { Injectable } from '@angular/core';

export interface Ticket {
  id: number;
  title: string;
  description: string;
  assignee: string;
  status: string;
}
