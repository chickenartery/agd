export interface ProjectItem {
  id: number;
  label: string;
  value: number;
  selected: boolean;
}

export interface Project {
  id: number;
  name: string;
  items: ProjectItem[];
}
