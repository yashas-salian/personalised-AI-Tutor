import { Hono } from "hono"
import { getTopicController } from "../controller/gettopics.controller"
import { getSubTopicController } from "../controller/getsubtopics.controller"
export const subtopicRouter = new Hono()

subtopicRouter.post('/get-subtopic', getSubTopicController.getsubTopic)
