import { Form, useLocation } from "react-router";
import FormInput from "../../UI/FormInput";
import Button from "../../UI/Button";
import ErrorMessage from '../../UI/ErrorMessage'

export default function SubscriptionTypeForm({ type,  onCancel, validationErrors}){
    const location = useLocation()
    return (
        <><Form method={type?"PUT": "POST"} action={type?`?type=${type.id}`:undefined} className="bg-stone-200">
            <FormInput label = "Name" name = "name" inline={true} defaultValue={type?type.name:""}/>
            <FormInput type="number" min= "0" step = "0.01" label= "Price" name= "price" inline = {true} defaultValue = {type?type.price:null}/>
            <FormInput type = "number" min = "0" label = "Duration in days" name = "durationDays" inline = {true} defaultValue = {type?type.durationDays:null}/>
            <FormInput type = "number" min = "0" label = "Posts allowance" name = "allowance" inline = {true} defaultValue={type?type.allowance:null}/>
            <Button buttonType= "min" >{type?"Update": "Add"}</Button>
            <Button buttonType = "min-cancel" type= "button" onClick = {onCancel}>Cancel</Button>
        </Form>
        {validationErrors && <ErrorMessage validationErrors={validationErrors}/>}
        </>
    )
}