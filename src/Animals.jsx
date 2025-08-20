/*function Animal() {
  const animals = ["Jagga", "Hippo", "Squidward", "Piccolo"];

  return(
    <div>
      <h1>Animals: </h1>
      <ul>
        {animals.map((animal) => {
          return <li key = {animal}>{animal}</li>;
        })}
      </ul>
    </div>
  );
}
*/

/*function Animal() {
  const animals = ["Jagga", "Hippo", "Squidward", "Piccolo", "Fat Al"];
  const animalsList = animals.map((animal) => <li key ={animal}>{animal}</li>);

  return(
    <div>
      <h1>Animals: </h1>
      <ul>
        {animalsList}
      </ul>
    </div>
  )
}
*/
function ListItem(props){
  return <li>{props.animal}</li>
}

function List(props){
  return(
    <ul>
      {props.animals.map((animal)=>{
        return <ListItem key = {animal} animal = {animal} />;
      }
      )}
    </ul>
  );
}

function Animal(){
  const animals = ["Jagga", "Hippo", "Squidward", "Piccolo", "Fat Al"];

  return(
    <div>
      <h1>Animals: </h1>
      <List animals = {animals}/>
    </div>
  );
}


export default Animal;