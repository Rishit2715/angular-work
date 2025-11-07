import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { TodoService } from '../../service/todo.service';

@Component({
  selector: 'app-todo-input',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './todo-input.html',
  styleUrl: './todo-input.css'
})
export class TodoInput {

  constructor(private todoService:TodoService){}

  title = '';

  onAdd(){
    const tempTitle = this.title.trim();
    if(!tempTitle) return;
    this.todoService.add(tempTitle);
    this.title = '';
  }
}