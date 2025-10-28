import { Form, useActionData } from "react-router";
import SubscTypeSelect from "../Common/SubscTypeSelect"
import FormInput from "../../UI/FormInput"
import { useState } from "react";
import ErrorMessage from "../../UI/ErrorMessage"
import Button from "../../UI/Button"

export default function SubscriptionForm({onCancel, actionData}){

    const [error, setError] = useState()
    


    return (
       <div className="bg-stone-200">
        <Form method="POST">
                <SubscTypeSelect label="Subscription Type" name="subscriptionTypeId" setError={setError}/>
                <FormInput label = "Replace existing subscription" type= "checkbox" name= "replaceExisting"
                inline = {true}/>
                <Button buttonType="standard">Submit</Button>
                <Button buttonType="cancel" type="button" onClick={onCancel}>Cancel</Button>
            </Form>
            {error &&<ErrorMessage message = {error}/>}
            {(actionData && actionData.error) && <ErrorMessage message={actionData.error}/>}
            {(actionData && actionData.validationErrors)  && <ErrorMessage validationErrors={actionData.validationErrors}/>}
        </div>
    )
}