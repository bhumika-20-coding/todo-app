import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {

  title: string = '';
  description: string = '';

  todos: any[] = [];
  username: string | null = '';

  editingIndex: number = -1;

  ngOnInit() {
    this.username = localStorage.getItem('user');

    if (this.username) {
      const savedTodos = localStorage.getItem(`todos_${this.username}`);

      if (savedTodos) {
        this.todos = JSON.parse(savedTodos);
      }
    }
  }

  saveTodos() {
    if (this.username) {
      localStorage.setItem(
        `todos_${this.username}`,
        JSON.stringify(this.todos)
      );
    }
  }

  addTodo() {
    if (!this.title || !this.description) return;

    this.todos.push({
      title: this.title,
      description: this.description,
      completed: false,
    });

    this.title = '';
    this.description = '';

    this.saveTodos();
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
    this.saveTodos();
  }

  toggleComplete(index: number) {
    this.todos[index].completed = !this.todos[index].completed;
    this.saveTodos();
  }

  editTodo(index: number) {
    this.editingIndex = index;

    this.title = this.todos[index].title;
    this.description = this.todos[index].description;
  }

  updateTodo() {
    if (this.editingIndex === -1) return;

    this.todos[this.editingIndex].title = this.title;
    this.todos[this.editingIndex].description = this.description;

    this.editingIndex = -1;
    this.title = '';
    this.description = '';

    this.saveTodos();
  }
}