import React, { useState } from 'react'
import { Light } from './Lihgt'



export const Semaforo = () => {
    const initialLightState = (color) => {
        return {
            color: color,
            state: "apagado"
        }
    }
    const colors = {
        1: "rojo",
        2: "amarillo",
        3: "verde",
        4: "morado",
    }

    const [firstLight, setFirstLight] = useState(initialLightState(colors[1]))
    const [secondLight, setSecondLight] = useState(initialLightState(colors[2]))
    const [thirdLight, setThirdLight] = useState(initialLightState(colors[3]))
    const [fourthLight, setFourthLight] = useState(initialLightState(colors[4]))
    const [displayState, setDisplayState] = useState(true)

    const toggleLight = (state, setState) => {
        if (state === "apagado") setState(prev => ({...prev, state: "encendido" }))
        else setState(prev => ({...prev, state: "apagado" }))
    }


    const togglePurpleDisplay = () => {
        setDisplayState(!displayState)
    }


    const toggleColor = (currentColor, setState) => {
        switch (currentColor) {
            case colors[1]:
                setState(prev => ({...prev, color: colors[2]}));
                break;
            case colors[2]:
                setState(prev => ({...prev, color: colors[3]}));
                break;
            case colors[3]:
                if (!displayState) setState(prev => ({...prev, color: colors[4]}));
                else setState(prev => ({...prev, color: colors[1]}));
                break;
            case colors[4]:
                setState(prev => ({...prev, color: colors[1]}));
                break;
        }
    }


    return (
        <>
            <div className='semaforo'>
                <button onClick={() => toggleColor(firstLight.color, setFirstLight)} type="button" className="btn btn-primary"> primera luz </button>
                <button onClick={() => toggleColor(secondLight.color, setSecondLight)} type="button" className="btn btn-primary"> segunda luz </button>
                <button onClick={() => toggleColor(thirdLight.color, setThirdLight)} type="button" className="btn btn-primary"> tercera luz </button>
                <button onClick={() => toggleColor(fourthLight.color, setFourthLight)} type="button" className="btn btn-primary" hidden={displayState}> cuarta luz </button>
            </div>
            <div className="semaforo">
                <Light onClick={() => toggleLight(firstLight.state, setFirstLight)} color={firstLight.color} lightState={firstLight.state} />
                <Light onClick={() => toggleLight(secondLight.state, setSecondLight)} color={secondLight.color} lightState={secondLight.state} />
                <Light onClick={() => toggleLight(thirdLight.state, setThirdLight)} color={thirdLight.color} lightState={thirdLight.state} />
                <Light onClick={() => toggleLight(fourthLight.state, setFourthLight)} color={fourthLight.color} lightState={fourthLight.state} hidden={displayState} />
            </div>
            <button onClick={togglePurpleDisplay} type="button" className={`btn btn-primary`}> Luz Morada </button>
        </>
    )
}

