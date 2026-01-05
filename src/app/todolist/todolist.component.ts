import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.css']
})
export class TodolistComponent implements OnInit {

  constructor() { }
  todoText: string = '';
  todos: {title: string, done: boolean}[] = [];

  addTodo(title: string){
    this.todos.push({title: title, done: false})
  }

  deleteTodo(todo: {title: string, done: boolean}){
    this.todos = this.todos.filter(t => t !== todo)
  }

  ngOnInit(): void {
  }

}
