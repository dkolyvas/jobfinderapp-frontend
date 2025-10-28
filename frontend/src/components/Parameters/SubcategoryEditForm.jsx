import FormInput from "../../UI/FormInput"
import Button from "../../UI/Button"
import { apipaths, post, put } from "../../util/http"
import { useState } from "react"
import ErrorMessage from "../../UI/ErrorMessage"
import CategorySelect from "../Common/CategorySelect"
import SkillSortSelect from "../Common/SkillSortSelect"

export default function SubcategoryEditForm({subcategory, sort, catId, notifyAdd, notifyUpdate, cancelEdit}){
    const [error, setError]= useState()
    const [validationErrors, setValidationErrors] = useState()
    const [selectedSort, setSelectedSort] = useState()

    async function submit(event){
        event.preventDefault()
        const fd = new FormData(event.target)
        const name = fd.get("name")
        const skillCategoryId = catId?? fd.get("skillCategoryId")
        const submitedSubCategory = {name, skillCategoryId}
        const apipath = apipaths.parameters.subcategory
        let returnData
        try{
            if(subcategory){
                submitedSubCategory.id = subcategory.id
                returnData = await put(apipath, submitedSubCategory)
                if(returnData.validationErrors) {
                    setValidationErrors(returnData.validationErrors)
                }
                else {
                    notifyUpdate(returnData)
                }
            }else{
                returnData = await post(apipath, submitedSubCategory)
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

    function changeSort(event){
        setSelectedSort(event.target.value)
    }

    return (
        <div className="bg-stone-200">
            <form onSubmit={submit}>
                
                {(!sort && !catId) && <SkillSortSelect name="sort" label="Type of Skill" onChange = {changeSort} 
                defaultValue={subcategory?subcategory.sort:"-1"}/>}
                {!catId && <CategorySelect standalone={true} label="Category" name="skillCategoryId" sort={sort??selectedSort} 
                defaultValue={subcategory?subcategory.skillCategoryId:'-1'} setError={setError}/>}
                <FormInput name="name" label="Skill Subcategory Name" inline={true} defaultValue={subcategory?subcategory.name:""}/>
                <Button buttonType="standard">{subcategory?"Update":"Add"}</Button>
                <Button buttonType="cancel" type="button" onClick={cancelEdit}>Cancel</Button>
            </form>
            {(error|| validationErrors) && <ErrorMessage message={error} validationErrors={validationErrors}/>}
        </div>
    )
}