export interface Task {
    id: string;
    title: string;
    description: string;
    priority: "Low" | "Medium" | "High";
    status: "Pending" | "Progress" | "Completed";
    dueDate: string;
    creationDate: string;
}

export type actions =
    | { type: 'addTask'; payload: Task }
    | { type: 'onEdit'; payload: Task }
    | { type: 'onDelete'; payload: string }
    | { type: 'onToggleStatus'; payload: string }
    | { type: 'setTasks'; payload: Task[] };

const dataBase = import.meta.env.VITE_API_URL

export async function fetchTasks(): Promise<Task[]>{
    const responce = await fetch(dataBase, {method: 'GET'});
    if (!responce.ok) { 
        throw new Error('Failed to fetch tasks');
    }

    return responce.json();
}

export async function addTask(task: Task): Promise<Task> {
  const response = await fetch(dataBase, {
    method: 'POST',
    body: JSON.stringify(task),
  });
  if (!response.ok) throw new Error('Failed to add task');
  return response.json();
}

export async function updateTask(id: string, task: Task): Promise<Task> {
  const response = await fetch(`${dataBase}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(task),
  });
  if (!response.ok) throw new Error('Failed to update task');
  return response.json();
}

export async function deleteTask(id: string): Promise<void> {
  const response = await fetch(`${dataBase}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete task');
}