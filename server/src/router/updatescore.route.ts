import { Hono } from "hono"
import { getTopicController } from "../controller/gettopics.controller"
import { SubtopicController } from "../controller/updateScore.controller"
export const updateScoreRouter = new Hono()

updateScoreRouter.put('/update-score', SubtopicController.updateScore)
