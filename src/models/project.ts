//
// TypeScript Program
//
// Jim Olivi 2025

//
// Project Type

export enum ProjectStatus {
  Active,
  Finished,
}
export class Project {
  constructor(
    public id: string,
    public title: string,
    public description: string,
    public people: number, // Number of people
    public status: ProjectStatus
  ) {}
}
