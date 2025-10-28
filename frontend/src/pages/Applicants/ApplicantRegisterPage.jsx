import { redirect, useActionData } from "react-router";
import ApplicantDetailsForm from "../../components/Applicants/ApplicantDetailsForm";
import ErrorMessage from "../../UI/ErrorMessage";
import { apipaths, post } from "../../util/http";

export default function ApplicantRegisterPage(){
    const actionData = useActionData()

    return (
    <>
        <ApplicantDetailsForm method="post"/>
        {(actionData && actionData.error) && <ErrorMessage message={actionData.error}/>}
        {(actionData && actionData.validationErrors) && (
                        <ErrorMessage validationErrors={actionData.validationErrors}/>
                    )}
    </>    
    )
} 

export async function submitApplicantRegister({request, params}){
    try{
        
        const data = await request.json()
        
     //   const data = Object.fromEntries(formData.entries())
        console.log(data)
        const resData = await post(apipaths.applicantInsertUpdate, data)
        if(resData.validationErrors) return resData
        window.alert("Registration successfull. Please login again before starting to use the service.")
        return redirect("/logout")
    }catch(err){
        return {error: err.message}
    }

}