import { useRef, useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { apipaths, get, post } from "../util/http";
import FormDropdown from "../UI/FormDropdown";
import Button from "../UI/Button";
import FormInput from "../UI/FormInput"
import FormTextarea from "../UI/FormTextArea";
import ErrorMessage from '../UI/ErrorMessage'

export default function SkillSubformOld({sort, index, remove, mode}){
    const {resetField, setValue, getValues, watch}= useFormContext();

    const sorts = ["education", "experience", "otherSkills"]

    const [categories, setCategories]= useState([])
    const [subCategories, setSubCategories]= useState([])
    const [levels, setLevels] = useState([])
    const [needsCategoryUpdate, setNeedsCategoryUpdate]= useState(false)
    const [needsSubcategoryUpdate, setNeedsSubcategoryUpdate] = useState(false);
    const [needsLevelUpdate, setNeedsLevelUpdate] = useState(false);
    const [insertSubcStatus, setInsertSubcStatus] = useState("none")
    const [error, setError] = useState(undefined)
  
    const selectedCategory = watch(`${sorts[sort]}.${index}.skillCategoryId`)
    const selectedSubcategory = watch(`${sorts[sort]}.${index}.skillSubcategoryId`)
    

    function triggerSubcategoryUpdate(){
        setNeedsSubcategoryUpdate(true)
        if(mode !=="applicant-edit") triggerLevelUpdate()
    }
    function triggerLevelUpdate(){
        setNeedsLevelUpdate(true)
    }
    function startAddSubcategory(){
        setInsertSubcStatus("started")
    }
    function triggerAddSubcategory(){

        setInsertSubcStatus("set")
    }
    function cancelAddSubcategory(){
        setInsertSubcStatus("none")
    }

    function addSubcategoryFromApi(newSubcategory){
        setSubCategories(oldSubcategories =>{
            return [...oldSubcategories, newSubcategory]
        })
    }

    useEffect(()=>{
                async function  fetchCategs(){
                    setNeedsCategoryUpdate(true)
                const apiAddress = apipaths.getSkillCategories + sort;
                try{
                    const data = await get(apiAddress);
          
                    setCategories(data)
                    //resetField(`${sorts[sort]}.${index}.skillCategoryId`)
                    setNeedsCategoryUpdate(false)
                    setError(undefined)
                }catch(err){
                    setError(err.message)
                }
            }
            fetchCategs()
        }, [])

    useEffect(()=>{
                async function fetchsubCats(){
                if(!selectedCategory || selectedCategory ==-1) return;
                setNeedsSubcategoryUpdate(true)
                const apiAddress = apipaths.getSkillSubcategories + selectedCategory
                try{
                    const data = await get(apiAddress)
                    setSubCategories(data)
                   // resetField(`${sorts[sort]}.${index}.skillSubCategoryId`)
                    setNeedsSubcategoryUpdate(false)
                    setError(undefined)
                }  
                    catch(err){
                        setError(err.message)
                        
                 }   
                
            } fetchsubCats()
        }, [selectedCategory])

    useEffect(()=>{
                async function fetchLevels() {
 
                let queryParam = ""
                setNeedsLevelUpdate(true)
                if(selectedSubcategory &&selectedSubcategory !=-1) queryParam = "?subcategory=" + selectedSubcategory;
                else if(selectedCategory && selectedCategory != -1) queryParam = "?category=" + selectedCategory
                else queryParam = "?sort=" + sort
                const apiUrl = apipaths.getSkillLevels + queryParam
                try{
                    const data = await get(apiUrl)
                    setLevels(data)
                    //resetField(`${sorts[sort]}.${index}.skillLevelId`)
                    setNeedsLevelUpdate(false)
                    setError(undefined)
                }catch(err){
                    setError(err.message)
                    
                }
        
                
            }
            fetchLevels()
        }, [selectedCategory, selectedSubcategory])

    useEffect(()=>{
         async function postSubcat(){
        if(insertSubcStatus === "set"){
            const  skillCategoryId = getValues(`${sorts[sort]}.${index}.skillCategoryId`)
            const name = getValues(`${sorts[sort]}.${index}.newSubc`)
            
            try{
                const data = await post(apipaths.addupdateSkillSubcategory, {skillCategoryId, name})
                addSubcategoryFromApi(data)
                setValue(`${sorts[sort]}.${index}.skillSubcategoryId`, data.id)
                setInsertSubcStatus("none")
                setError(undefined)
            }catch(err){
                setError(err.message)
                setInsertSubcStatus("started")
            }
        }
    }
    postSubcat()
    }   , [insertSubcStatus])

    let output=""

    if(mode = "applicant-edit"){
        output = (
            <div>
                <FormDropdown 
                small={true} label="Skill Category" name={`${sorts[sort]}.${index}.skillCategoryId`}
                onInput = {triggerSubcategoryUpdate} loading={needsCategoryUpdate}
                >
                    <option key={-1} value="-1">No selection</option>
                    {
                        categories.map((category, index)=>(
                            <option key={index} value={category.id}>{category.name}</option>
                        ))
                    }
                </FormDropdown>
                {(insertSubcStatus === "none")?(
                    <>
                    <FormDropdown 
                    small={true} label="Skill Specification" name={`${sorts[sort]}.${index}.skillSubcategoryId`}
                     onInput={triggerLevelUpdate} loading={needsSubcategoryUpdate}> 
                        <option value="-1">No selection</option>
                        {
                            subCategories.map((subc, index)=>(
                                <option key={index} value={subc.id}>{subc.name}</option>
                            ))
                        }
                    </FormDropdown>
                    <Button type="button" buttonType="min" onClick={startAddSubcategory}>Add new</Button>
                </>):
                (<>
                    <FormInput inline={true} small={true} name={`${sorts[sort]}.${index}.newSubc`} label="New specification"
                     withUseForm={true}/>
                    <Button type="button" buttonType="min" onClick={triggerAddSubcategory}>Add</Button>
                    <Button type="button" buttonType="min-cancel" onClick={cancelAddSubcategory}>Cancel</Button>
                </>)}
                <FormDropdown name={`${sorts[sort]}.${index}.skillLevelId`}
                small={true} label="Level" loading={needsLevelUpdate}
                disabled={needsLevelUpdate || needsSubcategoryUpdate}>
                    <option value="-1">No selection</option>
                    {
                        levels.map((level, index)=>(
                            <option key={index} value={level.id}>{level.name}</option>
                        ))
                    }
                </FormDropdown>
                {sort!==2 &&(<FormInput inline={true} small={true} name={`${sorts[sort]}.${index}.institution`} label={sort==0?'School/University':'Company'}
                     withUseForm={true}/>)}
                <FormTextarea inline={true} small={true} name={`${sorts[sort]}.${index}.description`}label='Description'
                     withUseForm={true}
                    cols="30" rows="3"/>
                {sort!==2 &&(<>
                    <FormInput inline={true} small={true} name={`${sorts[sort]}.${index}.dateFrom`} label='Start date'
                    withUseForm={true}
                    type='date'/>
                     <FormInput inline={true} small={true} name={`${sorts[sort]}.${index}.dateTo`} label='End date'
                     withUseForm={true}
                    type='date'/>
                
                </>)}
                <Button buttonType="min" onClick={()=>{remove(index)}}>Delete</Button>
            </div>
        )
    }

    


    return(
        <div>
            {output}
            {error && <ErrorMessage message={error}/>}
        </div>
    )
    
}