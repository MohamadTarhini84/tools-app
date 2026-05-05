import { type RouteOptions } from 'fastify'
import { type IUserService } from '../../../core/services/user.svc.js'
import { userRoutes } from './user.routes.js'
import { itemRoutes } from './item.routes.js'
import { imageRoutes } from './image.routes.js'
import { pdfRoutes } from './pdf.routes.js'
import { devtoolsRoutes } from './devtools.routes.js'

export default (
  userService: IUserService
): RouteOptions[] => ([
  ...userRoutes(userService),
  ...itemRoutes(),
  ...imageRoutes(),
  ...pdfRoutes(),
  ...devtoolsRoutes()
])
