import { redirect, useActionData, useLoaderData } from "react-router";
import VacancyDetailsForm from "../../components/Businesses/VacancyDetailsForm";
import ErrorMessage from "../../UI/ErrorMessage";
import { apipaths, get, put } from "../../util/http";

export default function VacancyEditPage(){
    const loaderData = useLoaderData()
    const actionData = useActionData()

    return (
        <>
        <VacancyDetailsForm method="put"/>
        {(loaderData && loaderData.error) && <ErrorMessage message={loaderData.error}/>}
        {(actionData && actionData.error) && <ErrorMessage message={actionData.error}/>}
        {(actionData && actionData.validationErrors) && <ErrorMessage validationErrors={actionData.validationErrors}/>}
        </>
    )

}

export async function loaderVacancy({request, params}){
    try{
        const returnData = await get(`${apipaths.vacanciesGeneral}/${params.id}`)
        return {vacancy: returnData}
    }catch(err){
        return {error: err.message}
    }
}

export async function submitVacancyUpdate({request, params}){
    const submitData = await request.json()
    try{
        const returnData = await put(apipaths.vacanciesForBusinessUser, submitData)
        if(returnData.validationErrors) return {validationErrors: returnData.validationErrors}
        return redirect("..")
    }catch(err){
        return {error: err.message}
    }
}