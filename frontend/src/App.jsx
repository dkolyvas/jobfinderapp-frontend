import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'

import './App.css'
import Page1layout from './pages/PageLayout'
import AuthContextProvider from './store/auth_context'
import VisitorsHomePage from './pages/Visitors/VisitorsHomePage'
import BusinessHomePage, {loaderBusinessHome} from './pages/Business/BusinessHomePage'
import ApplicantsHomePage, {loaderApplicantHome} from './pages/Applicants/ApplicantHomePage'
import ApplicantRegisternPage, {submitApplicantRegister} from './pages/Applicants/ApplicantRegisterPage'
import LoadingPage, { loaderInitial } from './pages/LoadingPage'
import InternalHomePage from './pages/Internal/InternalHomePage'
import AdminHomePage from './pages/Admin/AdminHomePage'
import { submitLogin }  from './pages/Visitors/LoginPage' 
import LoginPage from './pages/Visitors/LoginPage'
import { Logout } from './pages/Logout'
import RegisterPage, { submitRegister } from './pages/Visitors/RegisterPage'
import ApplicantUpdatePage, {loaderApplicantUpdate, submitApplicantUpdate} from './pages/Applicants/ApplicantUpdatePage'
import BusinessRegisterPage from './pages/Business/BusinessRegisterPage'
import { submitBusinessAddOrUpdate, loaderBusinessDetails } from './components/Businesses/BusinessDetailsForm'
import VacancyListPage, {loaderVacanciesForBusiness} from './pages/Business/VacancyListPage'
import VacancyAddPage, {submitAddVacancy} from './pages/Business/VacancyAddPage'
import VacancyEditPage, {loaderVacancy, submitVacancyUpdate} from './pages/Business/VacancyEditPage'
import BusinessUpdatePage from './pages/Business/BusinessUpdatePage'
import CategoriesPage from './pages/Internal/Parameters/CategoriesPage'
import CategoriesResultPage, {categoriesLoader} from './pages/Internal/Parameters/CategoriesResultPage'
import ParametersPage from "./pages/Internal/ParametersPage"
import SubcategoriesPage from "./pages/Internal/Parameters/SubcategoriesPage"
import SubcategoriesResultPage, {loaderSkillSubcategories} from "./pages/Internal/Parameters/SubcategoriesResultPage"
import LevelsPage from './pages/Internal/Parameters/LevelsPage'
import LevelsResultPage, {loaderLevels} from './pages/Internal/Parameters/LevelsResultPage'
import RegionsPage, {loaderRegions, submitRegions} from './pages/Internal/Parameters/RegionsPage'
import SubscriptionTypesPage, {loaderSubscTypes, submitSubscTypes} from './pages/Internal/Parameters/SubscriptionTypesPage'
import SubscriptionStartPage, {loaderSubscriptionBusiness, submitRenewBusinessSubscription} from './pages/Business/SubscriptionStartPage'
import SubscriptionHistoryPage, {loaderSubscriptionHistory} from './pages/Business/SubscriptionHistoryPage'
import VacancySearchPage, {submitSearchVacancies} from './pages/Applicants/VacancySearchPage'
import VacancyViewPage, {loaderVacancyApplicant} from './pages/Applicants/VacancyViewPage'
import SearchContextProvider from './store/search_context'
import ApplicationsListPage from './pages/Business/ApplicationsListPage'
import ApplicationViewPage, {loaderApplicationView} from './pages/Business/ApplicationViewPage'
import ApplicantApplicationPage, {loaderApplicationsApplicant} from './pages/Applicants/ApplicantApplicationPage'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Page1layout/>,
    children:[
      {
        index: true,
        element: <LoadingPage/>,
        loader: loaderInitial
      },
      {
        path:"logout",
        loader: Logout
      },
      {
        path: "visitor",
        children:[
          {
            index:true,
            element: <VisitorsHomePage/>
          },
          {
            path: "login",
            element: <LoginPage/>,
            action: submitLogin
          },
          {
            path: "register",
            element: <RegisterPage/>,
            action:submitRegister
          },
          {
            path: "vacancies",
            children:
            [
              {
                index: true,
                element: <VacancySearchPage/>,
                action: submitSearchVacancies
              },
              {
                path: ":id",
                element: <VacancyViewPage/>,
                loader: loaderVacancyApplicant
              }
          ]
          }
        ]
      },
      {
        path: "business",
        children:[
          {
            index: true,
            element: <BusinessHomePage/>,
            loader: loaderBusinessHome
          },
          {
            path: 'register',
            element: <BusinessRegisterPage/>,
            action: submitBusinessAddOrUpdate
          },
          {
            path: "update", 
            element: <BusinessUpdatePage/>,
            action: submitBusinessAddOrUpdate,
            loader: loaderBusinessDetails
          },
          {
            path: "vacancies",
            children: [
              {
                index: true,
                element: <VacancyListPage/>,
                loader: loaderVacanciesForBusiness
              },
              {
                path: "add",
                element: <VacancyAddPage/>,
                action: submitAddVacancy
              },
              {
                path: "edit/:id",
                element: <VacancyEditPage/>,
                loader: loaderVacancy,
                action: submitVacancyUpdate
              }
            ]
          },
          {
            path:"applications",
            children: [
              {
                index: true,
                element: <ApplicationsListPage/>,
                loader: loaderVacanciesForBusiness
              },
              {
                path: ':id',
                element: <ApplicationViewPage/>,
                loader: loaderApplicationView
              }
            ]
          },
          {
            path: "subscription",
            element: <SubscriptionStartPage/>,
            loader: loaderSubscriptionBusiness,
            action: submitRenewBusinessSubscription,
            children: [
              {
                index: true,
                element: <p></p>
              },
              {
                path: "history",
                element: <SubscriptionHistoryPage/>,
                loader: loaderSubscriptionHistory
              }
            ]
          }
        ]
      },
      {
        path: "applicant",
        children:[
          {
            index: true,
            element: <ApplicantsHomePage/>,
            loader: loaderApplicantHome
          },
          {
            path: "register",
            element: <ApplicantRegisternPage/>,
            action: submitApplicantRegister
          },
          {
            path: "update",
            element :<ApplicantUpdatePage/>,
            action: submitApplicantUpdate,
            loader: loaderApplicantUpdate
          
          },
          {
            path: "vacancies",
            children:
            [
              {
                index: true,
                element: <VacancySearchPage/>,
                action: submitSearchVacancies
              },
              {
                path: ":id",
                element: <VacancyViewPage/>,
                loader: loaderVacancyApplicant
              }
          ]
          },
          {
            path: "applications",
            element: <ApplicantApplicationPage/>,
            loader: loaderApplicationsApplicant
          }
        ]
      },
      {
        path: "internal",
        children:[
          {
            index: true,
            element: <InternalHomePage/>
          },
          {
            path: "parameters",
            element: <ParametersPage/>,
            children:[
              {
                index: true,
                element: <p>Please select</p>
              },
              {
                
                path: "categories",
                element: <CategoriesPage/>,
                children:[
                  {
                    index: true,
                    element: <p>Search for skill categories</p>
                  },
                  {
                    
                    path: "results",
                    element: <CategoriesResultPage/>,
                    loader: categoriesLoader

                  }
                ]
              },
              {
                path: "subcategories",
                element: <SubcategoriesPage/>,
                children: [
                  {
                    index: true,
                    element: <p>Search for subcateogires</p>
                  },
                  {
                    path: "results",
                    element: <SubcategoriesResultPage/>,
                    loader: loaderSkillSubcategories
                  }
                ]
              },
              {
                path: "levels",
                element: <LevelsPage/> ,
                children: 
                [
                  {
                    index: true,
                    element: <p>Search for levels</p>,
                  },
                  {
                    path: "results",
                    element: <LevelsResultPage/>,
                    loader: loaderLevels
                  }
                ]
              },
              {
                path: 'regions',
                element: <RegionsPage/>,
                loader: loaderRegions,
                action: submitRegions,
                shouldRevalidate: ()=>false
              },
              {
                path: "subscription-types",
                element: <SubscriptionTypesPage/>,
                loader: loaderSubscTypes,
                action: submitSubscTypes,
                shouldRevalidate: ()=>false
              }
              
            ]
          }
        ]
      },
      {
        path: "admin",
        children:[
          {
            index: true,
            element: <AdminHomePage/>
          }
        ]
      }
    ]
}
])


function App() {
  const [count, setCount] = useState(0)

  return (
   <AuthContextProvider><SearchContextProvider>
        <RouterProvider router={router}/>
  </SearchContextProvider></AuthContextProvider>
  )
}

export default App
