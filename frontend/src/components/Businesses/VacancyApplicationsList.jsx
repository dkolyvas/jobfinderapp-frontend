import { useState } from "react";
import Button from "../../UI/Button";
import { useNavigate } from "react-router";


export default function VacancyApplicationList({applications}){
    const [counter, setCounter] = useState(0);
    const [showMode, setShowMode] = useState("all")
    const isCounterAtStart = (counter === 0)
    const isCounterAtEnd = ( counter + 10 >= applications.length)
    const navigate = useNavigate()

    let filteredList
    if(showMode === "approved") filteredList = applications.filter(a => a.approved == true)
    else if(showMode === "unchecked") filteredList = applications.filter( a => a.checked === false)
    else filteredList = applications

    filteredList.sort((a, b) => Date.parse(b.applicationDate) - Date.parse(a.applicationDate))
    let resultNumbers = {from: counter + 1, to: Math.min(counter + 10, filteredList.length)}
    if(filteredList.length === 0) {
        resultNumbers = {
            from: 0,
            to: 0
        }
    }
    let showList = filteredList.slice(counter, resultNumbers.to)

    function loadPrevious(){
        if(isCounterAtStart) return
        setCounter(oldState => oldState - 10)
    }

    function loadNext(){
        if(isCounterAtEnd) return
        setCounter(oldState => oldState +10)
    }
    return(
    <div className="text-sm">
        <div>
            <button className = {`${showMode === 'all' ?'bg-stone-800 text-stone-100':'bg-transparent'} rounded-md`} disabled={showMode === 'all'}
             onClick={()=>setShowMode('all')} style={showMode==='all'?{backgroundColor: "rgb(28, 25, 23)"}:{}}>All</button>
            <button className =  {`${showMode === 'unchecked' ?'bg-stone-800 text-stone-100':'bg-transparent'} rounded-md`} disabled={showMode === 'unchecked'}
            onClick={()=>setShowMode('unchecked')} style={showMode==='unchecked'?{backgroundColor: "rgb(28, 25, 23)"}:{}}>Unchecked Only</button>
             <button className =  {`${showMode === 'approved' ?'bg-stone-800 text-stone-100':'bg-transparent'} rounded-md`} disabled={showMode === 'approved'}
            onClick={()=>setShowMode('approved')} style={showMode==='approved'?{backgroundColor: "rgb(28, 25, 23)"}:{}}>Favourite Only</button>
        </div>
        {showList.length > 0 &&<table>
            <thead>
                <tr>
                    <th className="px-2">Name</th>
                    <th className="px-2">Posted On</th>
                    <th className="px-2">Checked</th>
                    <th className="px-2">Favorite</th>
                    <th className="px-2"></th>
                </tr>
            </thead>
            <tbody>
                {showList.map((appl, index)=>(
                    <tr key={`ap${appl.id}`}>
                        <td >{appl.applicantName}</td>
                        <td>{appl.applicationDate && new Date(appl.applicationDate).toLocaleDateString()}</td>
                        <td>{appl.checked && "Yes"}</td>
                        <td>{appl.approved && "Yes"}</td>
                        <td><Button buttonType="min" type="button" onClick={()=>navigate(`${appl.id}`)} >View</Button></td>
                    </tr>
                    
                ))}
            </tbody>
        </table>
        }
        <div className="text-xs">
            <button className="bg-transparent" disabled={isCounterAtStart} onClick={loadPrevious}>{'<'}</button>
            <span>Showing results from {resultNumbers.from} to {resultNumbers.to}</span>
            <button className="bg-transparent" disabled={isCounterAtEnd} onClick={loadNext}>{'>'}</button>
        </div>
    </div>
    )
}