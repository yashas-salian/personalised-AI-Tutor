import { Hono } from "hono"
import { testController } from "../controller/test.controller"
export const testRouter = new Hono()

testRouter.get('/initial-test', testController.initialTest)
testRouter.get('/test', testController.Test)
testRouter.get('/get-yt-links',testController.getYtLinks)
testRouter.put('/update-score',testController.updateScore)
testRouter.get('/get-score',testController.getScore)