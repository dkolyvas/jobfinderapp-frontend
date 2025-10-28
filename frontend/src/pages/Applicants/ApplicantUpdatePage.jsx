import { redirect, useActionData, useLoaderData } from "react-router";
import {get, put, apipaths} from "../../util/http"
import ApplicantDetailsForm from "../../components/Applicants/ApplicantDetailsForm";
import ErrorMessage from "../../UI/ErrorMessage";
import { getUserDetails } from "../../util/auth";

export default function ApplicantUpdatePage(){
    const loaderData = useLoaderData()
    const actionData= useActionData()

    return (
        <>
            <ApplicantDetailsForm method="put"/>
            {(loaderData && loaderData.error) && <ErrorMessage message = {loaderData.error}/>}
            {(actionData && actionData.error) && <ErrorMessage message = {actionData.error}/>}
            {(actionData && actionData.validationErrors) && <ErrorMessage validationErrors={actionData.validationErrors}/>}
        </>
    )

}


export async function loaderApplicantUpdate(){
    try{
        const apiData = await get(apipaths.applicatCurrentLoad)
        let returnData = {firstname: apiData.firstname,
                        lastname: apiData.lastname,
                        email: apiData.email,
                        phone: apiData.phone,
                        address: apiData.address
                        }
        returnData.merits = apiData.merits.map((item)=>({name: item.name}))
        returnData.education = apiData.skills.filter(val => val.sort===0)
                            .map(item =>({
                                skillCategoryId: item.skillCategoryId,
                                skillSubcategoryId: item.skillSubcategoryId,
                                skillLevelId: item.skillLevelId,
                                institution: item.institution,
                                description: item.description,
                                dateFrom: item.dateFrom,
                                dateTo: item.dateTo
                            }))
        returnData.experience = apiData.skills.filter(val => val.sort===1)
                            .map(item =>({
                                skillCategoryId: item.skillCategoryId,
                                skillSubcategoryId: item.skillSubcategoryId,
                                skillLevelId: item.skillLevelId,
                                institution: item.institution,
                                description: item.description,
                                dateFrom: item.dateFrom,
                                dateTo: item.dateTo
                            }))
        returnData.otherSkills = apiData.skills.filter(val => val.sort===2)
                            .map(item =>({
                                skillCategoryId: item.skillCategoryId,
                                skillSubcategoryId: item.skillSubcategoryId,
                                skillLevelId: item.skillLevelId,
                                description: item.description
                            }))
        console.log(returnData)
        return {applicant: returnData}
    }
    catch(err){
        return {error: err.message}
    }
}

export async function submitApplicantUpdate({request, params}){
    try{
        const formData = await request.json()
       
        const returnData = await put(apipaths.applicantInsertUpdate, formData)
        if(returnData.validationErrors) return returnData
        window.alert("Successfull Update! Return to home screen")
        return redirect("/applicant")
    }catch(err){
        return {error: err.message}
    }
    

}