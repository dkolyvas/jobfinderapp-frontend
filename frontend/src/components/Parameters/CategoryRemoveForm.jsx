import { useState } from "react"
import Button from "../../UI/Button"
import { apipaths, del } from "../../util/http"
import CategorySelect from "../Common/CategorySelect"
import ErrorMessage from "../../UI/ErrorMessage"
export default function CategoryRemoveForm({id, sort, notifyRemove, cancelEdit}){
    const [error, setError]= useState()

    async function submit(event){
        event.preventDefault()
        const fd = new FormData(event.target)
        const remainingId = fd.get("remainingId")
        const apipath = `${apipaths.parameters.category}/${id}?remaining=${remainingId}`
        try{
            await del(apipath)
            notifyRemove(id)
        }catch(err){
            setError(err.message)
        }
        
    }

    return (
        <div className="bg-stone-400">
            <form onSubmit={submit}>
                <CategorySelect name="remainingId" sort={sort} label="Replace with"
                standalone={true} setError={setError}/>
                <Button buttonType="standard">Replace</Button> 
                <Button buttonType="cancel" type="button" onClick={cancelEdit}>Cancel</Button>
            </form>
            {error && <ErrorMessage message={error} />}
        </div>
    )
}