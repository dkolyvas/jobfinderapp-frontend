import FormInput from "../../UI/FormInput";
import Button from "../../UI/Button"
import { Form, redirect } from "react-router";
import { post, put, apipaths, get } from "../../util/http";

export default function BusinessDetailsForm({business, method}){
    return(
        <div>
            <h2>
                {!business?"New businessregistration":"Update business profile"}
            </h2>
            <Form method={method}>
                <FormInput name="name" label="Name" 
                    defaultValue={business?business.name:""}  />
                    <FormInput name="address" label="Address" expanded={true}
                    defaultValue={business?business.address:""}/>
                    <FormInput name="email" label="Email"
                    defaultValue={business?business.email:""}/>
                    <FormInput name="phone" label="Phone"
                    defaultValue={business?business.phone:""}/>
                    <FormInput name="website" label="Website"
                    defaultValue={business?business.website:""}/>
                    <Button type="submit" buttonType="submit">Submit</Button>
            </Form>
            
        </div>
    )
}

export async function submitBusinessAddOrUpdate({request, params}){
    const formData = await request.formData()
    const data = Object.fromEntries(formData.entries())
    const addMode = request.method ==="POST"
    try{
        let returnData
        if(addMode) {
            returnData = await post(apipaths.businessInsertUpdate, data)
        }else{
            returnData = await put(apipaths.businessInsertUpdate, data)
        }
        if(returnData.validationErrors) return returnData
        window.alert(addMode?"Registration successfull. Please login again before starting to use the service.":
            "Update successfull!"
        )
        return redirect(addMode?"/logout":"/business")
    }catch(err){
        return {error : err.message}
    }
}

export async function loaderBusinessDetails(){
    try{
        const apiData = await get(apipaths.businessCurrentLoad)
        return {business : apiData}
    }catch(err){
        return({error: err.message})
    }
}