import React, { Component, useState } from 'react'
import Profile from './Profile'
import Interests from './Interests'
import Settings from './Settings'

const TabForm = () => {

 const config = {
    name : "test",
    email: "test@email.com",
    age: 20,
    interests: ["coding" , "guiter"],
    theme: "light"
}
const [errors , setErrors] = useState({})
const [activeTab , setActiveTab] = useState(0);
const [data , setData] = useState(config)





const tabs = [
    {
        name : "Profile",
        Component: <Profile data={data} setData={setData} errors={errors}/>,
        validate: ()=>{
            let err = {};
            if(!data.name || data.name < 2){
               err.name = "Name not valid"
            }
             if(!data.age || data.age < 18){
               err.age = "age not valid"
            }
             if(!data.email || data.email < 3){
               err.email = "email not valid"
            }

            setErrors(err);
            return err.name || err.age || err.email ? false : true
        }
    },
    {
        name: "Interest",
        Component:<Interests  data={data} setData={setData}  errors={errors}/>,
        validate: ()=>{
            let err = {};
            if(data.interests.length < 1){
                err.interests = "atleast select one"
            }
            setErrors(err);
            return err.interests ? false : true
        }
    },
    {
        name: "Setting",
        Component: <Settings  data={data} setData={setData} />
    }
]

const currentActiveComponent = tabs[activeTab].Component;

const prevhandler = ()=> setActiveTab(prev => prev - 1)
const nexthandler = ()=> {
    if(tabs[activeTab].validate()){
        setActiveTab(prev => prev + 1)
    }
}
const submithandler = ()=> {
    console.log(data);
}



  return (
    <div>
        <h3 className=''>Tab Form Component</h3>
     
     <div className="tabs-container">
      {tabs.map((tab, index) => (
        <div className='tab' key={index} onClick={()=> setActiveTab(index)}>{tab.name}</div>
      ))}
     </div>
      
      <div className="tabComponent">
        {currentActiveComponent}
      </div>

      <div>
        {activeTab > 0 && <button onClick={prevhandler}>Prev</button>}
        {activeTab < tabs.length -1 && <button onClick={nexthandler}>Next</button>}
        {activeTab === tabs.length-1 && <button onClick={submithandler}>Submit</button>}
      </div>

    </div>
  )
}

export default TabForm