import { Project, UserProject } from '@prisma/client'
import { NewProjectType, UpdateProjectType } from '@/types/project.type'
import { ProjectRoleType, ProjectRoleValue, ProjectStatusType } from '@/constants'
import prisma from '@/database'

export class ProjectService {

  // tạo mới project
  async createProject(payload: NewProjectType): Promise<Project> {
    const { ownerId, ...rest } = payload
    return prisma.project.create({
      data: {
        ...rest,
        userProjects: {
          create: {
            userId: ownerId,
            role: ProjectRoleValue.OWNER
          }
        }
      },
      include: {
        userProjects: {
          include: {
            user: {
              select: { id: true, email: true, name: true, image: true }
            }
          }
        }
      }
    })
  }

  // get project bằng id (bao gồm tasks, user tham gia)
  async getProjectById(id: number): Promise<Project | null> {
    return prisma.project.findUnique({
      where: { id },
      include: {
        tasks: true,
        userProjects: {
          include: {
            user: {
              select: { id: true, email: true, name: true, image: true }
            }
          }
        }
      }
    })
  }

  // lấy danh sách project của user theo userId (bao gồm user tham gia)
  async getProjectsForUser(userId: number): Promise<Project[]> {
    return prisma.project.findMany({
      where: {
        userProjects: {
          some: {
            userId
          }
        }
      },
      include: {
        userProjects: {
          include: { user: { select: { id: true, name: true, email: true } } }
        }
      },
      orderBy: { updatedAt: 'desc' }
    })
  }

  // cập nhật project
  async updateProject(id: number, data: UpdateProjectType): Promise<Project> {
    return prisma.project.update({
      where: { id },
      data
    })
  }

  // cập nhật trạng thái của project
  async changeProjectStatus(id: number, status: ProjectStatusType): Promise<Project> {
    return prisma.project.update({
      where: { id },
      data: { status }
    })
  }

  // cập nhật vai trò của thành viên trong project
  async updateMemberRole(projectId: number, userId: number, role: ProjectRoleType): Promise<UserProject | null> {
    const member = await prisma.userProject.findFirst({ where: { projectId, userId } })
    if (!member) return null
    return prisma.userProject.update({
      where: { id: member.id },
      data: { role }
    })
  }

  // xóa project
  async deleteProject(id: number): Promise<Project> {
    return prisma.project.delete({ where: { id } })
  }

  // thêm thành viên vào project bởi email (nếu user đã là thành viên trả null, không thì tạo mới userProject)
  async addMember(projectId: number, email: string, role: ProjectRoleType = ProjectRoleValue.MEMBER): Promise<UserProject | null> {
    const user = await prisma.user.findUnique({
      where: { email }
    })
    if(!user) return null

    const exists = await prisma.userProject.findFirst({
      where: { projectId, userId: user.id }
    })
    if (exists) return null
    return prisma.userProject.create({
      data: { projectId, userId: user.id, role }
    })
  }

  // loại bỏ thành viên khỏi project
  async removeMember(projectId: number, userId: number): Promise<{ count: number }> {
    return prisma.userProject.deleteMany({
      where: { projectId, userId }
    })
  }

  // kiểm tra xem user có phải là owner của project không
  async isUserProjectOwner(projectId: number, userId: number): Promise<boolean> {
    const up = await prisma.userProject.findFirst({
      where: { projectId, userId, role: 'OWNER' }
    })
    return !!up
  }

  // kiểm tra xem user có phải là thành viên của project không
  async isUserInProject(projectId: number, userId: number): Promise<boolean> {
    const up = await prisma.userProject.findFirst({
      where: { projectId, userId }
    })
    return !!up
  }
}
