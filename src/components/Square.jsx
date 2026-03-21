function Square({value, onClick, opacity, backgroundColor, border, className, onMouseEnter, onMouseLeave}){
    return(
        <button
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className={className}
            style={{
                width: "100px",
                height: "100px",
                fontSize: "42px",
                fontWeight:"bold",
                opacity: opacity,
                backgroundColor: backgroundColor,
                border: border,
                transition: "all 0.2s ease",
                // color: value === "X" ? "#e63946" : "#1d3557"
                color: "black"
            }}>
                {value}
            </button>
    )
}

export default Square