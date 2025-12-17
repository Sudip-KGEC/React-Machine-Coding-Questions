import React from 'react'

const Settings = ({data , setData}) => {

    const {theme} = data;

const handleChange = (e) => {
    setData((prev) => ({...prev , "theme": e.target.name}))
}

  return (
    <div>
          <div className='inp-radio'>
            <label htmlFor="dark">Dark
            <input type="radio" name="dark" id="dark" checked={theme == "dark"} onChange={handleChange}/>
            </label>
            <label htmlFor="light">Light
            <input type="radio" name="light" id="light" checked={theme == "light" }  onChange={handleChange}/>
            </label>
        </div>
     

    </div>
  )
}

export default Settings