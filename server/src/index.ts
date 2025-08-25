import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { testRouter } from './router/test.router'
import { userRouter } from './router/user.router'
import { topicRouter } from './router/gettopics.router'
import { subtopicRouter } from './router/getsubtopic.route'
import { updateScoreRouter } from './router/updatescore.route'


const app = new Hono()
app.use(cors())

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route('/' , testRouter)
app.route('/' , userRouter)
app.route('/' , topicRouter)
app.route('/' , subtopicRouter)
app.route('/' , updateScoreRouter)

export default app
