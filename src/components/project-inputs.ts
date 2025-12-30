//
// TypeScript Programs
//
// Jim Olivi 2025

import { Component } from "./base-components";
import { Validatable, validate } from "../utils/validation";
import { autobind } from "../decorators/autobind";
import { projectState } from "../state/project-state";

//
// Project Input Class
export class ProjectInput extends Component<HTMLDivElement, HTMLFormElement> {
  titleInputElementField: HTMLInputElement;
  descriptionInputElementField: HTMLInputElement;
  peopleInputElementField: HTMLInputElement;

  constructor() {
    super("project-input", "app", true, "user-input");
    this.titleInputElementField = <HTMLInputElement>(
      this.element.querySelector("#title")
    );
    this.descriptionInputElementField = <HTMLInputElement>(
      this.element.querySelector("#description")
    );
    this.peopleInputElementField = <HTMLInputElement>(
      this.element.querySelector("#people")
    );
    this.configure();
  }

  public configure() {
    this.element.addEventListener("submit", this.submitHandler);
  }

  renderContent() {}

  // Set return types to string, string, number
  private gatherUserInput(): [string, string, number] | void {
    const enteredTitle = this.titleInputElementField.value;
    const enteredDescription = this.descriptionInputElementField.value;
    const enteredPeople = this.peopleInputElementField.value;

    const titleValidatable: Validatable = {
      value: enteredTitle,
      required: true,
    };
    const descriptionValidatable: Validatable = {
      value: enteredDescription,
      required: true,
      minLength: 5,
    };
    const peopleValidatable: Validatable = {
      value: +enteredPeople,
      required: true,
      min: 1,
      max: 5,
    };

    if (
      !validate(titleValidatable) ||
      !validate(descriptionValidatable) ||
      !validate(peopleValidatable)
    ) {
      alert("Invalid input, please try again");
      return;
    } else {
      //                                        the + sign casts the variable to a number
      return [enteredTitle, enteredDescription, +enteredPeople];
    }
  }

  private clearInput() {
    this.titleInputElementField.value = "";
    this.peopleInputElementField.value = "";
    this.descriptionInputElementField.value = "";
  }

  @autobind
  private submitHandler(event: Event) {
    event.preventDefault();

    const userInput = this.gatherUserInput();
    if (Array.isArray(userInput)) {
      const [title, desc, people] = userInput;
      projectState.addProject(title, desc, people);
      this.clearInput();
    }
  }
}
