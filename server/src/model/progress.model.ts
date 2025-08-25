// import { Context } from 'hono'
// import { getPrismaClient } from '../utils/prisma'
// import { ProgressStatus } from '@prisma/client'

// export class ProgressModel {
//   static async updateProgress(
//     userId: string, 
//     levelId: string, 
//     score: number, 
//     testType = 'level',
//     c : Context
//   ) {
//     const prisma = getPrismaClient(c.env.DATABASE_URL)
//     const progress = await prisma.studentProgress.findUnique({
//       where: { userId_levelId: { userId, levelId } }
//     })

//     if (!progress) {
//       throw new Error('Progress not found')
//     }

//     let newStatus: ProgressStatus = progress.status
//     let shouldPromote = false
//     let needsPractice = false
//     let shouldDemote = false

//     // Determine next action based on score
//     if (score >= 80) {
//       newStatus = ProgressStatus.COMPLETED
//       shouldPromote = true
//     } else if (score >= 35 && score < 80) {
//       newStatus = ProgressStatus.NEED_PRACTICE
//       needsPractice = true
//     } else {
//       newStatus = ProgressStatus.DEMOTED
//       shouldDemote = true
//     }

//     // Update progress
//     const updatedProgress = await prisma.studentProgress.update({
//       where: { userId_levelId: { userId, levelId } },
//       data: {
//         status: newStatus,
//         currentAttempt: { increment: 1 },
//         lastAttemptAt: new Date(),
//         bestScore: score > (progress.bestScore || 0) ? score : progress.bestScore,
//         completedAt: newStatus === ProgressStatus.COMPLETED ? new Date() : progress.completedAt
//       }
//     })

//     return {
//       status: newStatus,
//       shouldPromote,
//       needsPractice,
//       shouldDemote,
//       score,
//       attempt: updatedProgress.currentAttempt
//     }
//   }

//   static async promoteToNextLevel(userId: string, currentLevelId: string) {
//     const currentLevel = await prisma.level.findUnique({
//       where: { id: currentLevelId },
//       include: {
//         topic: {
//           include: {
//             levels: { orderBy: { order: 'asc' } }
//           }
//         }
//       }
//     })

//     if (!currentLevel) return null

//     const levels = currentLevel.topic.levels
//     const currentIndex = levels.findIndex(l => l.id === currentLevelId)
    
//     if (currentIndex < levels.length - 1) {
//       const nextLevel = levels[currentIndex + 1]
      
//       await prisma.studentProgress.upsert({
//         where: { userId_levelId: { userId, levelId: nextLevel.id } },
//         update: { status: ProgressStatus.NOT_STARTED },
//         create: {
//           userId,
//           levelId: nextLevel.id,
//           status: ProgressStatus.NOT_STARTED
//         }
//       })

//       return nextLevel
//     }

//     return null
//   }

//   static async demoteToPreviousLevel(userId: string, currentLevelId: string) {
//     const currentLevel = await prisma.level.findUnique({
//       where: { id: currentLevelId },
//       include: {
//         topic: {
//           include: {
//             levels: { orderBy: { order: 'asc' } }
//           }
//         }
//       }
//     })

//     if (!currentLevel) return null

//     const levels = currentLevel.topic.levels
//     const currentIndex = levels.findIndex(l => l.id === currentLevelId)
    
//     if (currentIndex > 0) {
//       const previousLevel = levels[currentIndex - 1]
      
//       await prisma.studentProgress.update({
//         where: { userId_levelId: { userId, levelId: previousLevel.id } },
//         data: {
//           status: ProgressStatus.NEED_PRACTICE,
//           lastAttemptAt: new Date()
//         }
//       })

//       return previousLevel
//     }

//     return null
//   }

//   static async getUserProgress(userId: string, levelId?: string, topicId?: string) {
//     let filter: any = { userId }
//     if (levelId) filter.levelId = levelId

//     let progressData = await prisma.studentProgress.findMany({
//       where: filter,
//       include: {
//         level: {
//           include: {
//             topic: {
//               include: {
//                 subject: true
//               }
//             },
//             resources: true
//           }
//         }
//       }
//     })

//     // Filter by topic if specified
//     if (topicId) {
//       progressData = progressData.filter(p => 
//         p.level.topic.id === topicId
//       )
//     }

//     return progressData
//   }
// }