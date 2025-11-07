import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoInput } from "./todo-input/todo-input";
import { TodoList } from "./todo-list/todo-list";
import { Todo } from './model/todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoInput, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private nextId = 1;
  //step 1 : Create signal and intitialize with []
  todos = signal<Todo[]>([]);

 
  onAddTodo(title: string) {
    const newTodo: Todo = { id: this.nextId++, title, done: false };
    //Use this.todos.update() method to update the array inside the signal
    this.todos.update(list=>[...list,newTodo])
    console.log(this.todos());
  }
 
  onRemove(id: number) {
    this.todos.update(list => list.filter(todo=>todo.id!=id));
  }
 
  onToggle(id: number) {
   this.todos.update(list=>
      list.map(t=>(t.id==id? {...t,done:!t.done}:t))
   )
  }
 
}