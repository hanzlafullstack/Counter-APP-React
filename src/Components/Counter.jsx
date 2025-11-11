import React , {useState}from 'react'

const Counter = () => {
    const [counter,setCounter] = useState(0);

    function Increment(){
        setCounter(prev => prev + 1)
    }
    function Decrement(){
        setCounter(prev => prev - 1)
    }
    function Reset(){
        setCounter(0) // applied the default value
    }
  return (
    <div className='Counter__Wrapper'>
        <h1 className='Counter__Heading'>Counter App</h1>
        <h1 className='Counter__Status'>Count : {counter}</h1>
        {/* Buttons for logic */}
        <div className="Buttons__Wrapper">

        <button className='Increment__Button'
        onClick={Increment} //onClick Event 
        >Increment</button>

        <button className='Decrement__Button'
        onClick={Decrement} //onClick Event
        >Decrement</button>

        <button className='Reset__Button'
        onClick={Reset} //onClick Event
        >Reset</button>
        </div>
    </div>
  )
}

export default Counter