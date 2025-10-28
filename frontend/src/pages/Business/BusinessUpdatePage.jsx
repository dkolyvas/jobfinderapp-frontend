import { useActionData, useLoaderData } from "react-router";
import BusinessDetailsForm from "../../components/Businesses/BusinessDetailsForm";
import ErrorMessage from "../../UI/ErrorMessage";
import { apipaths, get } from "../../util/http";

export default function BusinessUpdatePage(){
    const loaderData = useLoaderData()
    let business
    if(loaderData && loaderData.business ) business = loaderData.business
    const actionData = useActionData()

    return(
        <>
            <BusinessDetailsForm method="put" business={business}/>
            {(loaderData &&  loaderData.error)&&
            (<ErrorMessage error={loaderData.error}/>)}
             {(actionData && actionData.error) && 
                (<ErrorMessage error={actionData.error}/>)}
            {(actionData && actionData.validationErrors) &&
                (<ErrorMessage validationErrors={actionData.validationErrors}/>)}
        </>
    )
}

