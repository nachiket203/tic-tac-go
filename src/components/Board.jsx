import Square from "./Square"

function Board({board, handleClick, fadingX, fadingO, winningLine,nextDisappear, hoverIndex, setHoverIndex, turn}){

    
// console.log("nextDisappear:", nextDisappear)
    return(
        
        <div
            style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,100px)",
            gap: "10px"

      }}
    >
        {board.map((cell,index) => {
            let opacity = 1
            let backgroundColor = "white"
            let border = "1px solid black"
            let className = ""

            let displayValue = cell

            // let displayValue = cell

            if (cell === null && hoverIndex === index && !winningLine) {
                // show a preview of the current turn on hover but do not change opacity
                displayValue = turn
                opacity = 0.7
            }

            if(index === nextDisappear){
                border = "4px solid red"
                className = "blink"
            }

            // if(index === fadingX || index === fadingO){
            //     opacity : 0.4
            // }

            if(winningLine && winningLine.includes(index)){
                backgroundColor = "#90EE90"
                opacity = 1
                border = "2px solid green"
            }
            

            // Fading pieces
            else if (index === fadingX || index === fadingO) {
                opacity = 0.35
            }

        
        return (
            <Square 
                key={index}
                value={displayValue}
                onClick={() => handleClick(index)}
                opacity={opacity}
                backgroundColor={backgroundColor}
                className={className}
                border={border}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
            />
        )
        })}
        </div>
    )
}

export default Board