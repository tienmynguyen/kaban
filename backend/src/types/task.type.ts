export type NewTaskType = {
  name: string
  description: string
  start: Date
  end: Date
  projectId: number
}

export type UpdateTaskType = Partial<NewTaskType>
