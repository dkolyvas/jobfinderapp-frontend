import { Form, useActionData, redirect } from "react-router";
import FormInput from "../../UI/FormInput";
import Button from "../../UI/Button";
import { register } from "../../util/http";
import ErrorMessage from "../../UI/ErrorMessage";

export default function RegisterPage(){
    const actionData = useActionData()
    return(
        <div className="p-3">
            <h3 class="my-3">New user registration</h3>
            <Form method="post" className="flex flex-col items-start px-7">
                <p>Select User Type</p>
                <div className= "mb-4">
                    <input type="radio" checked name="usertype" id="individual" value="individual"/>
                    <label htmlFor="individual" className="mx-1">Job seeker</label>
                    <input type="radio" name="usertype" id="business" value="business" className="ml-2"/>
                    <label htmlFor="individual" className="mx-1">Businessr</label>
                </div>
                <FormInput name="Username" label="Username"/>
                <FormInput name="Password" type="password" label="Password"/>
                <FormInput name="ConfirmPassword" type="password" label="Confirm Password"/>
                <FormInput name="Email" type="email" label="Email"/>
                <div>
                <Button buttonType="submit" type="submit">Register</Button>
                </div>
            </Form>
            {actionData && actionData.error &&
            (
                <ErrorMessage message={actionData.error}/>
            )}
             {actionData && actionData.validationErrors &&
            (
                <ErrorMessage validationErrors={actionData.validationErrors}/>
            )}
        </div>
    )
}

export async function submitRegister({request, params}){
    const data = await request.formData()
    console.log(data.get("usertype"))
    const isBusiness= (data.get("usertype")==="business")
    const userData = {
        Username : data.get("Username"),
        Password : data.get("Password"),
        ConfirmPassword : data.get("ConfirmPassword"),
        Email : data.get("Email")
    }
   
    try{
        const data = await register(userData, isBusiness)
        if(data.validationErrors) return data
        return redirect("/")
    }catch(err){
        return {error : err.message}
    }
}