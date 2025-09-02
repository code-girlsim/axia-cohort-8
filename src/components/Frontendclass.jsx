

const frontendClass = (props) => {
    const { students } = props;

    console.log(props.students);


    return (
        <div style={{
             backgroundColor: '#fff',
             color: "#000",
             padding: '20px 10px 10px'
        }} >
            <h2> Axia Cohort 8 Frontend class</h2>
            <ul>
                {
                    students.map[
                        (student) => {
                        return <li>{student} </li>
                    }
                    ]
                }
            </ul>
        </div>

    )
}

export default frontendClass