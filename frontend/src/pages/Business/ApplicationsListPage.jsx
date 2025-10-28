
import { useLoaderData } from "react-router";
import VacancyApplicationsComponent from "../../components/Businesses/VacancyApplicationsComponent";


export default function ApplicationsListPage(){
    let vacancies = [];
    let loadError;
    const loaderData = useLoaderData();
    if(loaderData && loaderData.vacancies) vacancies = loaderData.vacancies.filter(v => v.active = true)
    if(loaderData && loaderData.error) loadError = loaderData.error
    let summaryCount = {totalCount: 0, uncheckedCount: 0}
    if(vacancies.length > 0){
        summaryCount.totalCount = vacancies.reduce((acc, val) => acc + val.applicationCount.totalCount, 0)
        summaryCount.uncheckedCount = vacancies.reduce((acc, val) => acc + val.applicationCount.uncheckedCount,0)
    }

    return (
        <div>
            <h2 className="mb-3 text-xl font-bold">Received Applications </h2>
            <h3 className="mb-3 text-lg font-semibold">Total applications : {summaryCount.totalCount}, Unchekced: {summaryCount.uncheckedCount}</h3>
            <ul>
                {vacancies.map((vac, index)=>(
                    <li key={`v${vac.id}`}>
                        <VacancyApplicationsComponent vacancy={vac}/>
                    </li>
                ))}
            </ul>
        </div>
    )

    
    


}