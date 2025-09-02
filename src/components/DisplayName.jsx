//Name export
export const DisplayName = (props) => {

    const style = {
        fontSize: '24px',
        fontWeight: 'bold'
    }

    return (
       <div>
        <h1>Name:</h1>
        <p style={{backgroundColor: "blue" , color:'white' }}>
            My name is {props.name}.
        </p>
        <p style={style}>
             My age is {props.age}.
        </p>
       </div> 
    )
}

export const DisplayEmail = (props) => {
    return (
    <p>My email is {props.email}</p>
    )
}

