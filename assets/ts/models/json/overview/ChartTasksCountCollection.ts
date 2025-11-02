import JsonArrayMapper from "../../../helpers/JsonArrayMapper";
import ChartTasksCount from "./ChartTasksCount";

export default class ChartTasksCountCollection extends JsonArrayMapper<ChartTasksCount> {
    constructor(data?: Array<any>) {
        super(data ?? [], ChartTasksCount);
    }
}