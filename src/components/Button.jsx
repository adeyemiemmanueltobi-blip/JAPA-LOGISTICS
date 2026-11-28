

const Button = ({label, mystyle, changeAble}) => {
    return (<div style={mystyle} onMouseOver={changeAble}>
        {label}
    </div>)
}

export default Button