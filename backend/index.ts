import {prisma} from "./db";
import express from "express";
import jwt from "jsonwebtoken";


const JWT_SECRET=process.env.JWT_SECRET!;

import { signUpSchema, createCourseSchema, courseContentSchema } from "./types";
const app=express();

app.use(express.json());


app.post('/admin/signin', async (req, res)=>{
    const {success, data}=signUpSchema.safeParse(req.body);
    if (!success){
        return res.status(401).json({
            success: false,
            message:"Invalid Request"
        })
    }
    const user=await prisma.admin.findFirst({
        where:{
            username: data.username,
            password: data.password
        }
    })
    if(!user){
        return res.status(401).json({
            success:false,
            message:"User not found"
        })
    }
    const token=jwt.sign(
        user.id.toString(), JWT_SECRET
    )
    res.json({
        success:true,
        token:token
    })
});

app.post('/admin/course', async (req, res)=>{
    const token=req.headers.token;
    const userId=jwt.verify(token, JWT_SECRET);

    if(!userId){
        res.status(401).json({
            success:false,
            message:"Incorrect Token"
        });
    }
    
    const {success, data}=createCourseSchema.safeParse(req.body);
    if(!success){
        res.status(401).json({
            success:false,
            message:"Incorrect Credentials"
        });
    }

    const response=await prisma.courses.create({
        data:{
            title: data?.title,
            description:data?.description,
            thumbnail:data?.thumbnail,
            url:data?.url
        }
    })

    res.json({
        success:true,
        id: response.id
    })
})

app.put("/admin/course/:courseId", async (req, res) => {
    const token=req.headers.token;
    const userId=jwt.verify(token, JWT_SECRET);
    if(!userId){
        res.status(401).json({
            success:false,
            message:"Incorrect Token"
        });
    }
    const {success, data}=createCourseSchema.safeParse(req.body);
    if(!success){
        res.status(401).json({
            success:false,
            message:"Incorrect Credentials"
        });
    }
    const courseId=parseInt(req.params.courseId, 10);
    const course=await prisma.courses.update({
        where:{
            id:courseId
        }, data:{
            title:data?.title,
            description:data?.description,
            thumbnail:data?.thumbnail,
            url:data?.url
        }
    })

    res.json({
        success:true,
        message:"Update Successful"
    })
})

app.post("/admin/content/:courseId",async (req, res) => {
    const token=req.headers.token;
    const userId=jwt.verify(token, JWT_SECRET);

    if(!userId){
        res.status(401).json({
            success:false,
            message:"Incorrect Token"
        });
    }

    const {success, data}=courseContentSchema.safeParse(req.body);
    if(!success){
        res.status(401).json({
            success:true,
            message:"Invalid Credentials"
        })
    }
    const courseId=parseInt(req.params.courseId, 10);
    const response=await prisma.courseContent.create({
        data:{
            title:data?.title,
            videoUrl:data?.videoUrl,
            courseId:courseId
        }
    })

    res.json({
        success:true,
        message:response.id
    })


})

app.get("/admin/enrollments", async (req, res) => {
    const categories=await prisma.enrollments.findMany({
        include: {
            user:{
                select:{
                    id: true
                }
            },
            course:{
                select:{
                    id:true
                }
            }
        }
    })
})

app.get("/admin/courses",async (req, res) => {
    const token=req.headers.token;
    const userId=jwt.verify(token, JWT_SECRET);

    if(!userId){
        res.status(401).json({
            success:false,
            message:"Incorrect Token"
        });
    }
    const response=await prisma.courses.findMany();
    res.json({
        success:true,
        message:response
    })
})

//// USER ENDPOINTS
app.post("/user/signup", async (req, res) => {
    const {success, data}=signUpSchema.safeParse(req.body);
    if(!success){
        res.status(401).json({
            success:false,
            message:"Invalid Credentials"
        })
    }
    const user=await prisma.user.findFirst({
        where:{
            username:data?.username
        }
    })
    if(user){
        res.status(402).json({
            success:false,
            message:"Username already taken"
        })
    }
    const response=await prisma.user.create({
        data:{
            username:data?.username,
            password:data?.password
        }
    })
    res.json({
        success:true,
        message:response.id
    })
})

app.post("/user/signin",async (req, res) => {
    const {success, data}=signUpSchema.safeParse(req.body);
    if(!success){
        res.status(401).json({
            success:false,
            message:"Invalid Credentials"
        })
    }
    const user=await prisma.user.findFirst({
        where:{
            username:data?.username
        }
    })
    if(!user || user.password!==data?.password){
        res.status(402).json({
            success:false,
            message:"Invalid Credentials"
        })
    }
    const token=jwt.sign(
        user?.id.toString(), JWT_SECRET
    );
    res.json({
        success:true,
        token:token
    })
})

app.get("/user/courses", (req, res) => {
    
})

app.post("/user/enroll/:courseId", (req, res) => {
    const token=req.headers.token;
    const userId=jwt.verify(token, JWT_SECRET);

    if(!userId){
        res.status(401).json({
            success:false,
            message:"Incorrect Token"
        });
    }
    const courses
})

app.get("/user/course/content/:courseId", (req, res) => {
    
})

app.listen(3000, ()=>{
    console.log("App running on port 3000");
});