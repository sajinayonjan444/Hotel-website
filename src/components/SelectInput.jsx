import React from 'react'

const SelectInput = ({ value,onChange,options}) => {
  return (
    <div>
        <select value={value} 
        onChange={(e)=>onChange(e.target.value)}
        className='w-full text-lg outline-none bg-transparent cursor-pointer'>
            {
                options.map((opt)=>(
                    <option key={opt} value={opt}>
                        {opt}
                    </option>
                ))
            }


        </select>
    </div>
  )
}

export default SelectInput