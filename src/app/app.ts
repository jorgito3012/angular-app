import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { runEffect } from '@angular/core/primitives/signals';
import { RouterOutlet } from '@angular/router';
import { ProductComponent } from "./products/components/product/product";

@Component({
  selector: 'app-root',
  imports: [CommonModule, ProductComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title: string = 'Hola angular';
  enabled: boolean = false;

  courses: string[] = ['Angula', 'React', 'Spring Boot']

  setEnabled(): void {
    this.enabled = this.enabled ? false : true
  }
}
