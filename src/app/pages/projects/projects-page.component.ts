import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Project } from '../../models/project.model';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [RouterLink, NgFor, FormsModule],
  templateUrl: './projects-page.component.html',
  styleUrl: './projects-page.component.css'
})
export class ProjectsPageComponent {
  projects: Project[] = [
    {
      id: 1,
      name: 'Проект Alpha',
      items: [
        { id: 1, label: 'Аналитика', value: 15, selected: false },
        { id: 2, label: 'Дизайн', value: 20, selected: false },
        { id: 3, label: 'Разработка', value: 30, selected: false }
      ]
    },
    {
      id: 2,
      name: 'Проект Beta',
      items: [
        { id: 1, label: 'Тестирование', value: 10, selected: false },
        { id: 2, label: 'Документация', value: 8, selected: false },
        { id: 3, label: 'Релиз', value: 12, selected: false }
      ]
    },
    {
      id: 3,
      name: 'Проект Gamma',
      items: [
        { id: 1, label: 'Исследование', value: 22, selected: false },
        { id: 2, label: 'Прототип', value: 16, selected: false },
        { id: 3, label: 'Поддержка', value: 9, selected: false }
      ]
    }
  ];

  selectedProject = this.projects[0];

  selectProject(project: Project): void {
    this.selectedProject = project;
  }

  get selectedItemsCount(): number {
    return this.selectedProject.items.filter((item) => item.selected).length;
  }

  get selectedItemsValueSum(): number {
    return this.selectedProject.items
      .filter((item) => item.selected)
      .reduce((sum, item) => sum + item.value, 0);
  }
}
