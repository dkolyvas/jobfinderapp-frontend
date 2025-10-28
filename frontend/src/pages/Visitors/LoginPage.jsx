
import { Form, redirect, useActionData, useNavigate } from "react-router";
import { login } from "../../util/http";
import ErrorMessage from "../../UI/ErrorMessage";
import Button from "../../UI/Button";

export default function LoginPage(){
    const inputstyle = "block bg-stone-200  w-32 h-8 text-lg p-2 mb-3 rounded-md outline-stone-900 focus:outline-violet-900"
    const labelstyle = "block text-lg mb-2"
    const data = useActionData()
    return(
        <div className="m-24">
            <Form method="post" className="flex flex-col items-center justify-center">
                
                <label htmlFor="UserName" className={labelstyle}>Username</label>
                <input type="text" name="UserName" 
                className={inputstyle}
                required id="UserName"/>
             
                <label htmlFor="Password" className={labelstyle}>Password</label>
                <input type="password" id="Password" name="Password" className={inputstyle}/>
            
                <Button buttonType="submit" >Login</Button>
            </Form>
            {data && data.error &&
            (
                <ErrorMessage message={data.error}/>
            )}
        </div>
    )
}

export async function submitLogin({request, params}){
   
    const data = await request.formData();
    const credentials ={
        UserName: data.get("UserName"),
        Password: data.get("Password")
    }
    
    try{
        const user = await login(credentials);
        return redirect("/")
    }catch(err){
        console.log(err.message)
        return {error: err.message}
    }
    
}