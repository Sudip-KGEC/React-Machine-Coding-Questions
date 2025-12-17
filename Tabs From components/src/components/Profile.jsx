import React from 'react'

const Profile = ({data , setData , errors}) => {

    const {name , age , email} = data

    const handleChange = (e , item) => {
      setData((prev) => ({
        ...prev,
        [item] : e.target.value
      })
           
      )
    }

  return (
    <div className='inp-container'>
        <div className='inp'>
            <label htmlFor="name">Name : </label>
            <input type="text" name="name" id="name" value={name} onChange={(e) => handleChange(e,"name")}  />
            {errors.name && <span className='error'>{errors.name}</span>}
        </div>

        <div>
            <label htmlFor="email">Email : </label>
            <input type="email" name="email" id="email" value={email} onChange={(e) => handleChange(e, "email")}/>
              {errors.email && <span className='error'>{errors.email}</span>}
        </div>

        <div>
            <label htmlFor="age">Age : </label>
            <input type="number" name="age" id="age" value={age} onChange={(e) => handleChange(e,"age")}/>
              {errors.age && <span className='error'>{errors.age}</span>}
        </div>
    </div>
  )
}

export default Profile