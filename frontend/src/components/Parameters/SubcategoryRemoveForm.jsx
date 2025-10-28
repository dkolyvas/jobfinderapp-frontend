import { useState } from "react"
import Button from "../../UI/Button"
import { apipaths, del } from "../../util/http"
import CategorySelect from "../Common/CategorySelect"
import SubcategorySelect from "../Common/SubcategorySelect"
import ErrorMessage from "../../UI/ErrorMessage"
export default function CategoryRemoveForm({id, categoryId, sort, notifyRemove, cancelEdit}){
    const [error, setError]= useState()
    const [selectedCategory, setSelectedCategory]= useState(categoryId)

    async function submit(event){
        event.preventDefault()
        const fd = new FormData(event.target)
        const remainingId = fd.get("remainingId")
        const apipath = `${apipaths.parameters.subcategory}/${id}?remaining=${remainingId}`
        try{
            await del(apipath)
            notifyRemove(id)
        }catch(err){
            setError(err.message)
        }
        
    }

    function changeSelectedCategory(event){
        setSelectedCategory(event.target.value)
    }

    return (
        <div className="bg-stone-400">
            <form onSubmit={submit}>
                <CategorySelect defaultValue={categoryId} sort={sort} label="Skill category"
                standalone={true} setError={setError} onChange={changeSelectedCategory}/>
                <SubcategorySelect label="Replace with" standalone={true} name="remainingId" selectedCategory={selectedCategory}
                setError={setError}/>
                <Button buttonType="standard">Replace</Button> 
                <Button buttonType="cancel" type="button" onClick={cancelEdit}>Cancel</Button>
            </form>
            {error && <ErrorMessage message={error} />}
        </div>
    )
}