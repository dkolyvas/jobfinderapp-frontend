import {redirect, useActionData} from "react-router";
import BusinessDetailsForm from "../../components/Businesses/BusinessDetailsForm";
import ErrorMessage from "../../UI/ErrorMessage";
export default function BusinessRegisterPage(){
    const actionData =useActionData()
    return (
        <>
            <BusinessDetailsForm method="post"/>
            {(actionData && actionData.error) && 
                (<ErrorMessage error={actionData.error}/>)}
            {(actionData && actionData.validationErrors) &&
            (<ErrorMessage validationErrors={actionData.validationErrors}/>)}
        </>
    )
}

