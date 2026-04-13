import { Blog } from "../../db/models/blog.model.js"
import { User } from "../../db/models/user.model.js"


export const addBlog = async(req, res, next)=>{

    try {
        const createdBlog = await Blog.create(req.body)

        return res.status(201).json({success: true, message: "blog created successfully", data: createdBlog})
        
    } catch (error) {

        return res.status(500).json({success: false, message: error.message})
    }
    
}

export const softDelete = async(req, res, next)=>{
    try {
    const result = await Blog.destroy({where: {id: req.params.id}})

    if(!result){
        return res.status(401).json({success: false, message: "blog not found"})
    }
    return res.status(201).json({success: true, message:"blog deleted successfully", data: result})
    } catch (error) {
         return res.status(401).json({success: false, message:error.message})
        
    }
}



export const hardDelete = async(req, res, next)=>{
    try {
    const result = await Blog.destroy({where: {id: req.params.id}, force: true})

    if(!result){
        return res.status(401).json({success: false, message: "blog not found"})
    }
    return res.status(201).json({success: true, message:"blog deleted successfully", data: result})
    } catch (error) {
         return res.status(401).json({success: false, message:error.message})
        
    }
}

export const resotreBlog = async(req, res, next)=>{
    try {
        const count = await Blog.restore({where: {id: req.params.id}})
        console.log(count)

    if(count == 0){
        return res.status(409).json({success: false, message: "blog not found"})
    }
    return res.status(200).json({success: false, message: "blog restored successfully"})
        
    } catch (error) {
        return res.status(500).json({success: false, message: error.message})
    }
}


export const getAllBlogs = async(req, res, next)=>{
    try {
        const blogs = await Blog.findAll({
            attributes: ['title', 'content'],
            include: {model: User, attributes: ['userName']}
        })

    if(blogs.length == 0){
        return res.status(404).json({success: false, message: "blogs not found"})
    }

    return res.status(201).json({success: true, data: blogs})
    } catch (error) {
        return res.status(500).json({success: false, message: error.message})
        
    }
}