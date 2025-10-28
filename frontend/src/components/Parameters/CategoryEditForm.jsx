import FormInput from "../../UI/FormInput"
import Button from "../../UI/Button"
import { apipaths, post, put } from "../../util/http"
import { useState } from "react"
import ErrorMessage from "../../UI/ErrorMessage"
export default function CategoryEditForm({category, sort, notifyAdd, notifyUpdate, cancelEdit}){
    const [error, setError]= useState()
    const [validationErrors, setValidationErrors] = useState()

    async function submit(event){
        event.preventDefault()
        const fd = new FormData(event.target)
        const name = fd.get("name")
        const submitedCategory = {name, sort}
        const apipath = apipaths.parameters.category
        let returnData
        try{
            if(category){
                submitedCategory.id = category.id
                returnData = await put(apipath, submitedCategory)
                if(returnData.validationErrors) {
                    setValidationErrors(returnData.validationErrors)
                }
                else {
                    notifyUpdate(returnData)
                }
            }else{
                returnData = await post(apipath, submitedCategory)
                if(returnData.validationErrors){

                setValidationErrors(returnData.validationErrors)
                }
                else {
                    notifyAdd(returnData)
                }
            }
        } catch(err){
            setError(err.message)
        }
    }

    return (
        <div className="bg-stone-200">
            <form onSubmit={submit}>
                <FormInput name="name" label="Category Name" inline={true} defaultValue={category?category.name:""}/>
                <Button buttonType="standard">{category?"Update":"Add"}</Button>
                <Button buttonType="cancel" type="button" onClick={cancelEdit}>Cancel</Button>
            </form>
            {(error|| validationErrors) && <ErrorMessage message={error} validationErrors={validationErrors}/>}
        </div>
    )
}