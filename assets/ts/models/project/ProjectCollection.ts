import JsonArrayMapper from "../../helpers/JsonArrayMapper";
import Project from "./Project";

export default class ProjectCollection extends JsonArrayMapper<Project> {
    constructor(data: any) {
        super(data, Project);
    }
}