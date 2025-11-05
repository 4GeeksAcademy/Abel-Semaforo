import React, {useState} from "react";

export const Light = (props) => {
    return (
        <div onClick={props.onClick} className={`luz ${props.color}-${props.lightState}`} hidden={props.hidden}></div>
    )
}