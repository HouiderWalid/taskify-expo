import JsonArrayMapper from "../../helpers/JsonArrayMapper";
import Task from "./Task";

export default class TaskCollection extends JsonArrayMapper<Task>  {
    constructor(data: any) {
        super(data, Task);
    }
}