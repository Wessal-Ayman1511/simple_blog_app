import { Router } from "express";
import * as blogServices from './blog.service.js'
const router = Router()

router.post('/', blogServices.addBlog)
router.delete('/soft/:id', blogServices.softDelete)
router.delete('/hard/:id', blogServices.hardDelete)
router.patch('/restore/:id', blogServices.resotreBlog)
router.get('/', blogServices.getAllBlogs)

export default router
