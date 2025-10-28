import {useForm, FormProvider, useFieldArray} from "react-hook-form"
import FormInput from "../../UI/FormInput"
import Button from "../../UI/Button"
import SkillSubform from "../Common/SkillSubform"
import CategorySelect from "../Common/CategorySelect"
import SubcategorySelect from "../Common/SubcategorySelect"
import RegionSelect from "../Common/RegionSelect"
import { useContext, useEffect, useState } from "react"
import { useSubmit } from "react-router"
import { searchContext } from "../../store/search_context"

export default function VacancySearchForm({onSubmit}){
    const {searchCriteria, setSearchCriteria, resetSearchCriteria} = useContext(searchContext)
    const methods = useForm({values: searchCriteria?searchCriteria.vacancy:undefined})
    const {handleSubmit, register, control, errors, watch} = methods
    const {fields: fieldsS, append: appendS, remove: removeS} = useFieldArray({control, name: 'skills'})
    const [error, setError] = useState()
    const selectedCategory = watch('jobCategory')
    const submit = useSubmit()

    const skillTemplate = {
        skillSort: '-1',
        skillCategoryId: '-1',
        skillSubcategoryId: '-1',
        skillLevelGrade: '-1',
        skillDuration: undefined

    }

    // useEffect(()=>{
    //     if(searchCriteria && searchCriteria.vacancy){
    //         onSubmit(searchCriteria.vacancy)
    //     }
    // },[])

    // function onSubmit(data){
    //     setSearchCriteria("vacancy",data)
    //     for(let skill of data.skills){
    //        // delete skill.skillSort
    //         if(skill.skillSubcategoryId == -1){
    //             delete skill.skillSubcategoryId
                
    //         }
    //         if(skill.skillLevelGrade == -1) delete skill.skillLevelGrade
    //         if(!skill.skillDuration) delete skill.skillDuration
    //     }
    //     if(data.jobSubcategory === "-1") delete data.jobSubcategory
    //     if(data.jobCategory === "-1") delete data.jobCategory
    //     //data.regions = data.regions.map(r => +r)
    //     // if(data.jobSubcategory !== "-1") delete data.jobCategory
    //     // else delete data.jobSubcategory
    //     // if(data.jobCategory === "-1") delete data.jobCategory
    //     console.log(data)
        
    //     submit(data, {method:"POST", encType:"application/json"})
    // }

    function resetSearch(){
        resetSearchCriteria("vacancy")
        removeS()
        methods.reset({regions:[], jobCategory: "-1", jobSubcategory: "-1", skills:[]})
    }


    return (
        <FormProvider {...methods}>
            <form onSubmit = {handleSubmit(onSubmit)}>
                <div>
                    <RegionSelect label="Regions" name="regions" setError={setError}
                    multiple size="5"/>
                </div>
                <div>
                    <CategorySelect label="Job type" name="jobCategory" sort="1" setError={setError}/>
                    <SubcategorySelect label = "Job specification" name= "jobSubcategory"
                    selectedCategory={selectedCategory} setError={setError}/>

                </div>
                <div>
                    <h3>Skills required</h3>
                    <Button buttonType="standard" type="button" onClick={()=>appendS(skillTemplate)}>
                        Add skill
                    </Button>
                    {fieldsS.map((item, index)=>(
                        <SkillSubform key={`s${index}`} index={index}
                        remove={removeS} mode="vacancy-search"/>
                    ))}
                </div>
                <Button buttonType="submit">Search</Button>
                <Button buttonType="cancel" type="button" onClick={resetSearch}>New Search</Button>
            </form>
        </FormProvider>
    )
}