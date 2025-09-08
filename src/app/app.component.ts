import { Component } from '@angular/core';
import { KanbanBoardComponent } from './kanban-board/kanban-board';

@Component({
    selector: 'app-root',
    imports: [KanbanBoardComponent],
    template: `<app-kanban-board></app-kanban-board>`
})
export class AppComponent { }
