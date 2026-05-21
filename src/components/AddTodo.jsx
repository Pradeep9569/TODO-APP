import { IoMdAddCircle } from "react-icons/io";
import {useState, useRef} from "react";
function AddTodo({onNewItem}) {
  // const [todoName, setTodoName] = useState("");

  // const [dueDate, setDueDate] = useState("");

  const todoNameElement = useRef();
  const dueDateElement = useRef();

 

  // const handleNameChange = (event) => {
  //   setTodoName(event.target.value);
  //   noOfUpdates.current += 1;

  // };

  //  const handleDateChange = (event) => {
  //    setDueDate(event.target.value);
  //    console.log(`noOfUpdate are :  ${noOfUpdates.current}`);
    
  // };

  const handleAddButtonClicked = (event) => {
   
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;

     todoNameElement.current.value = "";
    dueDateElement.current.value = "";
    

    onNewItem(todoName, dueDate);
    // setDueDate("");
    // setTodoName("");

  }
    return(
  <div class="container ">
 
  <form class="row kg-row"
   onSubmit = {handleAddButtonClicked}>
    <div class="col-6">
      <input type="text"
      ref={todoNameElement}
      
      placeholder="Enter Todo Here"
      
      
      
     />
    </div>
    <div class="col-4">
      <input type="date"
      ref={dueDateElement} 
      
    />
    </div>
    <div class="col-2">
      <button
     
       type="sumit" class="btn btn-success kg-button" ><IoMdAddCircle /></button>
    </div>
    
  </form>
  </div>
    )

}

export default AddTodo;