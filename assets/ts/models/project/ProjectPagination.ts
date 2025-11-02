import ProjectCollection from "./ProjectCollection";
import Pagination from "../Pagination";

export default class ProjectPagination extends Pagination {

    #attributes = {
        [Pagination.data_attribute_name]: ProjectCollection
    }

    constructor(data: any) {
        super(data);
        this.map(data, this.#attributes)
    }
}