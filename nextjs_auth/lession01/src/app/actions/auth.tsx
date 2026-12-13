// import { redirect } from "next/navigation";
// import { createSession, deleteSession } from "../lib/session";
// import { SignupFormSchema, FormState } from "../lib/definitions";
// import {db} from '../lib/db'
// import bcrypt from 'bcrypt'

// export async function signup(state: FormState, formData: FormData) {
//     //Validate form fields
//     const validateFields = SignupFormSchema.safeParse({
//         name: formData.get('name'),
//         email: formData.get('email'),
//         password: formData.get('password'),
//     })

//     //If any form field are invalid, return early
//     if(!validateFields.success){
//         return {
//             errors: validateFields.error.flatten().fieldErrors,
//         }
//     }

//     //2. Prepare data for insertion into database
//     const {name, email, password } = validateFields.data

//     const hashedPassword = await bcrypt.hash(password, 10)

//     //3. Insert the user into the database or caal an Auth Library
//     const data = await db
//         .insert(users)
//         .values({
//             name,
//             email,
//             password: hashedPassword,
//         })
//         .returning({id: users.id })
//     const user = data[0]
    
//     if (!user) {
//         return {
//             message: 'An error occurred while creating your account.',
//         }
//     }

//     await createSession(user.id)
//     redirect('/profile')
// }

// export async function logout() {
//     deleteSession()
//     redirect('/login')
// }




















import { redirect } from "next/navigation";
import { createSession, deleteSession } from "../lib/session";
import { SignupFormSchema, FormState } from "../lib/definitions";
import bcrypt from 'bcrypt'

export async function signup(state: FormState, formData: FormData) {
    //Validate form fields
    const validateFields = SignupFormSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
    })

    //If any form field are invalid, return early
    if(!validateFields.success){
        return {
            errors: validateFields.error.flatten().fieldErrors,
        }
    }

    //2. Prepare data for insertion into database
    const {name, email, password } = validateFields.data

    const hashedPassword = await bcrypt.hash(password, 10)

    //3. Insert the user into the database or caal an Auth Library
    const data = [{"id":"001", "name":name, "email":email, "password":hashedPassword }]
    const user = data[0]
    
    if (!user) {
        return {
            message: 'An error occurred while creating your account.',
        }
    }

    await createSession(user.id)
    redirect('/profile')
}

export async function logout() {
    deleteSession()
    redirect('/login')
}