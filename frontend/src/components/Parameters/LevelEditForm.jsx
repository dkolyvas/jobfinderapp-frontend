import { useState } from "react"
import { apipaths, post, put } from "../../util/http"
import FormInput from "../../UI/FormInput"
import Button from "../../UI/Button"
import ErrorMessage from "../../UI/ErrorMessage"


export default function LevelEditForm({criteria, level, notifyAdd, notifyUpdate, cancelEdit}){

    const [error, setError] = useState()
    const [validationErrors, setValidationErrors] = useState()

    async function submit(event){
        event.preventDefault()
        let fd = new FormData(event.target)
        const name = fd.get("name")
        const grade = fd.get("grade")
        let insertData = {name, grade}
        insertData[criteria.field] = criteria.value
        try{
            if(level){
                insertData.id = level.id
                let returnData = await put(apipaths.parameters.level, insertData)
                if(returnData.validationErrors) setValidationErrors(returnData.validationErrors)
                else notifyUpdate(returnData)
            }
            else{
                let returnData = await post(apipaths.parameters.level, insertData)
                if(returnData.validationErrors) setValidationErrors(returnData.validationErrors)
                else notifyAdd(returnData)
            }
        }catch(err){
            setError(err.message)
        }
    }

    return(
        <div className="bg-stone-200">
            <form onSubmit={submit}>
                <FormInput name="name" label="Level Name" inline={true} defaultValue={level?level.name:""}/>
                <FormInput name="grade" label="Grade" inline={true} defaultValue={level?level.grade:""}/>
                <Button buttonType="standard">{level?"Update":"Add"}</Button>
                <Button buttonType="cancel" type="button" onClick={cancelEdit}>Cancel</Button>
            </form>
            {(error|| validationErrors) && <ErrorMessage message={error} validationErrors={validationErrors}/>}
        </div>
    )
}