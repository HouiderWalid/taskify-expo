import Pagination from "../Pagination";
import TaskCollection from "./TaskCollection";

export default class TaskPagination extends Pagination {

    #attributes = {
        [Pagination.data_attribute_name]: TaskCollection
    }

    constructor(data: any) {
        super(data);
        this.map(data, this.#attributes)
    }
}