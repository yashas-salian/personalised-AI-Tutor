import { Hono } from "hono"
import { getTopicController } from "../controller/gettopics.controller"
export const topicRouter = new Hono()

topicRouter.get('/get-topic', getTopicController.getTopic)
