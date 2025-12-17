import React from 'react'

const Interests = ({data , setData , errors}) => {

    const {interests} = data

const handleChanege = (e) => {
 setData((prev) => ({
    ...prev , 
    interests: e.target.checked ? 
    [...prev.interests , e.target.name]:
    prev.interests.filter((i) => i !== e.target.name)
 }))
}

  return (
    <div>
         <div className='inp'>
            <label htmlFor="coding">Coding :
            <input type="checkbox" name="coding" id="coding" checked={interests.includes("coding")} onChange={handleChanege} />
            </label>
        </div>

         <div className='inp'>
            <label htmlFor="music">Music :
            <input type="checkbox" name="music" id="music"  checked={interests.includes("music")} onChange={handleChanege} />
            </label>
        </div>

         <div className='inp'>
            <label htmlFor="guiter">Guiter :
            <input type="checkbox" name="guiter" id="guiter"  checked={interests.includes("guiter")} onChange={handleChanege} />
            </label>
        </div>
         {errors.interests && <span className='error'>{errors.interests}</span>}
    </div>
  )
}

export default Interests