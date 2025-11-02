import JsonArrayMapper from "../../helpers/JsonArrayMapper";
import User from "../User";

export default class UserCollection extends JsonArrayMapper<User> {
    constructor(data: any) {
        super(data, User);
    }
}