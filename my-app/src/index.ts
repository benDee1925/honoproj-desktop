import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import postRoutes from './routes/post.routes'

const app = new Hono()

app.route('/', postRoutes)


app.get('/', (c) => {
  return c.text('Server is running!')
})


serve({
  fetch: app.fetch,
  port: 3000,
})