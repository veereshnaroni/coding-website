export default function Dashboard(){

  const users = [
    {name:"veeresh",score:120},
    {name:"user2",score:90},
    {name:"user3",score:60}
  ];

  return(

    <div style={{padding:"20px"}}>

      <h2>User Ranking</h2>

      {users.map((u,i)=>(
        <div key={i}>
          #{i+1} {u.name} - {u.score} points
        </div>
      ))}

    </div>

  )
}