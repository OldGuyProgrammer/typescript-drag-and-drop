//
// TypeScript Programs
//
// Jim Olivi 2025

import { Project, ProjectStatus } from "../models/project";

//
// Project State Management

type Listener<T> = (items: T[]) => void;

class State<T> {
  // protected -> can't be accessed other than in inherited classes
  protected listeners: Listener<T>[] = [];

  public addListener(listenersFn: Listener<T>) {
    this.listeners.push(listenersFn);
  }
}

//
// Note how this is implemented. It will create only one state object or singleton.
export class ProjectState extends State<Project> {
  private projects: Project[] = [];
  private static instance: ProjectState;

  private constructor() {
    super();
  }

  static getInstance() {
    if (this.instance) {
      return this.instance;
    }
    this.instance = new ProjectState();
    return this.instance;
  }

  public addProject(title: string, description: string, numOfPeople: number) {
    const newProject = new Project(
      Math.random().toString(),
      title,
      description,
      numOfPeople,
      ProjectStatus.Active
    );
    this.projects.push(newProject);
    this.updateListeners();
  }

  public moveProject(projectId: string, newStatus: ProjectStatus) {
    const project = this.projects.find((prj) => prj.id === projectId);
    if (project && project.status !== newStatus) {
      project.status = newStatus;
      this.updateListeners();
    }
  }
  private updateListeners() {
    for (const listenerFn of this.listeners) {
      listenerFn(this.projects.slice());
    }
  }
}

export const projectState = ProjectState.getInstance();
