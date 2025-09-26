export type NewProjectType = {
  name: string
  description: string
  type?: string
  colorCode?: string
  image?: string
  start: Date  
  end: Date 
  ownerId: number
}

export type UpdateProjectType = Partial<Omit<NewProjectType, 'ownerId'>>