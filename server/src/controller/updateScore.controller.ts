import { Context } from "hono";
import { getPrismaClient } from "../utils/prisma";

export class SubtopicController {
  // Update score of a subtopic
  static async updateScore(c: Context) {
    try {
      console.log("hiiiiiiiiiiiiiiiiiiiiiiiii 0")

      const { subtopic, score } = await c.req.json();
      console.log("hiiiiiiiiiiiiiiiiiiiiiiiii 1")
      if (!subtopic || score === undefined) {
        return c.json({ success: false, message: "subTopicId and score are required" }, 400);
      }
      console.log("hiiiiiiiiiiiiiiiiiiiiiiiii 2")

      const prisma  = getPrismaClient("prisma://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza19Qbkp0RmpnbFZlLWVoc3h5WjlFd1kiLCJhcGlfa2V5IjoiMDFLM0VKRFRKWFZHUFhOQUNZSDlZUzJaWEIiLCJ0ZW5hbnRfaWQiOiI2ODI1MzU5ODc5ODcyZGJhZTZhNzBiMDY1Y2I5MWMwMjEwYjUzOWM2NmViMjZkNTgyMmFjYmFjZTM1ZjRmNWI4IiwiaW50ZXJuYWxfc2VjcmV0IjoiMjY0YjBiMTItMzJhZi00MTU0LThhMTMtOWM1N2JhN2UyNGZmIn0.KZBV2WZrk4DcGgTzSbNYg2Ae9pnpyCYWXNcRPvM_GRs")
      // Update the score in DB
      console.log("hiiiiiiiiiiiiiiiiiiiiiiiii")
      console.log("subtopic",subtopic)
      const updatedSubTopic = await prisma.subTopic.update({
        where: { Name: subtopic },
        data: { score: score }
      });


      return c.json({
        success: true,
        data: updatedSubTopic,
      });
    } catch (err) {
    //   console.error("Update score error:", err);
      return c.json({ success: false, message: "Internal server error" }, 500);
    }
  }
}
