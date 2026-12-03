import React from "react";
import { TaskForm } from "../components/TaskForm";
export function CreateNewTaskPage() {
  return (
    <>
      <h1 className="mb-5 text-3xl font-semibold tracking-tight text-slate-900">Create new task</h1>
      <TaskForm />
    </>
  );
}
