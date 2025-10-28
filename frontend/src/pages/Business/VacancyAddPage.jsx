import { useActionData, redirect } from "react-router"
import VacancyDetailsForm from "../../components/Businesses/VacancyDetailsForm"
import { apipaths, post } from "../../util/http"
import ErrorMessage from "../../UI/ErrorMessage"

export default function VacancyAddPage(){
    const actionData = useActionData()



    return (
       <>
            <VacancyDetailsForm method="post"/>
            {(actionData && actionData.error) && <ErrorMessage message={actionData.error}/>}
            {(actionData && actionData.validationErrors) && <ErrorMessage validationErrors={actionData.validationErrors}/>}
        </>
    )
}

export async function submitAddVacancy({request, params}){
    const data =await  request.json()
    try{
        const returnData = await post(apipaths.vacanciesForBusinessUser, data)
        if(returnData.validationErrors) return {validationErrors: returnData.validationErrors}
        return redirect("..")
    }catch(err){
        return {error: err.message}
    }
}