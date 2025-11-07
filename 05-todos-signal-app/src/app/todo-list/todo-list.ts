import { Component, input, output } from '@angular/core';
import { Todo } from '../model/todo.model';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'app-todo-list',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoList {
  todos = input.required<Todo[]>();
  remove = output<number>();
  toggle = output<number>();
}