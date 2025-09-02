import { useEffect, useState } from "react"

const Timer = () => {
    const [seconds, setSeconds] = useState(0);
    const [data, setData] = useState();
    const [isLoading, setIsLoading] = useState(false);

    // useEffect(() => {
    //    setInterval(() => {
    //     setSeconds(seconds  + 1)
    //    }, 1000)
    // }, [seconds])


    useEffect(() => {
        setIsLoading(true);
        
        fetch('/users.json')
        .then(res => res.json())
        .then(data => console.log("Users:", data))
        .then(result => {
            setData(result)
            setIsLoading(false)
        })
        .catch(error => {
            console.log(error)
            setIsLoading(false)
        })
    }, [])



  return (
    
    <div>
        <div style={{
            display: 'flex',
             justifyContent: 'center',
             alignItems: 'center',
             fontSize: '32px',
             fontWeight: '600'
             }} >Timer: {seconds}
        </div>

        <div>
            <p>List of users</p>
            <ul>
                {
                    isLoading ? "Loading..." : data?.map(user => {
                        return (
                            <li> {user.name} - {user.username} </li>
                        )
                    })
                }
            </ul>
        </div>



 

    </div>
    
  )
}

export default Timer